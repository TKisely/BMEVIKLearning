import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

export default defineConfig({
  output: 'static',
  integrations: [react()],
  trailingSlash: 'always',
  server: { port: 4321, host: true },
  devToolbar: { enabled: false },
})
