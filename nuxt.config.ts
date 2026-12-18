// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Samira Travel — Agen Travel Umrah & Haji Terpercaya',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Samira Travel adalah agen perjalanan Umrah dan Haji terpercaya dengan paket lengkap, bimbingan ibadah, hotel dekat Masjid, serta izin resmi Kemenag.',
        },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#0B3B8C' },
        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Samira Travel' },
        { property: 'og:title', content: 'Samira Travel — Agen Travel Umrah & Haji Terpercaya' },
        {
          property: 'og:description',
          content: 'Wujudkan panggilan Umrah Anda bersama Samira Travel. Paket lengkap, aman, dan penuh keberkahan.',
        },
        { property: 'og:image', content: '/og-image.svg' },
        { property: 'og:locale', content: 'id_ID' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Samira Travel — Agen Travel Umrah & Haji' },
        {
          name: 'twitter:description',
          content: 'Paket Umrah lengkap dengan bimbingan ibadah dan hotel dekat Masjid.',
        },
        { name: 'twitter:image', content: '/og-image.svg' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: 'https://samiratravel.id/' },
      ],
      script: [
        { src: 'https://www.googletagmanager.com/gtag/js?id=G-89K45WQ1NB', async: true },
        {
          innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-89K45WQ1NB');`,
        },
      ],
      style: [
        {
          // Critical CSS: stabilkan struktur inti sebelum bundle style tiba (mengurangi FOUC di dev)
          innerHTML:
            '#__nuxt{min-height:100vh;background:#eef4ff}html,body{background:#eef4ff;color:#0f172a}' +
            '.site-header{background:#e2eeff !important}' +
            '.site-footer{background:#e2eeff !important}',
        },
      ],
    },
  },
  routeRules: {
    '/': { swr: 3600 },
    '/paket-umrah': { swr: 3600 },
    '/tentang': { swr: 3600 },
    '/galeri': { swr: 3600 },
    '/kontak': { swr: 3600 },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
