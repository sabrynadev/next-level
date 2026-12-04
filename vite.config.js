import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_SITE_URL', 'VERCEL_PROJECT_PRODUCTION_URL'])
  const site = env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL)
  const origin = site ? new URL(site).origin : ''

  return {
    plugins: [
      react(),
      {
        name: 'social-image-url',
        transformIndexHtml(html) {
          return origin ? html.replace('content="/images/social.jpg"', 'content="' + origin + '/images/social.jpg"') : html
        },
      },
    ],
  }
})
