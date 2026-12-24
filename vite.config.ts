import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// One self-contained index.html: works on GitHub Pages and by double-clicking it with no internet.
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()] })
