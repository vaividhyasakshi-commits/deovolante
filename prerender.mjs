import { createServer } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pages, pageMeta } from './src/data/pages.js'

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
})
try {
  const { render } = await vite.ssrLoadModule('/src/render.jsx')
  const template = await readFile('dist/index.html', 'utf8')
  if (!template.includes('<!--app-->')) throw new Error('Missing app placeholder')
  for (const path of Object.keys(pages)) {
    const { title, description } = pageMeta(path)
    const html = template
      .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
      .replace(
        /(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*"/g,
        (_, start) => start + description + '"',
      )
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*"/, (_, start) => start + title + '"')
      .replace(/<link rel="preload" href="\/images\/piccadilly.webp"[^>]*>/, (tag) =>
        path === '/' ? tag : '',
      )
      .replace('id="root"', 'id="root" data-path="' + path + '"')
      .replace('<!--app-->', () => render(path))
    await mkdir('dist' + path, { recursive: true })
    await writeFile('dist' + path + 'index.html', html)
  }
} finally {
  await vite.close()
}
