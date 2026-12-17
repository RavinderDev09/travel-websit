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
  await writeFile('index.html', template.replace('<!--guide-->', () => markup))
} finally {
  await unlink('.prerender.mjs')
}

await build({
  ...options, entryPoints: ['client.jsx'], minify: true, outfile: 'script.js'
})
