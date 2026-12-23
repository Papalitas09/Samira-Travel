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
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
  { src: "/images/placeholder-umrah.svg", kategori: "perjalanan" },
];

const fotoPrestasi = [
  { src: "/images/placeholder-umrah.svg", kategori: "prestasi" },
  { src: "/images/placeholder-umrah.svg", kategori: "prestasi" },
  { src: "/images/placeholder-umrah.svg", kategori: "prestasi" },
  { src: "/images/placeholder-umrah.svg", kategori: "prestasi" },
];

const semuaFoto = [...fotoPerjalanan, ...fotoPrestasi];

const videoPenghargaan = [
  { id: "R2VNYpLhiZE", judul: "Guinness World Records Samira Travel", kategori: "penghargaan" },
  { id: "nWEBZHw7okg", judul: "Rekor MURI Jamaah Terbanyak Samira Travel", kategori: "penghargaan" },
  { id: "9ONwM35Re7Q", judul: "Rekor MURI Pembacaan Lafal Talbiyah Masal", kategori: "penghargaan" },
  { id: "auKT28DDX2Y", judul: "Penghargaan APSI 2026", kategori: "penghargaan" },
];

const videoPerjalanan = [
  { id: "dQw4w9WgXcQ", judul: "Perjalanan Umrah Jamaah Samira Travel", kategori: "perjalanan" },
  { id: "tgbNymZ7vqY", judul: "Momen Ibadah di Tanah Suci", kategori: "perjalanan" },
  { id: "CKX8y9ZkYQM", judul: "Dokumentasi Kebersamaan Jamaah", kategori: "perjalanan" },
];

const videoTestimoni = [
  { id: "8j8xMq1B8W", judul: "Testimoni Jamaah — Pelayanan Terbaik", kategori: "testimoni" },
  { id: "Qk5DktFFIOE", judul: "Testimoni Jamaah — Kesan Beribadah", kategori: "testimoni" },
  { id: "M7lc1UVf-VE", judul: "Testimoni Jamaah — Keluarga Berangkat Bersama", kategori: "testimoni" },
];

const semuaVideo = [...videoPenghargaan, ...videoPerjalanan, ...videoTestimoni];

const pilihanFilterFoto = [
  { nilai: "semua", label: "Semua" },
  { nilai: "perjalanan", label: "Perjalanan" },
  { nilai: "prestasi", label: "Prestasi" },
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

const videoTerfilter = computed(() =>
  filterVideo.value === "semua"
    ? semuaVideo
    : semuaVideo.filter((v) => v.kategori === filterVideo.value),
);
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
          />
        </div>
      </div>
    </section>
  </div>
</template>
