import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'

const root = fileURLToPath(new URL('..', import.meta.url))
const indexPath = fileURLToPath(new URL('../dist/index.html', import.meta.url))

const vite = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const appHtml = renderToString(React.createElement(App))
  const template = await readFile(indexPath, 'utf8')
  const marker = '<div id="root"></div>'

  if (!template.includes(marker)) {
    throw new Error('Could not find the React root in dist/index.html')
  }

  await writeFile(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`))
  console.log(`Prerendered the React app into dist/index.html (${appHtml.length} chars)`)
} finally {
  await vite.close()
}
