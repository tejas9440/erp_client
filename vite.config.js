// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })






// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import { VitePWA } from 'vite-plugin-pwa'

// export default defineConfig({
//   plugins: [
//     react(),
//     VitePWA({
//       registerType: 'autoUpdate',
//       includeAssets: [
//         'favicon.svg',
//         'favicon.ico',
//         'robots.txt',
//         'apple-touch-icon.png',
//       ],
//       manifest: {
//         name: 'My ERP App',
//         short_name: 'ERP',
//         description: 'React ERP Progressive Web App',
//         theme_color: '#0f172a', // update with your theme
//         background_color: '#ffffff',
//         display: 'standalone',
//         start_url: '/',
//         icons: [
//           {
//             src: '/vite.svg',
//             sizes: '192x192',
//             type: 'image/png',
//           },
//           {
//             src: '/vite.svg',
//             sizes: '512x512',
//             type: 'image/png',
//           },
//           {
//             src: '/vite.svg',
//             sizes: '512x512',
//             type: 'image/png',
//             purpose: 'any maskable',
//           },
//         ],
//       },
//     }),
//   ],
// })




// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
