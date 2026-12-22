<script setup lang="ts">
useHead({
  title: "Galeri & Video — Samira Travel",
  meta: [
    {
      name: "description",
      content: "Dokumentasi galeri foto dan video perjalanan ibadah Umrah jamaah Samira Travel.",
    },
    { property: "og:title", content: "Galeri & Video — Samira Travel" },
  ],
});

const fotoPerjalanan = [
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
];

const fotoPrestasi = [
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
];

const videoPenghargaan = [
  { id: "R2VNYpLhiZE", judul: "Guinness World Records Samira Travel" },
  { id: "nWEBZHw7okg", judul: "Rekor MURI Jamaah Terbanyak Samira Travel" },
  { id: "9ONwM35Re7Q", judul: "Rekor MURI Pembacaan Lafal Talbiyah Masal" },
  { id: "auKT28DDX2Y", judul: "Penghargaan APSI 2026" },
];

const videoPerjalanan = [
  { id: "dQw4w9WgXcQ", judul: "Perjalanan Umrah Jamaah Samira Travel" },
  { id: "tgbNymZ7vqY", judul: "Momen Ibadah di Tanah Suci" },
  { id: "CKX8y9ZkYQM", judul: "Dokumentasi Kebersamaan Jamaah" },
];

const videoTestimoni = [
  { id: "8j8xMq1B8W", judul: "Testimoni Jamaah — Pelayanan Terbaik" },
  { id: "Qk5DktFFIOE", judul: "Testimoni Jamaah — Kesan Beribadah" },
  { id: "M7lc1UVf-VE", judul: "Testimoni Jamaah — Keluarga Berangkat Bersama" },
];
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
          <span class="font-bold text-secondary-700" aria-current="page">Galeri &amp; Video</span>
        </nav>
        <h1 class="text-4xl font-extrabold sm:text-5xl">Galeri &amp; Video</h1>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">
          Dokumentasi perjalanan ibadah jamaah Samira Travel.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-500 to-transparent"></div>
      </div>
    </section>

    <!-- Foto Perjalanan -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 class="text-2xl font-extrabold text-slate-900">📷 Foto Perjalanan Umrah</h2>
      <p class="mt-2 text-slate-600">Momen-momen ibadah dan kebersamaan jamaah selama di Tanah Suci.</p>
      <div class="mt-8">
        <GalleryGrid :foto="fotoPerjalanan" />
      </div>
    </section>

    <!-- Foto Prestasi -->
    <section class="bg-primary-100/60 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-extrabold text-slate-900">🏅 Foto Prestasi &amp; Penghargaan</h2>
        <p class="mt-2 text-slate-600">Dokumentasi rekor dan penghargaan yang diraih Samira Travel.</p>
        <div class="mt-8">
          <GalleryGrid :foto="fotoPrestasi" />
        </div>
      </div>
    </section>

    <!-- Video Perjalanan -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 class="text-2xl font-extrabold text-slate-900">🎬 Video Perjalanan</h2>
      <p class="mt-2 text-slate-600">Dokumentasi perjalanan ibadah dan kebersamaan jamaah selama di Tanah Suci.</p>
      <div class="mt-8 grid gap-8 lg:grid-cols-2">
        <VideoEmbed v-for="v in videoPerjalanan" :key="v.id" :video-id="v.id" :judul="v.judul" />
      </div>
    </section>

    <!-- Video Testimoni -->
    <section class="bg-primary-100/60 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-extrabold text-slate-900">💬 Video Testimoni Jamaah</h2>
        <p class="mt-2 text-slate-600">Kesan dan cerita dari jamaah yang telah berangkat bersama Samira Travel.</p>
        <div class="mt-8 grid gap-8 lg:grid-cols-2">
          <VideoEmbed v-for="v in videoTestimoni" :key="v.id" :video-id="v.id" :judul="v.judul" />
        </div>
      </div>
    </section>

    <!-- Video Penghargaan -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 class="text-2xl font-extrabold text-slate-900">🏆 Video Penghargaan</h2>
      <p class="mt-2 text-slate-600">Saksikan momen-momen pencapaian dan penghargaan Samira Travel.</p>
      <div class="mt-8 grid gap-8 lg:grid-cols-2">
        <VideoEmbed v-for="v in videoPenghargaan" :key="v.id" :video-id="v.id" :judul="v.judul" />
      </div>
    </section>
  </div>
</template>
