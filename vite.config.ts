import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'
import viteReact from '@vitejs/plugin-react'
import tsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tsConfigPaths(),      // restores your @/ alias
    tailwindcss(),        // your styling
    tanstackStart(),      // no ssr:false, no static preset, no server.entry
    netlify(),            // Netlify deployment + local emulation
    viteReact(),          // must come after tanstackStart
  ],
})