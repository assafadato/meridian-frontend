import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiUrl = env.VITE_API_URL ?? 'http://localhost:8080'

  return {
    plugins: [react()],
    server: {
      port: 3000,
      proxy: {
        // In dev the Vite proxy forwards /api/* to the backend,
        // so axiosInstance can keep a relative baseURL.
        '/api': {
          target: apiUrl,
          changeOrigin: true,
        },
      },
    },
  }
})
