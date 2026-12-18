import { build } from 'esbuild'
import { readFile, writeFile, unlink } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const options = { bundle: true, jsx: 'automatic' }

// Render the same React tree into HTML for offline and script-free reading.
await build({
  ...options, entryPoints: ['App.jsx'], platform: 'node', packages: 'external',
  format: 'esm', outfile: '.prerender.mjs'
})
try {
  const { default: App } = await import('./.prerender.mjs')
  const template = await readFile('template.html', 'utf8')
  const markup = renderToString(createElement(App))
  // React 19 prefixes server markup with image resource hints.
  const preloads = markup.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] ?? ''
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  const base = process.env.SITE_URL || (host && `https://${host}`)
  const image = base ? new URL('images/udaipur.jpg', base).href : 'images/udaipur.jpg'
  const html = template
    .replace('content="images/udaipur.jpg"', () => `content="${image}"`)
    .replace('<!--preloads-->', () => preloads)
    .replace('<!--guide-->', () => markup.slice(preloads.length))
  await writeFile('index.html', html)
} finally {
  await unlink('.prerender.mjs')
}

await build({
  ...options, entryPoints: ['client.jsx'], minify: true, outfile: 'script.js'
})
