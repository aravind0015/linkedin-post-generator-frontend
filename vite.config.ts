import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/linkedin-post-generator-frontend/',
  plugins: [react()],
});
