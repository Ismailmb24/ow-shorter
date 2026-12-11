import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 3000,
    allowedHosts: true,
    proxy: {
      "/api/lix": {
        target: "https://lix.li",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/lix/, ""),
      },
    },
  },
  envPrefix: "PUBLIC_"
})
