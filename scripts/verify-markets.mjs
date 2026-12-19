// Run after build. Only loopback requests are permitted, including in the ride.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {mkdirSync, readFileSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'

const proof=process.env.PROOF_DIR||'docs/proof/phase5'
mkdirSync(proof,{recursive:true})
const server=spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1'],{stdio:['ignore','pipe','ignore']})
const base='http://127.0.0.1:'+String((await once(server.stdout,'data'))[0]).match(/port (\d+)/)[1]
let browser
try {
  browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
  await page.route('**/*', r=>r.request().url().startsWith(base+'/')?r.continue():r.abort())
  const links=new Set()
  for(const prefix of ['', 'zh/']){
    for(const market of ['tw','au','us']){
      const path=prefix+'services/'+market+'.html'
      const url=base+'/'+path
      assert.equal(await (await page.request.get(url)).text(),readFileSync(path,'utf8'))
      for(const width of [1280,390,320]){
        await page.setViewportSize({width,height:844})
        await page.goto(url)
        await page.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})))
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,path)
        for(const link of await page.locator('a').evaluateAll(as=>as.map(a=>a.href)))
          if(link.startsWith(base+'/')) links.add(link)
        if(width!==320) await page.screenshot({path:proof+'/'+(prefix?'zh':'en')+'-'+market+width+'.png',fullPage:true})
      }
      await page.click('a.lang')
      assert.equal(new URL(page.url()).pathname,(prefix?'/':'/zh/')+'services/'+market+'.html')
    }
  }
  for(const link of links) assert.ok((await page.request.get(link)).ok(),link)
  console.log('18 layouts, 6 language switches, '+links.size+' local links')
  await page.setViewportSize({width:1024,height:700})
  await page.route(base+'/api/leaderboard**',r=>r.fulfill({json:{top:[],country:'XX'}}))
  await page.goto(base+'/ride.html?debug&api=')
  await page.locator('#begin').click({timeout:60000})
  await page.waitForSelector('body:not(.intro)')
  await page.waitForSelector('#intro',{state:'hidden'})
  await page.keyboard.down('w')
  await page.waitForFunction(()=>Math.abs(window.ride.speed)>0.1)
  await page.keyboard.up('w')
  await page.click('#mapbtn')
  await page.waitForSelector('#mapcanvas')
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
  await page.screenshot({path:proof+'/map.png'})
  await page.keyboard.press('Escape')
  await page.evaluate(()=>window.ride.moveTo(-26,9))
  await page.waitForFunction(()=>window.ride.race.frozen)
  await page.keyboard.press('e')
  await page.waitForFunction(()=>window.ride.race.racing&&!window.ride.race.frozen)
  await page.screenshot({path:proof+'/race.png'})
  assert.deepEqual(errors,[])
  console.log('intro, ride, map, race OK, 0 console errors')
} finally {
  await browser?.close()
  server.kill()
}
