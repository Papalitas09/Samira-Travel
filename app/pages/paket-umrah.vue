<script setup lang="ts">
import packagesData from "../data/packages.json";
import tipeData from "../data/tipe.json";

useHead(
  useSeo({
    title: "Paket Umrah — Samira Travel Internasional",
    description:
      "Pilih paket umrah sesuai kebutuhan Anda: Reguler, Plus Wisata, atau Spesial. Semua sudah termasuk visa, tiket, hotel dekat Masjid, dan bimbingan ibadah. Promo umrah murah dengan DP ringan.",
    keywords:
      "paket umrah, promo umrah, biaya umrah, umrah murah, paket umrah murah, umrah reguler, umrah plus wisata, umrah jakarta, travel umrah, samira travel",
    path: "/paket-umrah",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: "https://samiratravelinternasional.my.id/" },
          { "@type": "ListItem", position: 2, name: "Paket Umrah", item: "https://samiratravelinternasional.my.id/paket-umrah" },
        ],
      },
    ],
  }),
);

const paketUmrah = packagesData.filter((p) => p.kategori === "umrah");

const pilihanFilter = [
  { nilai: "semua", label: "Semua" },
  { nilai: "reguler", label: "Reguler" },
  { nilai: "plus-wisata", label: "Plus Wisata" },
  { nilai: "spesial", label: "Spesial" },
];

const filter = ref("semua");

// Palet warna kartu per tipe umrah — mengikuti warna kartu halaman live
const warnaTipe = {
  sky: {
    card: "bg-white ring-slate-100 hover:ring-sky-200",
    bar: "bg-sky-500",
    header: "from-sky-100 to-sky-200/70",
    label: "text-sky-600",
    judul: "text-primary-950",
    ikon: "bg-sky-100 text-sky-700",
    hotelCard: "bg-slate-50 ring-slate-100",
    hotelLabel: "text-slate-400",
    hotelNama: "text-slate-800",
    jarak: "text-slate-600",
    pin: "text-sky-600",
    divider: "border-slate-200/80",
    bintang: "text-sky-400",
    bintangLabel: "text-slate-600",
    benefitLabel: "text-slate-400",
    benefitText: "text-slate-700",
    cek: "bg-cta-100 text-cta-700",
  },
  emerald: {
    card: "bg-white ring-slate-100 hover:ring-emerald-200",
    bar: "bg-emerald-500",
    header: "from-emerald-100 to-emerald-200/70",
    label: "text-emerald-600",
    judul: "text-primary-950",
    ikon: "bg-emerald-100 text-emerald-700",
    hotelCard: "bg-slate-50 ring-slate-100",
    hotelLabel: "text-slate-400",
    hotelNama: "text-slate-800",
    jarak: "text-slate-600",
    pin: "text-emerald-600",
    divider: "border-slate-200/80",
    bintang: "text-emerald-400",
    bintangLabel: "text-slate-600",
    benefitLabel: "text-slate-400",
    benefitText: "text-slate-700",
    cek: "bg-cta-100 text-cta-700",
  },
  amber: {
    card: "bg-white ring-slate-100 hover:ring-amber-200",
    bar: "bg-amber-500",
    header: "from-amber-100 to-amber-200/70",
    label: "text-amber-600",
    judul: "text-primary-950",
    ikon: "bg-amber-100 text-amber-700",
    hotelCard: "bg-slate-50 ring-slate-100",
    hotelLabel: "text-slate-400",
    hotelNama: "text-slate-800",
    jarak: "text-slate-600",
    pin: "text-amber-600",
    divider: "border-slate-200/80",
    bintang: "text-amber-400",
    bintangLabel: "text-slate-600",
    benefitLabel: "text-slate-400",
    benefitText: "text-slate-700",
    cek: "bg-cta-100 text-cta-700",
  },
  premium: {
    card: "bg-gradient-to-b from-[#0a1e4e] via-[#0d2759] to-[#103065] ring-[#1b3a7a]/60 hover:ring-blue-500",
    bar: "bg-gradient-to-r from-amber-400 to-yellow-500",
    header: "from-[#0a1e4e] via-[#0d2759] to-[#0a1e4e]",
    label: "text-amber-300",
    judul: "text-white",
    ikon: "bg-amber-400/20 text-amber-300",
    hotelCard: "bg-white/10 ring-white/10",
    hotelLabel: "text-blue-300",
    hotelNama: "text-blue-50",
    jarak: "text-blue-200",
    pin: "text-amber-300",
    divider: "border-white/15",
    bintang: "text-amber-400",
    bintangLabel: "text-blue-200",
    benefitLabel: "text-blue-300",
    benefitText: "text-blue-100",
    cek: "bg-amber-400/20 text-amber-300",
  },
};

const tipeList = computed(() =>
  tipeData.map((t) => ({
    ...t,
    palet: warnaTipe[t.warna as keyof typeof warnaTipe] ?? warnaTipe.sky,
  })),
);

function bintang(jumlah: number) {
  return "★".repeat(jumlah);
}

const paketTerfilter = computed(() =>
  filter.value === "semua"
    ? paketUmrah
    : paketUmrah.filter((p) => p.jenis === filter.value),
);
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="relative overflow-hidden py-24 text-white lg:py-28">
      <img
        src="/images/header-image/paket-umrah-samira-travel-banner.webp"
        alt="Banner Paket Umrah Samira Travel Internasional"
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
          <span class="font-bold text-white" aria-current="page">Paket Umrah</span>
        </nav>
        <h1 class="text-4xl font-extrabold sm:text-5xl">Paket Umrah</h1>
        <p class="mx-auto mt-4 max-w-2xl text-white/85">
          Pilih paket yang sesuai dengan kebutuhan dan budget Anda. Semua sudah termasuk visa, tiket, hotel, dan bimbingan ibadah.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-400 to-transparent"></div>
      </div>
    </section>

    <!-- ===== Section 1: Tipe Umrah ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="text-center">
        <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Tipe Umrah</span>
        <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">Pilih Tipe yang Sesuai</h2>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">
          Setiap tipe memiliki tingkatan fasilitas yang berbeda. Pilih yang paling sesuai dengan kenyamanan dan kebutuhan Anda.
        </p>
      </div>

      <div class="mt-10 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
        <article
          v-for="t in tipeList"
          :key="t.nama"
          class="group relative mx-auto grid w-full min-w-0 max-w-md grid-cols-1 grid-rows-subgrid row-span-5 gap-y-0 overflow-hidden rounded-3xl shadow-sm ring-1 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/5"
          :class="t.palet.card"
        >
          <!-- Bar warna atas -->
          <div class="h-1.5 w-full" :class="t.palet.bar"></div>

          <!-- Header berwarna sesuai tipe -->
          <div class="relative flex flex-col justify-center bg-gradient-to-br px-6 pb-5 pt-5" :class="t.palet.header">
            <span
              v-if="t.warna === 'premium'"
              class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-950 shadow-sm"
            >
              ★ Premium
            </span>
            <p class="text-xs font-bold uppercase tracking-widest" :class="t.palet.label">{{ t.nama }}</p>
            <h3 class="mt-1 text-xl font-extrabold leading-tight tracking-tight sm:text-2xl" :class="t.palet.judul">
              Paket Umrah {{ t.nama }}
            </h3>
          </div>

          <!-- Hotel di Makkah -->
          <div class="mx-5 mt-5 flex min-w-0 flex-col rounded-2xl p-4 ring-1" :class="t.palet.hotelCard">
            <p class="text-[11px] font-bold uppercase tracking-wide" :class="t.palet.hotelLabel">Hotel di Makkah</p>
            <p class="mt-2.5 flex min-h-[4rem] items-start gap-2.5 break-words text-[15px] font-bold leading-snug" :class="t.palet.hotelNama">
              <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full" :class="t.palet.ikon">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 21V7a2 2 0 012-2h8a2 2 0 012 2v14M4 21h16M18 21V9a2 2 0 00-2-2h-4M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M9 13h6M9 17h6" />
                </svg>
              </span>
              {{ t.hotel.mekah.nama }}
            </p>
            <p class="mt-3 flex min-h-[2.5rem] items-center gap-1.5 text-sm" :class="t.palet.jarak">
              <svg class="h-4 w-4 shrink-0" :class="t.palet.pin" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {{ t.hotel.mekah.jarak }}
            </p>
            <div class="mt-auto pt-3.5">
              <div class="flex items-center gap-2 border-t pt-3.5" :class="t.palet.divider">
                <span class="text-sm tracking-wide" :class="t.palet.bintang" :aria-label="`Bintang ${t.hotel.mekah.bintang}`">{{ bintang(t.hotel.mekah.bintang) }}</span>
                <span class="text-xs font-semibold" :class="t.palet.bintangLabel">Hotel Bintang {{ t.hotel.mekah.bintang }}</span>
              </div>
            </div>
          </div>

          <!-- Hotel di Madinah -->
          <div class="mx-5 mt-4 flex min-w-0 flex-col rounded-2xl p-4 ring-1" :class="t.palet.hotelCard">
            <p class="text-[11px] font-bold uppercase tracking-wide" :class="t.palet.hotelLabel">Hotel di Madinah</p>
            <p class="mt-2.5 flex min-h-[4rem] items-start gap-2.5 break-words text-[15px] font-bold leading-snug" :class="t.palet.hotelNama">
              <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full" :class="t.palet.ikon">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 21V7a2 2 0 012-2h8a2 2 0 012 2v14M4 21h16M18 21V9a2 2 0 00-2-2h-4M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M9 13h6M9 17h6" />
                </svg>
              </span>
              {{ t.hotel.madinah.nama }}
            </p>
            <p class="mt-3 flex min-h-[2.5rem] items-center gap-1.5 text-sm" :class="t.palet.jarak">
              <svg class="h-4 w-4 shrink-0" :class="t.palet.pin" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {{ t.hotel.madinah.jarak }}
            </p>
            <div class="mt-auto pt-3.5">
              <div class="flex items-center gap-2 border-t pt-3.5" :class="t.palet.divider">
                <span class="text-sm tracking-wide" :class="t.palet.bintang" :aria-label="`Bintang ${t.hotel.madinah.bintang}`">{{ bintang(t.hotel.madinah.bintang) }}</span>
                <span class="text-xs font-semibold" :class="t.palet.bintangLabel">Hotel Bintang {{ t.hotel.madinah.bintang }}</span>
              </div>
            </div>
          </div>

          <!-- Benefit -->
          <div class="mx-5 mb-5 mt-4 flex min-w-0 flex-col">
            <p class="text-[11px] font-bold uppercase tracking-wide" :class="t.palet.benefitLabel">Benefit yang Didapat</p>
            <ul class="mt-3 space-y-2.5 text-sm" :class="t.palet.benefitText">
              <li v-for="b in t.benefit" :key="b" class="flex items-start gap-2.5">
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" :class="t.palet.cek">
                  <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span class="leading-snug">{{ b }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <!-- ===== Section 2: Paket Umrah + Filter ===== -->
    <section class="bg-primary-100/60 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Paket Umrah</span>
            <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Pilihan Paket Umrah
            </h2>
            <p class="mt-3 max-w-xl text-slate-600">
              Filter berdasarkan kategori paket untuk melihat pilihan yang paling sesuai dengan kebutuhan Anda.
            </p>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter kategori paket umrah">
          <button
            v-for="p in pilihanFilter"
            :key="p.nilai"
            type="button"
            class="rounded-full px-4 py-2 text-sm font-semibold transition"
            :class="filter === p.nilai
              ? 'bg-primary-950 text-white shadow'
              : 'bg-white/70 text-primary-800 hover:bg-white'"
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
      </div>
    </section>
  </div>
</template>
