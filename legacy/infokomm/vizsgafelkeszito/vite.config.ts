import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { handleCoach } from './server/coach.ts'
import { handleAllapot } from './server/allapot.ts'

// /api/coach: az AI-segítő a helyi dev-szerveren fut, így a kulcs nem kerül a böngészőbe.
function coach(): Plugin {
  return {
    name: 'coach',
    configureServer(server) {
      server.middlewares.use('/api/coach', (req, res) => void handleCoach(req, res))
    },
  }
}

// /api/allapot: haladás + jelölések fájlba (allapot/allapot.json); dev és preview (LAN) módban is
function allapot(): Plugin {
  return {
    name: 'allapot',
    configureServer(server) {
      server.middlewares.use('/api/allapot', handleAllapot)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/allapot', handleAllapot)
    },
  }
}

export default defineConfig(({ mode }) => {
  // .env.local → process.env (ANTHROPIC_API_KEY), prefix nélkül is
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return { plugins: [react(), coach(), allapot()], server: { watch: { ignored: ['**/allapot/**'] } } }
})
