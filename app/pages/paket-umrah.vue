<script setup lang="ts">
import packagesData from "../data/packages.json";

useHead({
  title: "Paket Umrah — Samira Travel",
  meta: [
    {
      name: "description",
      content: "Lihat berbagai pilihan paket Umrah Samira Travel: Hemat, Standar, dan Deluxe VIP. Semua sudah termasuk visa, tiket, hotel, dan bimbingan ibadah.",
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
        <h1 class="text-4xl font-extrabold sm:text-5xl">Paket Umrah</h1>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">
          Pilih paket yang sesuai dengan kebutuhan dan budget Anda. Semua sudah termasuk visa, tiket, hotel, dan bimbingan ibadah.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-500 to-transparent"></div>
      </div>
    </section>

    <!-- Daftar paket -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <PackageCard v-for="paket in packagesData" :key="paket.id" :paket="paket" />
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
