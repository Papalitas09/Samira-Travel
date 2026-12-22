<script setup lang="ts">
import site from "../data/site.json";
import packagesData from "../data/packages.json";
import schedulesData from "../data/schedules.json";

const paketUnggulan = packagesData.slice(0, 4);

const jadwalPreview = schedulesData.slice(0, 4);

const { openZoom } = useImageZoom();

const galeriPreview = [
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
  "/images/placeholder-umrah.svg",
].slice(0, 6);

const videoTestimoni = [
  { id: "8j8xMq1B8W", judul: "Testimoni Jamaah — Pelayanan Terbaik" },
  { id: "Qk5DktFFIOE", judul: "Testimoni Jamaah — Kesan Beribadah" },
  { id: "M7lc1UVf-VE", judul: "Testimoni Jamaah — Keluarga Berangkat Bersama" },
  { id: "dQw4w9WgXcQ", judul: "Testimoni Jamaah — Perjalanan Pertama" },
  { id: "tgbNymZ7vqY", judul: "Testimoni Jamaah — Momen Berharga" },
  { id: "CKX8y9ZkYQM", judul: "Testimoni Jamaah — Kebersamaan Keluarga" },
];

useHead({
  title: "Beranda — Samira Travel",
  meta: [
    {
      name: "description",
      content: "Samira Travel agen travel Umrah dan Haji terpercaya. Paket lengkap, bimbingan ibadah, hotel dekat Masjid, dan izin resmi Kemenag.",
    },
    { property: "og:title", content: "Beranda — Samira Travel" },
  ],
});
</script>

<template>
  <div>
    <!-- ===== HERO (light blue) ===== -->
    <section class="relative overflow-hidden bg-primary-100 text-primary-950">
      <div class="absolute inset-0">
        <img
          src="/images/placeholder-umrah.svg"
          alt="Suasana Masjidil Haram"
          class="h-full w-full object-cover opacity-20"
          loading="eager"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-primary-100 via-primary-100/85 to-primary-200/40"></div>
      </div>

      <div class="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div class="max-w-2xl">
          <span class="inline-flex items-center gap-2 rounded-full border border-secondary-500/30 bg-secondary-500/10 px-4 py-1.5 text-sm font-medium text-secondary-700">
            ✨ {{ site.tagline }}
          </span>
          <h1 class="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Wujudkan Panggilan
            <span class="text-secondary-600">Umrah</span>
            Anda Bersama Kami
          </h1>
          <p class="mt-6 text-lg leading-relaxed text-slate-600">
            Samira Travel mendampingi Anda menuju Baitullah dengan nyaman, aman, dan penuh keberkahan.
            Paket lengkap, bimbingan ibadah, serta hotel dekat Masjid.
          </p>
          <div class="mt-8 flex flex-wrap gap-4">
            <NuxtLink
              to="/paket-umrah"
              class="rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:from-secondary-600 hover:to-secondary-800"
            >
              Lihat Paket Umrah
            </NuxtLink>
            <NuxtLink
              to="/kontak"
              class="rounded-full border border-primary-400 bg-white/60 px-7 py-3.5 text-sm font-bold text-primary-800 backdrop-blur transition hover:bg-white"
            >
              Hubungi Kami
            </NuxtLink>
          </div>

          <!-- Stats -->
          <div class="mt-12 grid grid-cols-3 gap-6 border-t border-primary-200 pt-8 text-center sm:max-w-md">
            <div>
              <p class="text-3xl font-extrabold text-secondary-600">10+</p>
              <p class="mt-1 text-xs text-slate-600">Tahun Pengalaman</p>
            </div>
            <div>
              <p class="text-3xl font-extrabold text-secondary-600">5.000+</p>
              <p class="mt-1 text-xs text-slate-600">Jamaah Berangkat</p>
            </div>
            <div>
              <p class="text-3xl font-extrabold text-secondary-600">100%</p>
              <p class="mt-1 text-xs text-slate-600">Izin Resmi Kemenag</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== TENTANG SINGKAT ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <div class="relative">
          <img
            src="/images/placeholder-umrah.svg"
            alt="Samira Travel"
            class="aspect-[4/3] w-full cursor-zoom-in rounded-3xl object-cover shadow-xl"
            @click="openZoom('/images/placeholder-umrah.svg', 'Samira Travel')"
          />
          <div class="absolute -bottom-6 -right-4 rounded-2xl bg-gradient-to-br from-secondary-500 to-secondary-700 px-6 py-4 text-white shadow-lg sm:-right-6">
            <p class="text-3xl font-extrabold">5.000+</p>
            <p class="text-sm font-medium">Jamaah Bahagia</p>
          </div>
        </div>
        <div>
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Tentang Kami</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Perjalanan Ibadah yang Aman &amp; Bermakna
          </h2>
          <p class="mt-5 leading-relaxed text-slate-600">
            {{ site.description }}
          </p>
          <ul class="mt-6 space-y-3 text-sm text-slate-700">
            <li class="flex items-center gap-3">
              <span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              Terdaftar &amp; berizin resmi Kemenag
            </li>
            <li class="flex items-center gap-3">
              <span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              Bimbingan Muthawif berpengalaman
            </li>
            <li class="flex items-center gap-3">
              <span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              Hotel dekat Masjid Nabawi &amp; Masjidil Haram
            </li>
          </ul>
          <NuxtLink
            to="/tentang"
            class="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-6 py-3 text-sm font-bold text-white transition hover:from-secondary-600 hover:to-secondary-800"
          >
            Baca Selengkapnya
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ===== PENGHARGAAN & REKOR ===== -->
    <PrestasiAwards />

    <!-- ===== LEGALITAS & IZIN RESMI ===== -->
    <LegalitasPPIU />

    <!-- ===== PAKET UNGGULAN ===== -->
    <section class="bg-primary-100/60 py-16 lg:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Paket Kami</span>
            <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Paket Umrah Pilihan
            </h2>
            <p class="mt-3 max-w-xl text-slate-600">
              Pilih paket yang sesuai kebutuhan Anda, semuanya sudah termasuk visa, tiket, hotel, dan bimbingan ibadah.
            </p>
          </div>
          <NuxtLink
            to="/paket-umrah"
            class="shrink-0 rounded-full border border-secondary-600 px-6 py-3 text-sm font-bold text-secondary-700 transition hover:bg-gradient-to-br hover:from-secondary-500 hover:to-secondary-700 hover:text-white"
          >
            Lihat Semua Paket
          </NuxtLink>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-8">
          <PackageCard v-for="p in paketUnggulan" :key="p.id" :paket="p" />
        </div>
      </div>
    </section>

    <!-- ===== JADWAL & BIAYA KEBERANGKATAN ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Jadwal &amp; Biaya</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Jadwal Keberangkatan
          </h2>
          <p class="mt-3 max-w-xl text-slate-600">
            Harga mulai setiap jadwal dapat berubah mengikuti situasi &amp; kondisi, terutama kurs rupiah.
          </p>
        </div>
        <NuxtLink
          to="/paket-umrah"
          class="shrink-0 rounded-full border border-secondary-600 px-6 py-3 text-sm font-bold text-secondary-700 transition hover:bg-gradient-to-br hover:from-secondary-500 hover:to-secondary-700 hover:text-white"
        >
          Lihat Semua Jadwal
        </NuxtLink>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
        <CostCard v-for="jadwal in jadwalPreview" :key="jadwal.id" :jadwal="jadwal" />
      </div>
    </section>

    <!-- ===== VIDEO TESTIMONI ===== -->
    <section class="bg-gradient-to-br from-white to-primary-100 py-16 lg:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Video Testimoni</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Testimoni Jamaah
          </h2>
          <p class="mx-auto mt-3 max-w-2xl text-slate-600">
            Kesan dan cerita dari jamaah yang telah berangkat bersama Samira Travel.
          </p>
        </div>
        <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          <VideoEmbed v-for="v in videoTestimoni" :key="v.id" :video-id="v.id" :judul="v.judul" />
        </div>
      </div>
    </section>

    <!-- ===== GALERI SINGKAT ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Galeri</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Jejak Langkah Jamaah Kami
          </h2>
        </div>
        <NuxtLink to="/galeri" class="shrink-0 rounded-full border border-secondary-600 px-6 py-3 text-sm font-bold text-secondary-700 transition hover:bg-gradient-to-br hover:from-secondary-500 hover:to-secondary-700 hover:text-white">
          Lihat Semua
        </NuxtLink>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(f, i) in galeriPreview"
          :key="f"
          class="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-3xl shadow-sm ring-1 ring-slate-100"
          @click="openZoom(f, `Galeri Samira Travel ${i + 1}`)"
        >
          <img
            :src="f"
            :alt="`Galeri Samira Travel ${i + 1}`"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div class="absolute inset-x-0 bottom-0 p-4">
            <span class="text-sm font-bold text-white">🕋 Umrah</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== GERAKAN 5 PASTI UMRAH ===== -->
    <!-- <LimaPastiUmrah /> -->

    <!-- ===== FAQ ===== -->
    <FaqSection />

    <!-- ===== CTA KONTAK ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="overflow-hidden rounded-3xl bg-gradient-to-br from-primary-100 to-primary-200 p-8 text-primary-950 shadow-xl ring-1 ring-primary-200 sm:p-12">
        <div class="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span class="inline-block rounded-full border border-secondary-500/30 bg-secondary-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-700">Konsultasi Gratis</span>
            <h2 class="mt-4 text-3xl font-extrabold sm:text-4xl">
              Siap Berangkat Umrah?
            </h2>
            <p class="mt-3 text-slate-600">
              Konsultasi gratis dengan tim kami. Kami siap membantu merencanakan perjalanan ibadah Anda.
            </p>
          </div>
          <div class="flex flex-wrap gap-4 lg:justify-end">
            <a
              :href="`https://wa.me/${site.whatsapp}?text=Assalamualaikum,%20saya%20ingin%20konsultasi%20umrah`"
              target="_blank"
              class="rounded-full bg-gradient-to-br from-cta-500 to-cta-700 px-7 py-3.5 text-sm font-bold text-white transition hover:from-cta-600 hover:to-cta-800"
            >
              WhatsApp Kami
            </a>
            <NuxtLink
              to="/kontak"
              class="rounded-full border border-primary-400 bg-white/60 px-7 py-3.5 text-sm font-bold text-primary-800 backdrop-blur transition hover:bg-white"
            >
              Halaman Kontak
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
