<script setup lang="ts">
import packagesData from "../data/packages.json";

useHead(
  useSeo({
    title: "Paket Haji — Samira Travel Internasional",
    description:
      "Pilih paket Haji Samira Travel Internasional: Haji Khusus dan Haji Furoda. Bimbingan manasik, hotel dekat Masjid, dan visa resmi.",
    keywords:
      "paket haji, haji khusus, haji furoda, biaya haji, haji plus, travel haji, samira travel, haji murah",
    path: "/paket-haji",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: "https://samiratravelinternasional.my.id/" },
          { "@type": "ListItem", position: 2, name: "Paket Haji", item: "https://samiratravelinternasional.my.id/paket-haji" },
        ],
      },
    ],
  }),
);

const paketHaji = packagesData.filter((p) => p.kategori === "haji");

const pilihanFilter = [
  { nilai: "semua", label: "Semua" },
  { nilai: "khusus", label: "Haji Khusus" },
  { nilai: "furoda", label: "Haji Furoda" },
];

const filter = ref("semua");

const paketTerfilter = computed(() =>
  filter.value === "semua"
    ? paketHaji
    : paketHaji.filter((p) => p.jenis === filter.value),
);
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="relative overflow-hidden py-24 text-white lg:py-28">
      <img
        src="/images/header-image/paket-haji-samira-travel-banner.webp"
        alt="Banner Paket Haji Samira Travel Internasional"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-primary-950/70"></div>
      <div class="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <nav class="mb-4 flex items-center justify-center gap-1.5 text-sm text-white/80" aria-label="Breadcrumb">
          <NuxtLink to="/" class="inline-flex items-center gap-1 font-semibold transition hover:text-white">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10" />
            </svg>
            Beranda
          </NuxtLink>
          <svg class="h-3.5 w-3.5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span class="font-bold text-white" aria-current="page">Paket Haji</span>
        </nav>
        <h1 class="text-4xl font-extrabold sm:text-5xl">Paket Haji</h1>
        <p class="mx-auto mt-4 max-w-2xl text-white/85">
          Wujudkan panggilan haji Anda bersama Samira Travel dengan pilihan paket yang aman dan berizin resmi.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-400 to-transparent"></div>
      </div>
    </section>

    <!-- ===== Section: Paket Haji + Filter ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Paket Haji</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Pilihan Paket Haji
          </h2>
          <p class="mt-3 max-w-xl text-slate-600">
            Pilih paket haji yang paling sesuai dengan kebutuhan dan kenyamanan Anda.
          </p>
        </div>
      </div>

      <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter kategori paket haji">
        <button
          v-for="p in pilihanFilter"
          :key="p.nilai"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="filter === p.nilai
            ? 'bg-primary-950 text-white shadow'
            : 'bg-primary-100/70 text-primary-800 hover:bg-primary-100'"
          :aria-pressed="filter === p.nilai"
          @click="filter = p.nilai"
        >
          {{ p.label }}
        </button>
      </div>

      <div v-if="paketTerfilter.length" class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
        <CostCard v-for="p in paketTerfilter" :key="p.id" :jadwal="p" />
      </div>
      <p v-else class="mt-10 text-center text-slate-500">Paket tidak ditemukan untuk filter ini.</p>
    </section>
  </div>
</template>
