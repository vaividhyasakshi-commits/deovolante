import { readFile, access } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { services, sectors, plans, serviceSlug } from '../src/data/content.js'
import { pages, pageMeta } from '../src/data/pages.js'

const files = new Set()
for (const path of Object.keys(pages)) {
  const html = await readFile('dist' + path + 'index.html', 'utf8')
  const { title, description } = pageMeta(path)
  assert.ok(
    html.includes('<title>' + title + '</title>') && html.includes(description),
    'Missing metadata ' + path,
  )
  for (const tag of ['h1', 'main', 'header', 'footer']) {
    assert.equal(
      html.match(new RegExp('<' + tag + '[ >]', 'g'))?.length,
      1,
      'Expected one ' + tag + ' on ' + path,
    )
  }
  assert.ok(!html.includes('Page not found'), 'Missing route ' + path)
  assert.ok(html.includes('data-path="' + path + '"'))
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1])
  assert.equal(new Set(ids).size, ids.length, 'Duplicate ids on ' + path)
  for (const [, target] of html.matchAll(/aria-controls="([^"]+)"/g))
    assert.ok(ids.includes(target), 'Missing control target ' + target)
  for (const [, href] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = new URL(href, 'https://local.test' + path)
    if (url.origin !== 'https://local.test') continue
    if (url.pathname in pages) {
      if (url.hash)
        assert.ok(
          url.pathname === path && ids.includes(url.hash.slice(1)),
          'Missing anchor ' + url.hash,
        )
    } else files.add(url.pathname)
  }
  if (['/', '/industries/', '/work-with-us/', '/contact/'].includes(path)) {
    assert.ok(html.includes('name="budget"') && html.includes('£') && html.includes('name="email"'))
  }
  if (path === '/') {
    for (const [name] of [...services, ...sectors, ...plans])
      assert.ok(html.includes(name.replaceAll('&', '&amp;')), 'Missing ' + name)
    for (const [name] of services)
      assert.ok(html.includes('/services/?service=' + serviceSlug(name)))
  }
  console.log('OK', path)
}
for (const asset of files) await access('dist' + asset)
console.log('Checked pages, navigation, shared layout, forms and', files.size, 'local assets.')
