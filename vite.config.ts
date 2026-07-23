import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    
  ],

  server: {
    open: '/',
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://geektest.ir',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path,
      },
    },
  },

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    manifest: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]',
      },
    },
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@app': path.resolve(__dirname, 'src/app'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@features': path.resolve(__dirname, 'src/features'),
      '@shared': path.resolve(__dirname, 'src/shared'),
      '@routes': path.resolve(__dirname, 'src/shared/routes'),
      '@stores': path.resolve(__dirname, 'src/stores'),
      '@layout': path.resolve(__dirname, 'src/layout'),
    },
  },
});