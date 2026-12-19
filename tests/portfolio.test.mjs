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

test('both languages expose all public studies once and regional enquiry drafts', () => {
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
    for (const market of ['TW','AU','US']) {
      const drafts = [...home.matchAll(/href="(mailto:[^"]+\?subject=[^"]+)"/g)]
        .map(m => new URL(m[1].replaceAll('&amp;','&')).searchParams)
        .filter(params => params.get('subject').startsWith('['+market+']'))
      assert.equal(drafts.length,3)
      assert.ok(drafts.every(params => params.get('body').split('\n').length===6))
    }
  }
})

test('each market has a unique bilingual landing page with canonical links and valid structured data', () => {
  const origin='https://byhenrytsai.com/'
  const sitemap=readFileSync('sitemap.xml','utf8')
  const titles=new Set(), descriptions=new Set()
  for (const prefix of ['', 'zh/']) {
    const home=readFileSync(prefix+'index.html','utf8')
    for(const [region,price] of Object.entries({tw:'28,000',au:'1,200',us:'1,400'})){
      const path='services/'+region+'.html'
      const html=readFileSync(prefix+path,'utf8')
      assert.ok(home.includes('href="'+path+'"'))
      assert.ok(sitemap.includes('<loc>'+origin+prefix+path+'</loc>'))
      assert.ok(html.includes('rel="canonical" href="'+origin+prefix+path+'"'))
      for(const [lang,dir] of [['en',''],['zh-Hant','zh/']])
        assert.ok(html.includes('hreflang="'+lang+'" href="'+origin+dir+path+'"'))
      assert.equal(html.match(/<h1\b/g)?.length,1)
      titles.add(html.match(/<title>(.*?)<\/title>/)[1])
      descriptions.add(html.match(/name="description" content="([^"]+)"/)[1])
      assert.ok(html.includes(price))
      assert.equal(html.match(/href="\.\.\/work\//g)?.length,2)
      const data=JSON.parse(html.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
      assert.equal(data['@graph'][0]['@type'],'Service')
    }
  }
  assert.equal(titles.size,6)
  assert.equal(descriptions.size,6)
})

test('regional CTAs reach a localised POST form with no owner or leaderboard connection',()=>{
  for(const prefix of ['','zh/']){
    const html=readFileSync(prefix+'enquire.html','utf8')
    assert.match(html,/<form [^>]*hidden method="post"/)
    assert.ok(html.includes("form-action 'none'"))
    assert.match(html,/name="consent" type="checkbox" required/)
    assert.doesNotMatch(html,/OWNER_TOKEN|Authorization|\/api\/times|localStorage|sessionStorage|inbox\.sqlite/)
    for(const code of ['tw','au','us']){
      const market=readFileSync(prefix+'services/'+code+'.html','utf8')
      assert.equal(market.split('href="../enquire.html?market='+code+'"').length,6)
    }
  }
})
