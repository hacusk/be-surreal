import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/be-surreal/',
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // キャッシュ対象：ビルド成果物 + 画像フォーマット
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        // Canvas 合成はすべてクライアント完結なのでネットワーク不要
        // → キャッシュファーストで全リソースを提供
        runtimeCaching: [],
      },
      manifest: {
        name: 'BeSurreal.',
        short_name: 'BeSurreal.',
        description: '2枚の画像から、あの様式美をどうぞ。',
        theme_color: '#0a0a0a',
        background_color: '#0a0a0a',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/be-surreal/',
        start_url: '/be-surreal/',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
})
