// Google sign-in. vercel.json sends every /api/auth/... address here.
import { missingSettings, notSetUp, server } from '../lib/server.mjs'

function handle(request) {
  if (missingSettings().length) return notSetUp()
  // Vercel may hand over the rewritten address with the rest of the path as ?authPath=...
  const url = new URL(request.url), rest = url.searchParams.getAll('authPath').join('/')
  if (rest || url.searchParams.has('authPath')) {
    url.searchParams.delete('authPath')
    url.pathname = '/api/auth/' + rest
    request = new Request(url, request)
  }
  return server().auth.handler(request)
}
export const GET = handle
export const POST = handle
