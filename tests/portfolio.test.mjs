import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, statSync} from 'node:fs'

test('featured media exists and is rendered in both languages', () => {
  const projects = JSON.parse(readFileSync('src/projects.json','utf8'))
  for (const p of projects.filter(p => p.featured)) {
    assert.ok(p.image, p.id)
    for (const file of [p.image,p.video].filter(Boolean))
      assert.ok(statSync('assets/work/'+file).size > 0, file)
    for (const base of ['', 'zh/']) {
      const home = readFileSync(base+'index.html','utf8')
      const page = readFileSync(base+'work/'+p.id+'.html','utf8')
      assert.ok(home.includes('assets/work/'+p.image), p.id)
      assert.ok(page.includes('assets/work/'+p.image), p.id)
      if (p.video) assert.ok(page.includes('assets/work/'+p.video), p.id)
    }
  }
})

test('both languages expose all public studies once and one services tab', () => {
  const projects = JSON.parse(readFileSync('src/projects.json','utf8'))
  for (const base of ['', 'zh/']) {
    const home = readFileSync(base+'index.html','utf8')
    const archive = home.split('<div class="collections">')[1].split('</details>')[0]
    for (const p of projects.filter(p => !p.featured))
      assert.equal(archive.split('href="'+p.repository+'"').length, 2, p.id)
    for (const p of projects.filter(p => p.secondary)) {
      assert.ok(statSync('assets/work/'+p.secondary).size>0)
      assert.ok(home.includes('assets/work/'+p.secondary))
    }
    assert.equal(home.match(/class="services-tab"/g)?.length,1)
    assert.doesNotMatch(home,/name="region"|market=|services\/(au|tw|us)/)
  }
})

test('services page contains offers, real work, language switch and direct contact',()=>{
  const map=readFileSync('sitemap.xml','utf8')
  assert.doesNotMatch(map,/services\/(au|tw|us)/)
  for (const base of ['', 'zh/']) {
    const html=readFileSync(base+'services.html','utf8')
    const canonical='https://byhenrytsai.com/'+base+'services.html'
    assert.ok(map.includes(canonical))
    assert.ok(html.includes('rel="canonical" href="'+canonical+'"'))
    assert.equal(html.match(/<h1>/g)?.length,1)
    assert.equal(html.match(/class="offer"/g)?.length,3)
    assert.match(html,/class="services-tab"[^>]+aria-current="page"/)
    assert.equal(JSON.parse(html.match(/type="application\/ld\+json">(.*?)<\/script>/)[1]).serviceType.length,3)
    assert.ok(html.includes('hreflang="en"') && html.includes('hreflang="zh-Hant"'))
    assert.doesNotMatch(html,/market=|OWNER_TOKEN|inbox.sqlite|A\$|US\$|NT\$/)
    if (!process.env.INTAKE_ORIGIN) {
      const href=html.match(/class="btn primary" href="([^"]+)"/)[1]
      const email=new URL(href.replaceAll('&amp;','&'))
      assert.equal(email.protocol,'mailto:')
      assert.ok(email.searchParams.get('body').length>20)
    }
  }
})

test('legacy routes redirect to the matching language with no market query',()=>{
  for (const base of ['', 'zh/']) {
    const routes=['services/tw.html','services/au.html','services/us.html']
    if(!process.env.INTAKE_ORIGIN) routes.push('enquire.html')
    for(const path of routes){
      const html=readFileSync(base+path,'utf8')
      const link=html.match(/http-equiv="refresh" content="0; url=([^"]+)"/)[1]
      assert.equal(new URL(link,'https://byhenrytsai.com/'+base+path).pathname,'/'+base+'services.html')
      assert.doesNotMatch(html,/market=|<form/)
    }
  }
})

test('freelance work is listed in both languages and removed studies redirect',()=>{
  const site=JSON.parse(readFileSync('src/site.json','utf8'))
  for (const [lang,base] of [['en',''],['zh','zh/']]) {
    const html=readFileSync(base+'index.html','utf8')
    const section=html.split('<section id="freelance"')[1].split('</section>')[0]
    assert.equal(section.match(/<li>/g)?.length,site[lang].freelance.jobs.length)
    for (const [,href] of section.matchAll(/href="(?!https:)([^"]+)"/g)) assert.ok(statSync(base+href).size>0,href)
    const old=readFileSync(base+'work/devfolio-advisor.html','utf8')
    assert.match(old,/content="0; url=\.\.\/index\.html#work"/)
    for (const file of [html,readFileSync('sitemap.xml','utf8')]) assert.doesNotMatch(file,/devfolio/i)
  }
})
