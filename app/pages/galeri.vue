<script setup lang="ts">
useHead(
  useSeo({
    title: "Galeri & Video — Samira Travel Internasional",
    description:
      "Dokumentasi galeri foto dan video perjalanan ibadah Umrah dan Haji jamaah Samira Travel Internasional.",
    keywords:
      "galeri umrah, video umrah, dokumentasi jamaah, video testimoni umrah, samira travel, foto umrah",
    path: "/galeri",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: "https://samiratravelinternasional.my.id/" },
          { "@type": "ListItem", position: 2, name: "Galeri & Video", item: "https://samiratravelinternasional.my.id/galeri" },
        ],
      },
    ],
  }),
);

const fotoPerjalanan = [
  { src: "/images/perjalanan/samira-travel-perjalanan-4.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-perjalanan-5.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-perjalanan-dokumentasi-1.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-perjalanan-dokumentasi-2.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-perjalanan-dokumentasi-3.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-plus-wisata.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-umrah-perjalanan-dokumentasi-1.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-umrah-perjalanan-dokumentasi-2.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-umrah-perjalanan-dokumentasi-3.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-umrah-perjalanan-dokumentasi-4.webp", kategori: "perjalanan" },
  { src: "/images/perjalanan/samira-travel-umrah-perjalanan-dokumentasi-5.webp", kategori: "perjalanan" },
];

const fotoLainnya = [
  { src: "/images/promo/promo-umrah-dp-murah-samira-travel.webp", kategori: "lainnya" },
  { src: "/images/promo/promo-umrah-samira-travel-yessi.webp", kategori: "lainnya" },
  { src: "/images/promo/samira-travel-umrah-promo-dp-setengah-juta.webp", kategori: "lainnya" },
  { src: "/images/promo/samira-travel-umrah-promo.webp", kategori: "lainnya" },
  { src: "/images/promo/samira-travel-umrah-yessi-sri-wahyuni.webp", kategori: "lainnya" },
  { src: "/images/promo/samira-umrah-travel-umrah-promo-besar.webp", kategori: "lainnya" },
  { src: "/images/header-image/samira-travel-umrah-dulu-bayar-belakangan-banner.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-dokumentasi.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-dokumentasi-akad-1.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-dokumentasi-akad-2.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-dokumentasi-akad-3.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-dokumentasi-akad-4.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-dokumentasi-akad-5.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-foto-bersama-mitra-1.webp", kategori: "lainnya" },
  { src: "/images/Other/samira-travel-foto-bersama-mitra-2.webp", kategori: "lainnya" },
];

const fotoPrestasi = [
  { src: "/images/penghargaan/apsi-2026-jamaah-terbanyaak.webp", kategori: "prestasi" },
  { src: "/images/penghargaan/apsi-2026-pendidikan-cbs.webp", kategori: "prestasi" },
  { src: "/images/penghargaan/rekor-muri-jamaah-terbanyak-masa-pandemi.webp", kategori: "prestasi" },
  { src: "/images/penghargaan/rekor-muri-jamaah-terbanyak-satu-tahun.webp", kategori: "prestasi" },
  { src: "/images/penghargaan/rekor-muri-lafal-talbiyah-terbanyak.webp", kategori: "prestasi" },
  { src: "/images/penghargaan/saudia-best-umroh-travel-partner-2025.webp", kategori: "prestasi" },
  { src: "/images/penghargaan/World Record.webp", kategori: "prestasi" },
];

const semuaFoto = [...fotoPerjalanan, ...fotoPrestasi, ...fotoLainnya];

type VideoItem = {
  id: string;
  judul: string;
  kategori: string | string[];
  mulaiDetik?: number;
};

const videoPenghargaan: VideoItem[] = [
  { id: "R2VNYpLhiZE", judul: "Guinness World Records Samira Travel", kategori: "penghargaan" },
  { id: "nWEBZHw7okg", judul: "Rekor MURI Jamaah Terbanyak Samira Travel", kategori: "penghargaan" },
  { id: "9ONwM35Re7Q", judul: "Rekor MURI Pembacaan Lafal Talbiyah Masal", kategori: "penghargaan" },
  { id: "auKT28DDX2Y", judul: "Penghargaan APSI 2026", kategori: "penghargaan" },
];

const videoPerjalanan: VideoItem[] = [
  { id: "2x5e3He4N_M", judul: "Perjalanan Samira Travel 1", kategori: "perjalanan" },
  { id: "MU8th-jkl7E", judul: "Perjalanan Samira Travel 2", kategori: "perjalanan" },
  { id: "rpnHq4iVBsI", judul: "Perjalanan Samira Travel 3", kategori: "perjalanan" },
  { id: "EFWaJPGV6QI", judul: "Perjalanan Samira Travel 4", kategori: "perjalanan" },
  { id: "BqNlXF_dOhE", judul: "Perjalanan Samira Travel 5", kategori: "perjalanan" },
  { id: "3Zw6LsiJUI0", judul: "Perjalanan Samira Travel 6", kategori: "perjalanan" },
  { id: "goVc-UsH9V4", judul: "Perjalanan Samira Travel 7", kategori: "perjalanan" },
  { id: "N6LW8XR5TWk", judul: "Perjalanan Samira Travel 8", kategori: "perjalanan" },
  { id: "C-cTXHf85cs", judul: "Perjalanan Samira Travel 9", kategori: "perjalanan" },
];

const videoTestimoni: VideoItem[] = [
  { id: "AUGsCL3xBCA", judul: "Umrah Dua Kali & Empat Malam di Madinah yang Berkesan", kategori: "testimoni" },
  { id: "IiinsNvVXDo", judul: "Pasien Cuci Darah Tetap Nyaman Beribadah", kategori: "testimoni" },
  { id: "Qy62gmBwNVg", judul: "Pengalaman Manasik Akbar di Jakarta Islamic Center", kategori: "testimoni" },
  { id: "WqOr8y32mA8", judul: "Pengalaman Jamaah Bekasi ke Tanah Suci", kategori: "testimoni", mulaiDetik: 50 },
  { id: "gEnofw5NNbM", judul: "Kisah Puas Jemaah di Reuni Akbar", kategori: "testimoni" },
  { id: "dzb49Owtnlk", judul: "Pengalaman Ibadah Nyaman Bersama Rombongan", kategori: ["testimoni", "perjalanan"], mulaiDetik: 117 },
];

const semuaVideo = [...videoPenghargaan, ...videoPerjalanan, ...videoTestimoni];

const pilihanFilterFoto = [
  { nilai: "semua", label: "Semua" },
  { nilai: "perjalanan", label: "Perjalanan" },
  { nilai: "prestasi", label: "Prestasi" },
  { nilai: "lainnya", label: "Lainnya" },
];

const pilihanFilterVideo = [
  { nilai: "semua", label: "Semua" },
  { nilai: "perjalanan", label: "Perjalanan" },
  { nilai: "testimoni", label: "Testimoni" },
  { nilai: "penghargaan", label: "Penghargaan" },
];

const filterFoto = ref("semua");
const filterVideo = ref("semua");

const fotoTerfilter = computed(() =>
  filterFoto.value === "semua"
    ? semuaFoto
    : semuaFoto.filter((f) => f.kategori === filterFoto.value),
);

const videoTerfilter = computed(() => {
  if (filterVideo.value === "semua") return semuaVideo;
  return semuaVideo.filter((v) => {
    const kategoris = Array.isArray(v.kategori) ? v.kategori : [v.kategori];
    return kategoris.includes(filterVideo.value);
  });
});
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="relative overflow-hidden py-24 text-white lg:py-28">
      <img
        src="/images/header-image/galeri-video-samira-travel-banner.webp"
        alt="Banner Galeri Video Perjalanan Ibadah Samira Travel Internasional"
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
          <span class="font-bold text-white" aria-current="page">Galeri &amp; Video</span>
        </nav>
        <h1 class="text-4xl font-extrabold sm:text-5xl">Galeri &amp; Video</h1>
        <p class="mx-auto mt-4 max-w-2xl text-white/85">
          Dokumentasi perjalanan ibadah jamaah Samira Travel.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-400 to-transparent"></div>
      </div>
    </section>

    <!-- Area Foto -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 class="text-2xl font-extrabold text-slate-900">📷 Galeri Foto</h2>
          <p class="mt-2 text-slate-600">Momen-momen ibadah, kebersamaan, serta pencapaian Samira Travel.</p>
        </div>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter kategori foto">
          <button
            v-for="p in pilihanFilterFoto"
            :key="p.nilai"
            type="button"
            class="rounded-full px-4 py-2 text-sm font-semibold transition"
            :class="filterFoto === p.nilai
              ? 'bg-primary-950 text-white shadow'
              : 'bg-primary-100/70 text-primary-800 hover:bg-primary-100'"
            :aria-pressed="filterFoto === p.nilai"
            @click="filterFoto = p.nilai"
          >
            {{ p.label }}
          </button>
        </div>
      </div>

      <div class="mt-8">
        <GalleryGrid :foto="fotoTerfilter" />
      </div>
    </section>

    <!-- Area Video -->
    <section class="bg-primary-100/60 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-900">🎬 Galeri Video</h2>
            <p class="mt-2 text-slate-600">Saksikan perjalanan, testimoni, dan pencapaian Samira Travel.</p>
          </div>
          <div class="flex flex-wrap gap-2" role="group" aria-label="Filter kategori video">
            <button
              v-for="p in pilihanFilterVideo"
              :key="p.nilai"
              type="button"
              class="rounded-full px-4 py-2 text-sm font-semibold transition"
              :class="filterVideo === p.nilai
                ? 'bg-primary-950 text-white shadow'
                : 'bg-white/70 text-primary-800 hover:bg-white'"
              :aria-pressed="filterVideo === p.nilai"
              @click="filterVideo = p.nilai"
            >
              {{ p.label }}
            </button>
          </div>
        </div>

        <div class="mt-8 grid gap-8 lg:grid-cols-2">
          <VideoEmbed
            v-for="v in videoTerfilter"
            :key="v.id"
            :video-id="v.id"
            :judul="v.judul"
            :kategori="v.kategori"
            :mulai-detik="v.mulaiDetik ?? 0"
          />
        </div>
      </div>
    </section>
  </div>
</template>
