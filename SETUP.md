# Putting Dino English on Vercel

The same parts as pnltracker: Vercel, Neon Postgres, Drizzle, and Better Auth with Google.
Until all of this is set, the site shows only a sign-in page that says it is not set up.

## 1. Vercel project

1. Go to https://vercel.com/new and import `eikenLearing`. Leave the build settings alone: `vercel.json` has them.
2. Deploy. You now have an address such as `https://eiken-learing.vercel.app`.

## 2. Google sign-in

You can reuse the OAuth client of pnltracker or make a new one. A new one shows "Dino English" on the sign-in page.

1. https://console.cloud.google.com → APIs & Services → Credentials → OAuth client ID → Web application.
2. Authorised JavaScript origins: `https://<your-app>.vercel.app` and `http://localhost:3000`
3. Authorised redirect URIs, exactly:
   ```
   https://<your-app>.vercel.app/api/auth/callback/google
   http://localhost:3000/api/auth/callback/google
   ```
4. If the consent screen is in Testing mode, add every address that will sign in under Test users.

## 3. Database

**Give this app its own database.** It has a `user` table, and so does pnltracker, so the two cannot share one.

- Easiest: in the Vercel project, Storage → Create Database → Neon, region Singapore or the nearest offered. It sets `DATABASE_URL` for you.
- Or in Neon: make a new project (or a new database inside the pnltracker project) and copy the **pooled** address, the one with `-pooler`.

The tables are made by the next production deploy. There is no command to run.

## 4. Environment variables

Vercel project → Settings → Environment Variables, for Production:

| Name | Value |
|---|---|
| `DATABASE_URL` | From step 3 (already there if you used Storage) |
| `BETTER_AUTH_SECRET` | A new one: `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` | From step 2 |
| `GOOGLE_CLIENT_SECRET` | From step 2 |
| `ALLOWED_EMAIL` | Your address. Several are fine, with commas between them |

`BETTER_AUTH_URL` is only needed if the address people use is not the project's main production domain.

Then **redeploy**: new variables only reach new deployments. The build log should say `Tables are up to date.`

## 5. Sign in

Open the site and press **Continue with Google**, once on each device. Nothing else is shown before that. The top of the home page says "Saved" when saving works. Stars earned on a device before signing in are added, not lost.

On an iPhone or iPad: open the site in Safari → Share → Add to Home Screen, then open it from the new icon and sign in there. The icon keeps its own sign-in, separate from Safari.

## How saving works

- Everything is saved in the browser first, so lessons keep working without internet.
- When signed in, each change is also sent to `/api/progress`, which combines it with the saved copy.
- Everyone in `ALLOWED_EMAIL` shares one progress, so both parents see the same stars.
- Every answer is recorded: the picks in order, the time taken, and how often he used the sound for help. The newest 1,500 are kept.
- The child's first name can be added on the Grown-ups page. It takes the place of Kip's name on screen and in the sound. It is kept in the database with the progress, never in the code.
- A voice file with recordings of that name can be added there too (see `tools/make_audio.py`). It goes in the `voice` table. Without one, the device's own voice reads those lines.
- "Clear all progress" keeps the name. It clears the rest on every signed-in device.
- Preview deployments show only the sign-in page, because Google sign-in works only on the addresses listed in step 2.

## Run it locally

```bash
npm install
cp .env.example .env     # fill it in; use a separate dev database
npm run db:migrate
npm run dev              # http://localhost:3000
npm test                 # combining progress
DATABASE_URL=postgresql://localhost/dino_test npm run test:api   # needs an empty local Postgres, migrated first
```

## If something goes wrong

| What you see | Why |
|---|---|
| "Sign-in is not set up yet" | A variable is missing. The function log names it. Redeploy after adding it. |
| Google says `redirect_uri_mismatch` | The redirect address in step 2 is not exactly the same as your site's. |
| "That Google account is not on the allowed list" | Add it to `ALLOWED_EMAIL` and redeploy. |
| "The server cannot be reached" | The database did not answer, or there is no internet. Check `DATABASE_URL` and the function log. |
| The build says tables already exist | `DATABASE_URL` points at another app's database. |
