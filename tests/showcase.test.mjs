import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { approved, changed, checkPage } from '../scripts/showcase-policy.mjs'

const projects = JSON.parse(readFileSync('src/projects.json'))
const boards = JSON.parse(readFileSync('src/boards.json'))
const state = { status: 200, url: 'https://gradland.au/', title: 'Gradland', length: 900 }
test('only reviewed public sites can replace their own images', () => {
  for (const id of Object.keys(approved)) {
    const p = projects.find((p) => p.id === id)
    assert.equal(p.links.live, boards[id].url)
    assert.equal(p.image, id + '.jpg')
    assert.equal(boards[id].image, 'boards/' + id + '.webp')
  }
  assert.ok(!approved['business-card-generator'])
  assert.throws(() => checkPage('private', {}, null, state))
})
test('reject login redirects, incomplete pages, errors and changed destinations', () => {
  const p = projects.find((p) => p.id === 'gradland')
  const validate = (s) => checkPage(p.id, p, boards[p.id], { ...state, ...s })
  validate({})
  for (const invalid of [
    { status: 503 },
    { url: state.url + 'login' },
    { blocked: true },
    { title: '404' },
    { length: 30 },
  ])
    assert.throws(() => validate(invalid))
  assert.throws(() => checkPage(p.id, p, { ...boards[p.id], url: 'https://example.org/' }, state))
})
test('ignore minor image noise but keep redesigns', () => {
  const sample = (n, value) => ({
    height: 750,
    rgb: Array(400)
      .fill(0)
      .fill(value, 0, 4 * n),
  })
  assert.equal(changed(sample(0, 0), sample(2, 220)), false)
  assert.equal(changed(sample(0, 0), sample(100, 10)), false)
  assert.equal(changed(sample(0, 0), sample(20, 100)), true)
})
