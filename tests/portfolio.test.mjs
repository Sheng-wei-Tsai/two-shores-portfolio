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
