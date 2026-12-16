import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// dev-only: mirror the vercel.json redirect so /cccatalogs reaches the
// static page instead of falling through to the SPA's 404
const cccatalogsRedirect = {
  name: 'cccatalogs-redirect',
  configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: { writeHead: (c: number, h: Record<string, string>) => void; end: () => void }, next: () => void) => void) => void } }) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/cccatalogs' || req.url === '/cccatalogs/') {
        res.writeHead(302, { Location: '/cccatalogs/index.html' })
        res.end()
        return
      }
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cccatalogsRedirect],
  server: {
    // local API testing: run `vercel dev --listen 3001` separately (it only
    // needs to serve /api — its own frontend-serving is unused and can be
    // ignored) and this dev server proxies /api calls to it, so the site
    // itself keeps running on the normal 5173 you already use
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
