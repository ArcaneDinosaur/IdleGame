import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vitest/config'
import { svelteTesting } from '@testing-library/svelte/vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        svelte(),
        svelteTesting()
    ],
    server: {
        watch: {
            ignored: ['**/.vs/**'],
        },
    },
    test: {
        environment: 'jsdom',
        setupFiles: './vitest-setup.ts'
    }
})
