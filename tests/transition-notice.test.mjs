import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const html = readFileSync(new URL('../redirect-site/index.html', import.meta.url), 'utf8')

test('transition notice links to the existing local backup control', () => {
  const notice = html.match(/<aside class="transition-notice"[^>]*>[\s\S]+?<\/aside>/)?.[0]
  assert.ok(notice)
  assert.ok(html.indexOf(notice) < html.indexOf('id="planner"'))
  assert.match(notice, /won’t move automatically/)
  assert.match(notice, /each browser or device/)
  assert.match(notice, /href="#export-projects"/)
  assert.match(html, /<button[^>]*id="export-projects"[^>]*>Export backup<\/button>/)
  assert.match(html, /id="import-projects"/)
})
