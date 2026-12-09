import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { Server } from 'node:http'

export default defineConfig({
  plugins: [react(), tailwindcss()],
   server:{
    open:true
  }
})
