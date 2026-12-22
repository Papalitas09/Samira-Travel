<script setup lang="ts">
import packagesData from "../data/packages.json";
import schedulesData from "../data/schedules.json";

useHead({
  title: "Paket Umrah — Samira Travel",
  meta: [
    {
      name: "description",
      content: "Lihat berbagai pilihan paket Umrah Samira Travel: Safara, Sukari, Safawi, dan Majol. Semua sudah termasuk visa, tiket, hotel, dan bimbingan ibadah.",
    },
    { property: "og:title", content: "Paket Umrah — Samira Travel" },
  ],
});
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="bg-primary-100 py-16 text-primary-950">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <nav class="mb-4 flex items-center justify-center gap-1.5 text-sm text-primary-700" aria-label="Breadcrumb">
          <NuxtLink to="/" class="inline-flex items-center gap-1 font-semibold transition hover:text-secondary-700">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10" />
            </svg>
            Beranda
          </NuxtLink>
          <svg class="h-3.5 w-3.5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span class="font-bold text-secondary-700" aria-current="page">Paket Umrah</span>
        </nav>
        <h1 class="text-4xl font-extrabold sm:text-5xl">Paket Umrah</h1>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">
          Pilih paket yang sesuai dengan kebutuhan dan budget Anda. Semua sudah termasuk visa, tiket, hotel, dan bimbingan ibadah.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-500 to-transparent"></div>
      </div>
    </section>

    <!-- Daftar paket -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-8">
        <PackageCard v-for="paket in packagesData" :key="paket.id" :paket="paket" />
      </div>

      <!-- Jadwal & Biaya Keberangkatan -->
      <div class="mt-20">
        <div class="flex flex-col items-center text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Jadwal &amp; Biaya</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Jadwal Keberangkatan
          </h2>
          <p class="mx-auto mt-4 max-w-2xl text-slate-600">
            Harga mulai setiap jadwal dapat berubah mengikuti situasi &amp; kondisi, terutama kurs rupiah.
          </p>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          <CostCard v-for="jadwal in schedulesData" :key="jadwal.id" :jadwal="jadwal" />
        </div>
      </div>

      <!-- Catatan -->
      <div class="mt-14 rounded-2xl bg-primary-100/60 p-6 text-sm text-primary-900 ring-1 ring-primary-200 sm:p-8">
        <h3 class="font-bold text-primary-900">📌 Catatan Penting</h3>
        <ul class="mt-3 list-inside list-disc space-y-1.5 text-primary-800">
          <li>Harga dapat berubah sewaktu-waktu mengikuti kurs &amp; kebijakan maskapai.</li>
          <li>Paket dapat disesuaikan (custom) sesuai kebutuhan jamaah.</li>
          <li>Kuota terbatas setiap periode, disarankan booking lebih awal.</li>
          <li>Konsultasi gratis via WhatsApp untuk detail &amp; syarat pendaftaran.</li>
        </ul>
      </div>
    </section>
  </div>
</template>
