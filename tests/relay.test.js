import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, basename } from 'node:path'
import { RELAY_PATH, RELAY_TARGETS, NEUTRAL_CHUNK_NAME, chunkFileNameFor } from '../src/lib/relay.js'

const root = join(import.meta.dirname, '..')
const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
const BLOCKED_WORDS = /analytics|tracking|tracker|posthog|pixel|ingest/i

test('le chemin du relais ne porte aucun mot visé par les bloqueurs', () => {
  assert.doesNotMatch(RELAY_PATH, BLOCKED_WORDS)
})

test('vercel.json relaie les statiques puis le reste, avant toute autre réécriture', () => {
  const [assets, api] = vercel.rewrites
  assert.equal(assets.source, `${RELAY_PATH}/static/:path(.*)`)
  assert.equal(assets.destination, `${RELAY_TARGETS.assets}/static/:path`)
  assert.equal(api.source, `${RELAY_PATH}/:path(.*)`)
  assert.equal(api.destination, `${RELAY_TARGETS.api}/:path`)
})

test('le middleware de pro.sweyl.com ne réécrit pas le relais', () => {
  const middleware = readFileSync(join(root, 'middleware.js'), 'utf8')
  assert.match(middleware, new RegExp(`\\|${RELAY_PATH.slice(1)}/\\|`))
})

test('un fichier découpé au nom bloqué prend un nom neutre', () => {
  for (const name of ['posthog', 'posthog-recorder', 'web-vitals', 'dead-clicks-autocapture', 'analytics'])
    assert.equal(chunkFileNameFor(name), `assets/${NEUTRAL_CHUNK_NAME}-[hash].js`)
  assert.equal(chunkFileNameFor('home'), 'assets/[name]-[hash].js')
})

test('aucun fichier source ne porte un nom refusé par les bloqueurs', () => {
  const walk = dir => readdirSync(dir).flatMap(entry => {
    const path = join(dir, entry)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
  const blocked = walk(join(root, 'src')).filter(path => BLOCKED_WORDS.test(basename(path)))
  assert.deepEqual(blocked, [])
})
