<script setup lang="ts">
import site from "../data/site.json";

const { trackEvent } = useAnalytics();

useHead(
  useSeo({
    title: "Kontak — Samira Travel Internasional",
    description:
      "Hubungi Samira Travel Internasional melalui WhatsApp, Instagram, TikTok, Facebook, dan YouTube. Kami siap melayani pendaftaran Umrah & Haji Anda.",
    keywords:
      "kontak samira travel, konsultasi umrah, wa travel umrah, hubungi samira travel, alamat samira travel",
    path: "/kontak",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: "https://samiratravelinternasional.my.id/" },
          { "@type": "ListItem", position: 2, name: "Kontak", item: "https://samiratravelinternasional.my.id/kontak" },
        ],
      },
    ],
  }),
);

// Data form konsultasi
const nama = ref("");
const wa = ref("");
const paket = ref("");
const pesan = ref("");

function kirimWA() {
  trackEvent("whatsapp_click");

  // Baca nilai field langsung saat tombol diklik, agar selalu terbaru
  const message = [
    "Assalamualaikum, saya ingin konsultasi umrah.",
    "",
    `Nama Lengkap: ${nama.value.trim() || "-"}`,
    `Nomor WhatsApp: ${wa.value.trim() || "-"}`,
    `Paket yang Diminati: ${paket.value || "-"}`,
    `Pesan: ${pesan.value.trim() || "-"}`,
  ].join("\n");

  const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="relative overflow-hidden py-24 text-white lg:py-28">
      <img
        src="/images/header-image/kontak-samira-travel-banner.webp"
        alt="Banner Kontak Samira Travel Internasional"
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
          <span class="font-bold text-white" aria-current="page">Kontak Kami</span>
        </nav>
        <h1 class="text-4xl font-extrabold sm:text-5xl">Kontak Kami</h1>
        <p class="mx-auto mt-4 max-w-2xl text-white/85">
          Hubungi kami melalui berbagai platform yang tersedia. Kami siap melayani Anda.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-400 to-transparent"></div>
      </div>
    </section>

    <!-- Contact -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 class="text-2xl font-extrabold text-slate-900">Terhubung dengan Kami</h2>
          <p class="mt-3 text-slate-600">
            Pilih media yang paling Anda sukai untuk berkomunikasi dengan tim {{ site.name }}.
          </p>
          <div class="mt-8">
            <ContactInfo />
          </div>
        </div>

        <!-- Kolom kanan: form + Google Maps -->
        <div class="flex flex-col gap-6">
          <!-- Form konsultasi -->
          <div class="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
            <h3 class="text-xl font-extrabold text-slate-900">Formulir Konsultasi</h3>
            <p class="mt-2 text-sm text-slate-500">
              Isi data Anda, tim kami akan menghubungi Anda melalui WhatsApp.
            </p>
            <form class="mt-6 space-y-4">
              <div>
                <label class="mb-1.5 block text-sm font-semibold text-slate-700">Nama Lengkap</label>
                <input
                  v-model="nama"
                  type="text"
                  placeholder="Nama Anda"
                  class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                />
              </div>
              <div>
                <label class="mb-1.5 block text-sm font-semibold text-slate-700">Nomor WhatsApp</label>
                <input
                  v-model="wa"
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                />
              </div>
              <div>
                <label class="mb-1.5 block text-sm font-semibold text-slate-700">Paket yang Diminati</label>
                <select
                  v-model="paket"
                  class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                  <option value="">-- Pilih Paket --</option>
                  <option>Paket Umrah Safara</option>
                  <option>Paket Umrah Sukari</option>
                  <option>Paket Umrah Safawi</option>
                  <option>Paket Umrah Majol</option>
                  <option>Konsultasi</option>
                </select>
              </div>
              <div>
                <label class="mb-1.5 block text-sm font-semibold text-slate-700">Pesan</label>
                <textarea
                  v-model="pesan"
                  rows="3"
                  placeholder="Tuliskan pertanyaan Anda..."
                  class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                ></textarea>
              </div>
              <button
                type="button"
                @click="kirimWA"
                class="block w-full rounded-full bg-gradient-to-br from-cta-500 to-cta-700 px-5 py-3.5 text-sm font-bold text-white text-center transition hover:from-cta-600 hover:to-cta-800"
              >
                Kirim via WhatsApp
              </button>
            </form>
          </div>

          <!-- Google Maps -->
          <div class="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100">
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
            <div class="relative aspect-[4/3] w-full sm:aspect-[16/8]">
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
      </div>
    </section>
  </div>
</template>
