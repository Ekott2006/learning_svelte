import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { heyApiPlugin } from "@hey-api/vite-plugin"


// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [svelte(), heyApiPlugin({
    config: {
      input: 'http://localhost:5000/openapi/json',
      output: 'src/api',
      plugins: [
        { name: "@hey-api/client-ofetch", 
          baseUrl: 'http://localhost:5000', }
      ]
    },
  }),],
})
