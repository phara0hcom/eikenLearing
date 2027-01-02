// Local server: the files in public/ plus the two api functions, at http://localhost:3000
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import * as auth from '../api/auth.mjs'
import * as progress from '../api/progress.mjs'
import * as voice from '../api/voice.mjs'

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json' }
const port = Number(process.env.PORT ?? 3000)

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  const api = url.pathname === '/api/progress' ? progress : url.pathname === '/api/voice' ? voice : url.pathname.startsWith('/api/auth/') ? auth : null
  if (api) {
    const handler = api[req.method]
    if (!handler) return res.writeHead(405).end()
    const chunks = []; for await (const c of req) chunks.push(c)
    const out = await handler(new Request(url, { method: req.method, headers: req.headers, body: chunks.length ? Buffer.concat(chunks) : undefined }))
    const headers = Object.fromEntries(out.headers); delete headers['set-cookie']
    res.writeHead(out.status, { ...headers, 'set-cookie': out.headers.getSetCookie() })
    return res.end(Buffer.from(await out.arrayBuffer()))
  }
  try {
    const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '')
    const file = join('public', path.endsWith('/') ? path + 'index.html' : path)
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body)
  } catch { res.writeHead(404).end('Not found') }
}).listen(port, () => console.log(`http://localhost:${port}`))
