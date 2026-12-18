<script setup lang="ts">
import site from "../data/site.json";

const { trackEvent } = useAnalytics();

function handleSocialClick(key: string) {
  trackEvent("click_social", { media: key });
}

const contactCards = [
  {
    key: "whatsapp",
    judul: "WhatsApp",
    desc: "Chat langsung dengan admin",
    hint: "Respon cepat di jam kerja",
    warna: "bg-cta-600",
    icon: "whatsapp",
    featured: true,
  },
  {
    key: "email",
    judul: "Email",
    desc: site.social.email.handle,
    warna: "bg-secondary-500",
    icon: "email",
  },
  {
    key: "instagram",
    judul: "Instagram",
    desc: site.social.instagram.handle,
    warna: "bg-pink-500",
    icon: "instagram",
  },
  {
    key: "tiktok",
    judul: "TikTok",
    desc: site.social.tiktok.handle,
    warna: "bg-slate-900",
    icon: "tiktok",
  },
  {
    key: "facebook",
    judul: "Facebook",
    desc: site.social.facebook.handle,
    warna: "bg-blue-600",
    icon: "facebook",
  },
  {
    key: "youtube",
    judul: "YouTube",
    desc: site.social.youtube.handle,
    warna: "bg-red-600",
    icon: "youtube",
  },
];
</script>

<template>
  <div>
    <div class="grid gap-4">
      <!-- WhatsApp featured -->
      <a
        v-for="c in contactCards"
        :key="c.key"
        :href="site.social[c.key].url"
        target="_blank"
        rel="noopener"
        class="group relative overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1"
        :class="c.featured
          ? 'flex items-center gap-5 bg-gradient-to-br from-cta-600 to-cta-800 p-6 text-white shadow-md hover:shadow-xl sm:p-7'
          : 'flex items-center gap-4 bg-white p-5 shadow-sm ring-1 ring-slate-100 hover:shadow-xl hover:ring-primary-200'"
        @click="handleSocialClick(c.key)"
      >
        <!-- Airy glow di kartu unggulan -->
        <span
          v-if="c.featured"
          class="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl"
        ></span>

        <span
          class="flex shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110"
          :class="c.featured ? 'h-14 w-14 bg-white/20 lg:h-16 lg:w-16' : 'h-12 w-12 ' + c.warna"
        >
          <svg v-if="c.icon === 'whatsapp'" class="h-6 w-6 lg:h-7 lg:w-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <svg v-else-if="c.icon === 'email'" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <svg v-else-if="c.icon === 'instagram'" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
          <svg v-else-if="c.icon === 'tiktok'" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
          </svg>
          <svg v-else-if="c.icon === 'facebook'" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          <svg v-else-if="c.icon === 'youtube'" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </span>

        <span class="min-w-0 flex-1">
          <span
            class="block break-words font-bold"
            :class="c.featured ? 'text-lg text-white lg:text-xl' : 'text-slate-900'"
          >{{ c.judul }}</span>
          <span
            class="block break-words"
            :class="c.featured ? 'mt-1 text-sm text-white/85' : 'mt-0.5 text-sm text-slate-500 lg:truncate'"
          >{{ c.desc }}</span>
          <span
            v-if="c.featured"
            class="mt-2 hidden items-center gap-1.5 text-sm font-semibold text-white lg:inline-flex"
          >
            {{ c.hint }}
          </span>
        </span>

        <!-- Panah petunjuk -->
        <span
          class="rounded-full transition duration-300"
          :class="c.featured
            ? 'flex h-11 w-11 items-center justify-center bg-white/20 lg:scale-100 lg:group-hover:scale-110'
            : 'flex h-9 w-9 shrink-0 items-center justify-center text-slate-300 group-hover:text-secondary-600 lg:-translate-x-1 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100'"
          aria-hidden="true"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
          </svg>
        </span>
      </a>
    </div>

    <!-- Info detail -->
    <div class="mt-8 grid gap-5 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 p-6 text-slate-700 ring-1 ring-primary-200 sm:grid-cols-3">
      <div class="flex items-start gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-secondary-600 ring-1 ring-primary-300">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </span>
        <div>
          <p class="font-semibold text-primary-950">Alamat</p>
          <p class="mt-1 text-sm text-slate-600">{{ site.address }}</p>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-secondary-600 ring-1 ring-primary-300">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </span>
        <div>
          <p class="font-semibold text-primary-950">Jam Operasional</p>
          <p class="mt-1 text-sm text-slate-600">{{ site.operationalHours }}</p>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-secondary-600 ring-1 ring-primary-300">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </span>
        <div>
          <p class="font-semibold text-primary-950">Email</p>
          <p class="mt-1 text-sm text-slate-600">{{ site.email }}</p>
        </div>
      </div>
    </div>

    <!-- Google Maps -->
    <div class="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      <div class="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <h3 class="flex items-center gap-2 text-sm font-bold text-slate-900">
          <svg class="h-5 w-5 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {{ site.gmaps.title }}
        </h3>
        <a
          :href="site.gmaps.url"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-1 text-xs font-semibold text-secondary-600 transition hover:text-secondary-700"
        >
          Buka di Maps
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
      <div class="relative aspect-[4/3] w-full sm:aspect-video">
        <iframe
          :src="site.gmaps.embedUrl"
          :title="site.gmaps.title"
          class="h-full w-full border-0"
          loading="lazy"
          allowfullscreen
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </div>
</template>
