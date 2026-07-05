import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset URLs relative so the build runs from any path,
// including a GitHub Pages project subpath (user.github.io/repo/).
export default defineConfig({ base: './', plugins: [react()] });
