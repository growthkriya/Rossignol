
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    // Relative paths work with GitHub Pages project URLs.
    base: './',

    plugins: [react(), tailwindcss()],

    resolve: {
        alias: {
            // @ points to the preview src folder.
            '@': fileURLToPath(new URL('./src', import.meta.url)),

            // Replace Inertia imports with our local compatibility file.
            '@inertiajs/react': fileURLToPath(
                new URL('./src/lib/inertia-shim.tsx', import.meta.url),
            ),
        },
    },
});
