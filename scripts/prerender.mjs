// Static prerender (REQUIREMENTS §10, M0 spike approach (b)): renders every route with
// react-dom/static + React Router's StaticRouter and writes one HTML file per route into dist/.
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import { mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

// Cloudflare Pages free plan limits.
const MAX_FILES = 20_000
const MAX_FILE_BYTES = 25 * 1024 * 1024

const HTML_OPEN = '<html lang="ar" dir="rtl">'
const HEAD_SLOT = '<!--app-head-->'
const ROOT_SLOT = '<div id="root"></div>'

// React emits `<link rel="preload" as="image">` for the eager, high-priority hero <img> at the
// start of the rendered markup. It is moved into <head> (REQUIREMENTS §10: hero preloaded in
// the prerendered head); it is a resource hint, not part of the hydrated tree.
const LEADING_IMAGE_PRELOADS = /^(?:<link rel="preload" as="image"[^>]*\/?>)+/

function fill(template, { appHtml, headHtml, lang, dir }, url) {
  for (const slot of [HTML_OPEN, HEAD_SLOT, ROOT_SLOT]) {
    if (!template.includes(slot)) throw new Error(`Template slot missing (${slot}) while rendering ${url}`)
  }
  const preloads = appHtml.match(LEADING_IMAGE_PRELOADS)?.[0] ?? ''
  const body = appHtml.slice(preloads.length)
  const head = preloads ? `${preloads.replace(/></g, '>\n    <')}\n    ${headHtml}` : headHtml
  return template
    .replace(HTML_OPEN, `<html lang="${lang}" dir="${dir}">`)
    .replace(HEAD_SLOT, head)
    .replace(ROOT_SLOT, `<div id="root">${body}</div>`)
}

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries.filter((e) => e.isFile()).map((e) => path.join(e.parentPath, e.name))
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8')
const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const targets = server.getPrerenderTargets()
for (const { url, file } of targets) {
  const rendered = await server.render(url)
  // Guard (see progressiveChunkSize in src/entry-server.tsx): page content must be inline, not a
  // hidden Suspense segment moved by an inline script (invisible without JavaScript).
  if (/<div hidden id="S:\d+">|<template id="B:\d+">/.test(rendered.appHtml)) {
    throw new Error(`Prerender of ${url} still contains a deferred Suspense segment (content would be hidden without JS)`)
  }
  const html = fill(template, rendered, url)
  const outFile = path.join(distDir, file)
  await mkdir(path.dirname(outFile), { recursive: true })
  await writeFile(outFile, html)
}

// `/` is redirected by public/_redirects; this static page is only a no-JS fallback.
await writeFile(path.join(distDir, 'index.html'), server.renderRootRedirect())
await rm(ssrDir, { recursive: true, force: true })

// Cloudflare Pages free-plan checks: static files only, within limits.
const files = await listFiles(distDir)
const forbidden = files.filter((f) => {
  const rel = path.relative(distDir, f)
  return rel.split(path.sep)[0] === 'functions' || path.basename(rel) === '_worker.js'
})
if (forbidden.length > 0) throw new Error(`Functions/Worker output found: ${forbidden.join(', ')}`)
if (files.length > MAX_FILES) throw new Error(`Too many files for Pages free plan: ${files.length}`)
let largest = { file: '', size: 0 }
for (const f of files) {
  const { size } = await stat(f)
  if (size > largest.size) largest = { file: path.relative(distDir, f), size }
}
if (largest.size >= MAX_FILE_BYTES) throw new Error(`File too large for Pages: ${largest.file}`)

console.log(
  `prerender: ${targets.length} pages written; dist has ${files.length} files, ` +
    `largest ${largest.file} (${(largest.size / 1024).toFixed(1)} KiB).`,
)
