import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import path from 'path'
import { projectImagesPlugin } from './src/plugins/vite-plugin-project-images'
import { webpPlugin } from './src/plugins/vite-plugin-webp'

// En local, /api/auditor ejecuta la misma función que Vercel (api/auditor.ts)
function apiAuditorDev(): Plugin {
  return {
    name: 'api-auditor-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/auditor', async (req, res) => {
        const { GET, POST } = await server.ssrLoadModule('/api/auditor.ts')
        const headers = { 'x-forwarded-for': '127.0.0.1', 'content-type': 'application/json' }
        let response: Response
        if (req.method === 'POST') {
          const trozos: Buffer[] = []
          for await (const trozo of req) trozos.push(trozo as Buffer)
          const body = Buffer.concat(trozos).toString('utf8')
          response = await POST(new Request(`http://localhost${req.originalUrl}`, { method: 'POST', headers, body }))
        } else {
          response = await GET(new Request(`http://localhost${req.originalUrl}`, { headers }))
        }
        res.statusCode = response.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await response.text())
      })
      // Reseñas de Google: misma función que en Vercel (api/reviews.ts); sin clave, devuelve las de ejemplo
      server.middlewares.use('/api/reviews', async (_req, res) => {
        const { GET } = await server.ssrLoadModule('/api/reviews.ts')
        const response: Response = await GET()
        res.statusCode = response.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await response.text())
      })
    },
  }
}

export default defineConfig({
  plugins: [
    webpPlugin(),
    projectImagesPlugin(),
    TanStackRouterVite({ routesDirectory: './src/routes', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    apiAuditorDev(),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  // Build de servidor para el prerender: react-helmet-async es CommonJS y se empaqueta
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  // El manifiesto dice qué trozo de JS lleva cada página (lo usa el prerender para precargarlo)
  build: {
    manifest: true,
  },
})
