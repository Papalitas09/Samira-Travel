// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

const siteUrl = "https://samiratravelinternasional.my.id";
const defaultTitle = "Samira Travel Internasional — Agen Travel Umrah & Haji Terpercaya";
const defaultDescription =
  "Samira Travel Internasional adalah agen perjalanan Umrah dan Haji terpercaya dengan paket lengkap, bimbingan ibadah, hotel dekat Masjidil Haram & Masjid Nabawi, serta izin resmi Kemenag. Promo Umrah murah dengan DP ringan.";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness"],
  "name": "Samira Travel Internasional",
  "alternateName": "Samira Travel",
  "description": defaultDescription,
  "url": siteUrl,
  "telephone": "+6285811782999",
  "email": "admin@samiratravelinternasional.my.id",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Malaka Merah No. 7/6, Pondok Kopi, Duren Sawit",
    "addressLocality": "Jakarta Timur",
    "postalCode": "13460",
    "addressRegion": "DKI Jakarta",
    "addressCountry": "ID",
  },
  "areaServed": "Indonesia",
  "priceRange": "Rp10.000.000 - Rp100.000.000",
  "openingHours": "Mo-Sa 08:00-20:00",
  "image": `${siteUrl}/images/header-image/samira-travel-umrah-banner.png`,
  "sameAs": [
    "https://www.instagram.com/samiratravelinternasional",
    "https://www.tiktok.com/@samiratravelinternasonal",
    "https://web.facebook.com/samiratravel2026",
    "https://youtube.com/@samiratravel",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Samira Travel Internasional",
  "alternateName": "Samira Travel",
  "url": siteUrl,
  "description": defaultDescription,
  "inLanguage": "id-ID",
  "publisher": {
    "@type": "Organization",
    "name": "Samira Travel Internasional",
    "url": siteUrl,
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${siteUrl}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: defaultTitle,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: defaultDescription },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#0B3B8C' },
        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Samira Travel Internasional' },
        { property: 'og:locale', content: 'id_ID' },
        { property: 'og:title', content: defaultTitle },
        { property: 'og:description', content: defaultDescription },
        { property: 'og:url', content: siteUrl },
        { property: 'og:image', content: `${siteUrl}/images/header-image/samira-travel-umrah-banner.png` },
        { property: 'og:image:alt', content: 'Samira Travel Internasional — Agen Travel Umrah & Haji' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: defaultTitle },
        { name: 'twitter:description', content: defaultDescription },
        { name: 'twitter:image', content: `${siteUrl}/images/header-image/samira-travel-umrah-banner.png` },
        // SEO dasar
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'rating', content: 'general' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: `${siteUrl}/` },
        { rel: 'alternate', hreflang: 'id-ID', href: siteUrl },
      ],
      script: [
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-89K45WQ1NB',
          async: true,
        },
        {
          innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-89K45WQ1NB');`,
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(organizationSchema),
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(websiteSchema),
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
    '/paket-haji': { swr: 3600 },
    '/tentang': { swr: 3600 },
    '/galeri': { swr: 3600 },
    '/kontak': { swr: 3600 },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
