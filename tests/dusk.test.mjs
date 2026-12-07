import test from 'node:test'
import assert from 'node:assert/strict'
import { batsAt, window_, MAX } from '../src/dusk-mix.js'

test('17:30 to 19:30 at the equinox, later in summer, earlier in winter', () => {
 assert.deepEqual(window_(0),[1050,1170])
 assert.ok(window_(1)[0]>window_(0)[0]) // summer
 assert.ok(window_(3)[0]<window_(0)[0]) // winter
})

test('none outside the window, the most at its height', () => {
 assert.equal(batsAt(1049,0),0)
 assert.equal(batsAt(1170,0),0)
 assert.equal(batsAt(12*60,0),0)
 assert.equal(batsAt(1100,0),MAX)
 assert.ok(batsAt(1055,0)>0&&batsAt(1055,0)<MAX)
 assert.ok(batsAt(1160,0)>0&&batsAt(1160,0)<MAX)
})
