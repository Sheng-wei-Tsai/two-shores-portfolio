// Capture the same public design for case studies, service links and 3D boards.
import { chromium } from 'playwright-core'
import { readFileSync, writeFileSync } from 'node:fs'
import { approved, changed, checkPage } from './showcase-policy.mjs'

const boards = JSON.parse(readFileSync('src/boards.json'))
const projects = JSON.parse(readFileSync('src/projects.json'))
const browser = await chromium.launch(
  process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' },
)
const encoder = await browser.newPage()
const arg = process.argv.slice(2)
const ids = arg.length ? arg : Object.keys(approved)

async function image(bytes, type, width, hero) {
  return encoder.evaluate(
    async ({ source, type, width, hero }) => {
      const img = new Image()
      img.src = source
      await img.decode()
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      canvas.width = width || img.width
      canvas.height = Math.round((canvas.width * img.height) / img.width)
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      // Reuse the settled first viewport. Some reveal animations restart during a long capture.
      if (hero) {
        const top = new Image()
        top.src = hero
        await top.decode()
        ctx.drawImage(top, 0, 0, width, Math.round((top.height * width) / top.width))
      }
      const height = canvas.height
      const data = type ? canvas.toDataURL(type, type === 'image/jpeg' ? 0.9 : 0.78).split(',')[1] : null
      const sample = document.createElement('canvas')
      const scale = sample.getContext('2d')
      sample.width = 96
      sample.height = 64
      scale.imageSmoothingQuality = 'high'
      scale.drawImage(canvas, 0, 0, 96, 64)
      return { height, data, rgb: Array.from(scale.getImageData(0, 0, 96, 64).data) }
    },
    {
      source:
        'data:image/' +
        (type ? 'png' : bytes[0] === 255 ? 'jpeg' : 'webp') +
        ';base64,' +
        bytes.toString('base64'),
      type,
      width,
      hero: hero && 'data:image/png;base64,' + hero.toString('base64'),
    },
  )
}

async function capture(id) {
  if (!Object.hasOwn(approved, id)) throw Error('unknown project')
  const b = boards[id],
    project = projects.find((p) => p.id === id)
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    reducedMotion: 'reduce',
    locale: 'en-AU',
    timezoneId: 'Australia/Brisbane',
  })
  try {
    // Hold the motorcycle carousel on its initial slide.
    if (id === 'rebuild_motor_studio_ecommerce')
      await page.addInitScript(() => {
        const interval = window.setInterval
        window.setInterval = (fn, delay, ...args) => interval(fn, delay >= 3000 ? 3600000 : delay, ...args)
      })
    const response = await page.goto(b.url, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await page.waitForTimeout(3500)
    const reject = page
      .getByRole('button', { name: /^(Essential only|Reject|Decline|Only essential|Reject all)$/i })
      .first()
    if (await reject.isVisible()) await reject.click({ timeout: 3500 })
    const limit = approved[id][1]
    await page.evaluate(async (limit) => {
      document.documentElement.style.scrollBehavior = 'auto'
      for (let y = 0; y < Math.min(document.documentElement.scrollHeight, limit); y += 540) {
        scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 250))
      }
      scrollTo(0, 0)
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 5000))])
    }, limit)
    await page.waitForTimeout(2200)
    const state = await page.evaluate(() => {
      const text = document.body.innerText
      const badMedia = [...document.images].some((img) => {
        const pos = img.getBoundingClientRect()
        return pos.width > 120 && pos.top < 800 && pos.bottom > 0 && !img.naturalWidth
      })
      return {
        url: location.href,
        title: document.title,
        length: text.length,
        blocked:
          badMedia ||
          !!document.querySelector('input[type=password],dialog[open],[aria-modal=true]') ||
          /application error|access denied|checking your browser|verify you are human|accept all cookies|essential only|deployment not found/i.test(
            text.slice(0, 600),
          ),
      }
    })
    checkPage(id, project, b, { ...state, status: response.status() })
    await page.evaluate(({ blur, blurText, hide: gone, hideSections }) => {
      for (const s of gone || []) document.querySelectorAll(s).forEach((el) => (el.style.display = 'none'))
      for (const sec of document.querySelectorAll('section'))
        if ((hideSections || []).some((t) => sec.innerText.trim().startsWith(t))) sec.style.display = 'none'
      const hide = (el) => {
        el.style.filter = 'blur(12px)'
      }
      for (const s of blur || []) document.querySelectorAll(s).forEach(hide)
      if (blurText) {
        const re = new RegExp(blurText)
        for (const el of document.querySelectorAll('body *'))
          if ([...el.childNodes].some((n) => n.nodeType === 3 && re.test(n.textContent))) hide(el)
      }
      for (const el of document.querySelectorAll('body *')) {
        if (
          [...el.childNodes].some(
            (n) => n.nodeType === 3 && /[\w.+-]+@[\w.-]+\.\w+|(?:\+?\d[ -]?){9,}/.test(n.textContent),
          )
        )
          hide(el)
      }
    }, b)
    if (id === 'rebuild_motor_studio_ecommerce')
      await page.addStyleTag({ content: '.line-launcher, .slidebar { display:none!important }' })
    const opts = { animations: 'disabled', caret: 'hide', timeout: 20000 }
    const cover = await page.screenshot(opts)
    const height = await page.evaluate(
      (limit) => Math.min(document.documentElement.scrollHeight, limit),
      limit,
    )
    // Capture beyond the viewport without resizing it or reflowing viewport-relative heroes.
    const session = await page.context().newCDPSession(page)
    const { data } = await session.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: 1280, height, scale: 1 },
    })
    const board = Buffer.from(data, 'base64')
    if (page.url() !== state.url) throw Error('navigation during capture')
    const updates = []
    for (const [file, bytes, type, width] of [
      ['assets/work/' + project.image, cover, 'image/jpeg', 1200],
      ['assets/' + b.image, board, 'image/webp', 1024],
    ]) {
      const next = await image(bytes, type, width, type === 'image/webp' ? cover : null)
      const buf = Buffer.from(next.data, 'base64')
      if (buf.length < 12000 || buf.length > 1500000 || next.height < 630)
        throw Error('unexpected image size')
      const previous = await image(readFileSync(file))
      if (changed(previous, next)) updates.push([file, buf])
    }
    if (!process.env.DRY_RUN) for (const [file, buf] of updates) writeFileSync(file, buf)
    console.log(id, updates.length ? updates.map(([file]) => file).join(' ') : 'unchanged')
  } finally {
    await page.close()
  }
}

try {
  const queue = [...ids]
  async function worker() {
    while (queue.length) {
      const id = queue.shift()
      try {
        await capture(id)
      } catch (e) {
        console.error('Skipped', id, e.message.split('\n')[0].slice(0, 100))
        process.exitCode = 1
      }
    }
  }
  await Promise.all([worker(), worker()])
} finally {
  await browser.close()
}
