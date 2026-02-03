import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // Safely replace the specific key. If undefined, default to empty string.
      // Do NOT define 'process.env': {} as it breaks React's internal checks.
      'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
    }
  }
})