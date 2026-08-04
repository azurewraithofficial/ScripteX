import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),

      '@app': path.resolve(__dirname, './src/app'),
      '@components': path.resolve(__dirname, './src/components'),
      '@features': path.resolve(__dirname, './src/features'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@layouts': path.resolve(__dirname, './src/layouts'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@providers': path.resolve(__dirname, './src/providers'),
      '@router': path.resolve(__dirname, './src/router'),
      '@services': path.resolve(__dirname, './src/services'),
      '@stores': path.resolve(__dirname, './src/stores'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@types': path.resolve(__dirname, './src/types'),
      '@utils': path.resolve(__dirname, './src/utils'),

      '@core': path.resolve(__dirname, '../../packages/core/src'),
      '@runtime': path.resolve(__dirname, '../../packages/runtime/src'),
      '@sdk': path.resolve(__dirname, '../../packages/sdk/src'),
      '@plugin-runtime': path.resolve(
        __dirname,
        '../../packages/plugin-runtime/src'
      )
    }
  },

  server: {
    port: 1420,
    strictPort: true,
    open: false
  },

  preview: {
    port: 4173,
    strictPort: true
  },

  build: {
    target: 'es2024',

    sourcemap: true,

    outDir: 'dist',

    emptyOutDir: true,

    chunkSizeWarningLimit: 1000
  },

  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'zustand',
      'react-router-dom'
    ]
  },

  clearScreen: false
});