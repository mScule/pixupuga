import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [svelte()],
    // Relative asset paths, so the build works from any subfolder
    // (itch.io serves HTML5 games from a path like /html/1234567/index.html)
    base: './'
})
