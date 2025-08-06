import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/text_exp/', 
  plugins: [vue()],
})
