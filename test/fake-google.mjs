// Stands in for Google's token server: the "code" is the email address that signs in.
const real = globalThis.fetch, b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
globalThis.fetch = async (input, init) => {
  const url = String(input?.url ?? input)
  if (!url.startsWith('https://oauth2.googleapis.com/token')) return real(input, init)
  const email = new URLSearchParams(String(init?.body ?? (await input.text()))).get('code'), now = Math.floor(Date.now() / 1000)
  const id = [b64({ alg: 'RS256', kid: 'x' }), b64({ iss: 'https://accounts.google.com', aud: process.env.GOOGLE_CLIENT_ID, sub: 'id-' + email, email, email_verified: true, name: 'Test', iat: now, exp: now + 3600 }), 'sig'].join('.')
  return Response.json({ access_token: 'a', id_token: id, token_type: 'Bearer', expires_in: 3600, scope: 'openid email profile' })
}
