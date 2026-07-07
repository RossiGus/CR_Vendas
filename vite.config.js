import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // respeita a porta atribuída pelo ambiente (ex: preview do Claude); senão usa a padrão do Vite
  server: process.env.PORT ? { port: Number(process.env.PORT) } : undefined,
})
