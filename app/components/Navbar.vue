<script setup lang="ts">
import site from "../data/site.json";

const route = useRoute();

const links = [
  { to: "/", label: "Beranda" },
  { to: "/tentang", label: "Tentang" },
  { to: "/paket-umrah", label: "Paket Umrah" },
  { to: "/galeri", label: "Galeri & Video" },
  { to: "/kontak", label: "Kontak" },
];

function isActive(to: string) {
  if (to === "/") return route.path === "/";
  return route.path.startsWith(to);
}

const mobileOpen = ref(false);
</script>

<template>
  <header class="site-header sticky top-0 z-50 bg-primary-950 border-b border-primary-800 shadow-lg">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2.5">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 text-white text-xl font-extrabold shadow-sm">
            ح
          </span>
          <span class="leading-tight">
            <span class="block text-lg font-extrabold text-white">{{ site.shortName }}</span>
            <span class="block text-[11px] font-medium tracking-[0.2em] text-secondary-300">Umrah &amp; Haji</span>
          </span>
        </NuxtLink>

        <!-- Desktop nav -->
        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="rounded-full px-4 py-2 text-sm font-semibold transition"
            :class="isActive(link.to)
              ? 'bg-gradient-to-br from-secondary-400 to-secondary-600 text-primary-950 visited:text-primary-950 shadow-sm'
              : 'text-primary-200 visited:text-primary-200 hover:bg-white/10 hover:text-white visited:hover:text-white'"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            :to="`https://wa.me/?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20paket%20umrah`"
            target="_blank"
            class="ml-3 rounded-full bg-gradient-to-br from-secondary-400 to-secondary-600 px-5 py-2 text-sm font-bold text-primary-950 shadow-sm transition hover:from-secondary-500 hover:to-secondary-700"
          >
            Pesan Sekarang
          </NuxtLink>
        </nav>

        <!-- Mobile toggle -->
        <button
          class="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-primary-800"
          aria-label="Menu"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="mobileOpen" class="md:hidden border-t border-primary-800 bg-primary-950">
      <nav class="mx-auto max-w-7xl space-y-1 px-4 py-4">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          @click="mobileOpen = false"
          class="block rounded-lg px-4 py-2.5 text-sm font-semibold transition"
          :class="isActive(link.to)
            ? 'bg-gradient-to-br from-secondary-400 to-secondary-600 text-primary-950 visited:text-primary-950'
            : 'text-primary-200 visited:text-primary-200 hover:bg-white/10 hover:text-white visited:hover:text-white'"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink
          :to="`https://wa.me/?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20paket%20umrah`"
          target="_blank"
          class="mt-2 block rounded-lg bg-gradient-to-br from-secondary-400 to-secondary-600 px-4 py-2.5 text-center text-sm font-bold text-primary-950"
        >
          Pesan Sekarang
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
