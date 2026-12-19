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
