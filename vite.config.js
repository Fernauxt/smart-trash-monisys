import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "masked-icon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "Smart Trash Monitoring System",
        short_name: "SmartMoniSys",
        description: "Sistem Pemantauan Tong Sampah Pintar",
        theme_color: "#f9f9f9",
        icons: [
          {
            src: "pwa-sts-icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-sts-icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
