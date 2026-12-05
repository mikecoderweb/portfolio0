import { createRequire } from 'node:module'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Runs api/contact.js during `npm run dev`, the way Vercel does in production.
const localApi = () => ({
  name: 'local-api',
  configureServer(server) {
    Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), 'TELEGRAM_'))
    const handler = createRequire(import.meta.url)('./api/contact.js')

    server.middlewares.use('/api/contact', (req, res) => {
      let raw = ''
      req.on('data', (chunk) => {
        raw += chunk
        if (raw.length > 10000) req.destroy()
      })
      req.on('end', () => {
        try {
          req.body = JSON.parse(raw || '{}')
        } catch {
          req.body = {}
        }
        res.status = (code) => ((res.statusCode = code), res)
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(data))
        }
        handler(req, res)
      })
    })
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localApi()],
})
