<script setup lang="ts">
const { openZoom } = useImageZoom();

const fotoPPIU = "/images/Other/PPIU-RESMI-SAMIRA-TRAVEL.webp";

const poin = [
  "Terdaftar & berizin resmi Kementerian Agama Republik Indonesia",
  "Penyelenggara Perjalanan Ibadah Umrah (PPIU) resmi",
  "Berpegang pada prinsip 5 Pasti Umrah",
  "Legalitas transparan dan dapat dipertanggungjawabkan",
];
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
    <div class="grid items-center gap-12 lg:grid-cols-2">
      <!-- Foto PPIU -->
      <div class="relative lg:order-2">
        <div class="aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
          <img
            :src="fotoPPIU"
            alt="Izin Resmi PPIU Kemenag Samira Travel Internasional"
            class="h-full w-full object-contain object-center p-2"
            @click="openZoom(fotoPPIU, 'Legalisir PPIU Samira Travel')"
          />
        </div>
        <div class="absolute -bottom-5 -left-4 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-secondary-500 to-secondary-700 px-5 py-3 text-white shadow-lg sm:-left-6">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span class="text-sm font-bold">Izin Resmi Kemenag</span>
        </div>
      </div>

      <!-- Teks -->
      <div class="lg:order-1">
        <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Legalitas</span>
        <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Legalitas &amp; Izin Resmi
        </h2>
        <p class="mt-5 leading-relaxed text-slate-600">
          Samira Travel terdaftar dan berizin resmi sebagai Penyelenggara Perjalanan Ibadah Umrah (PPIU)
          dari Kementerian Agama Republik Indonesia. Legalitas ini menjadi jaminan bahwa setiap perjalanan
          ibadah Anda dikelola secara resmi, aman, dan dapat dipertanggungjawabkan.
        </p>
        <ul class="mt-6 space-y-3 text-sm text-slate-700">
          <li v-for="(item, i) in poin" :key="i" class="flex items-start gap-3">
            <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-800">
              <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <span class="leading-relaxed">{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
