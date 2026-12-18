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

const foto = [
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
];

const video = [
  { id: "R2VNYpLhiZE", judul: "Guinnes world records Samira Travel" },
  { id: "R2VNYpLhiZE", judul: "Suasana Masjidil Haram" },
  { id: "R2VNYpLhiZE", judul: "Suasana Masjidil Haram" },
  { id: "R2VNYpLhiZE", judul: "Suasana Masjidil Haram" },
  { id: "R2VNYpLhiZE", judul: "Suasana Masjidil Haram" },
];
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="bg-primary-100 py-16 text-primary-950">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h1 class="text-4xl font-extrabold sm:text-5xl">Galeri &amp; Video</h1>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">
          Dokumentasi perjalanan ibadah jamaah Samira Travel.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-500 to-transparent"></div>
      </div>
    </section>

    <!-- Foto -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 class="text-2xl font-extrabold text-slate-900">📷 Galeri Foto</h2>
      <div class="mt-8">
        <GalleryGrid :foto="foto" />
      </div>
    </section>

    <!-- Video -->
    <section class="bg-primary-100/60 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-extrabold text-slate-900">🎬 Video</h2>
        <div class="mt-8 grid gap-8 lg:grid-cols-2">
          <VideoEmbed v-for="v in video" :key="v.id" :video-id="v.id" :judul="v.judul" />
        </div>
      </div>
    </section>
  </div>
</template>
