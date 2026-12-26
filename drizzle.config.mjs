import { defineConfig } from 'drizzle-kit'
export default defineConfig({ schema: './lib/schema.mjs', out: './drizzle', dialect: 'postgresql' })
