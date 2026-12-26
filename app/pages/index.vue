<script setup lang="ts">
import site from "../data/site.json";
import packagesData from "../data/packages.json";

const paketUmrah = packagesData.filter((p) => p.kategori === "umrah");

const paketUmrahPreview = computed(() => {
  const termurah = [...paketUmrah].sort((a, b) => a.hargaMulai - b.hargaMulai).slice(0, 2);
  const plusWisata = paketUmrah
    .filter((p) => p.jenis === "plus-wisata")
    .sort((a, b) => a.hargaMulai - b.hargaMulai)
    .slice(0, 2);
  return [...termurah, ...plusWisata];
});

const badgeMuri = [
  {
    src: "/images/Other/rekor-muri-jamaah-terbanyak-masa-pandemi.webp",
    alt: "Rekor MURI Jamaah Terbanyak Masa Pandemi",
  },
  {
    src: "/images/Other/rekor-muri-jamaah-terbanyak-lafal-talbiyah-terbanyak.webp",
    alt: "Rekor MURI Lafal Talbiyah Terbanyak",
  },
  {
    src: "/images/Other/rekor-muri-jamaah-terbanyak-sepanjang-tahun-2024.webp",
    alt: "Rekor MURI Jamaah Terbanyak Satu Tahun",
  },
];

const { openZoom } = useImageZoom();

const galeriPreview = [
  "/images/perjalanan/samira-travel-perjalanan-4.webp",
  "/images/perjalanan/samira-travel-perjalanan-5.webp",
  "/images/perjalanan/samira-travel-perjalanan-dokumentasi-1.webp",
  "/images/perjalanan/samira-travel-perjalanan-dokumentasi-2.webp",
  "/images/perjalanan/samira-travel-umrah-perjalanan-dokumentasi-3.webp",
  "/images/Other/samira-travel-dokumentasi-akad-2.webp",
].slice(0, 6);

const videoTestimoni = [
  { id: "AUGsCL3xBCA", judul: "Umrah Dua Kali & Empat Malam di Madinah yang Berkesan" },
  { id: "IiinsNvVXDo", judul: "Pasien Cuci Darah Tetap Nyaman Beribadah" },
  { id: "Qy62gmBwNVg", judul: "Pengalaman Manasik Akbar di Jakarta Islamic Center" },
  { id: "WqOr8y32mA8", judul: "Pengalaman Jamaah Bekasi ke Tanah Suci", mulaiDetik: 50 },
  { id: "gEnofw5NNbM", judul: "Kisah Puas Jemaah di Reuni Akbar" },
  { id: "dzb49Owtnlk", judul: "Pengalaman Ibadah Nyaman Bersama Rombongan", mulaiDetik: 117 },
];

// Slide background hero (contoh dari public/images)
const heroSlides = [
  "/images/header-image/samira-travel-umrah-banner.png",
  "/images/perjalanan/samira-travel-umrah-perjalanan-dokumentasi-1.webp",
  "/images/perjalanan/samira-travel-plus-wisata.webp",
  "/images/perjalanan/samira-travel-perjalanan-5.webp",
];

// Alt text deskriptif per slide (untuk SEO gambar)
const heroAlt = [
  "Banner Umrah Samira Travel Internasional",
  "Dokumentasi jamaah umrah Samira Travel di Tanah Suci",
  "Perjalanan ibadah Umrah Plus Wisata Samira Travel",
  "Suasana perjalanan ibadah umrah jamaah Samira Travel",
];

const heroIndex = ref(0);
let heroTimer: ReturnType<typeof setInterval> | null = null;

function startHeroSlider() {
  stopHeroSlider();
  heroTimer = setInterval(() => {
    heroIndex.value = (heroIndex.value + 1) % heroSlides.length;
  }, 4000);
}

function stopHeroSlider() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function setHeroIndex(i: number) {
  heroIndex.value = i;
  startHeroSlider();
}

onMounted(() => {
  startHeroSlider();
});

onBeforeUnmount(() => {
  stopHeroSlider();
});

useHead(
  useSeo({
    title: "Samira Travel Internasional — Agen Travel Umrah & Haji Terpercaya",
    description:
      "Samira Travel Internasional adalah agen travel Umrah dan Haji terpercaya dengan paket lengkap, bimbingan ibadah, hotel dekat Masjidil Haram & Masjid Nabawi, serta izin resmi Kemenag. Promo Umrah murah dengan DP ringan.",
    keywords:
      "umrah, haji, samira travel, samira travel internasional, promo umrah, paket umrah, travel umrah jakarta, travel haji, umrah murah, haji khusus, haji furoda",
    path: "/",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Samira Travel Internasional — Agen Travel Umrah & Haji Terpercaya",
        description:
          "Agen travel Umrah dan Haji terpercaya dengan paket lengkap, bimbingan ibadah, dan izin resmi Kemenag.",
        url: "https://samiratravelinternasional.my.id/",
        inLanguage: "id-ID",
        isPartOf: {
          "@type": "WebSite",
          name: "Samira Travel Internasional",
          url: "https://samiratravelinternasional.my.id/",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: "https://samiratravelinternasional.my.id/" },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Apa saja syarat untuk mendaftar Umrah melalui Samira Travel?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Anda memerlukan paspor dengan masa berlaku minimal 8 bulan, pas foto sesuai ketentuan Kemenag, serta dokumen pendukung lainnya. Tim Samira Travel akan membantu mengurus visa dan dokumen.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah harga paket sudah termasuk semua biaya?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, harga paket sudah termasuk visa, tiket pesawat pulang-pergi, hotel dekat Masjid, transportasi, konsumsi, serta bimbingan ibadah.",
            },
          },
          {
            "@type": "Question",
            name: "Bagaimana cara pembayaran dan apakah ada cicilan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pembayaran dilakukan secara tunai atau transfer bank, dan tersedia skema cicilan (umrah dulu, bayar belakangan) sesuai kebijakan paket yang dipilih.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah Samira Travel berizin resmi?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, Samira Travel terdaftar dan memiliki izin resmi dari Kementerian Agama RI (Kemenag) sebagai Penyelenggara Perjalanan Ibadah Umrah (PPIU).",
            },
          },
        ],
      },
    ],
  }),
);
</script>

<template>
  <div>
    <!-- ===== HERO ===== -->
    <section class="relative overflow-hidden bg-primary-950 text-primary-950">
      <!-- Background slider otomatis -->
      <div class="absolute inset-0">
        <div
          v-for="(slide, i) in heroSlides"
          :key="slide"
          class="absolute inset-0 transition-opacity duration-1000"
          :class="i === heroIndex ? 'opacity-100' : 'opacity-0'"
        >
          <img :src="slide" :alt="heroAlt[i]" class="h-full w-full object-cover" loading="eager" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-b from-primary-950/75 via-primary-950/55 to-primary-950/80"></div>
      </div>

      <div class="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:py-32">
        <!-- Badge rekor MURI -->
        <div class="mb-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <figure
            v-for="b in badgeMuri"
            :key="b.src"
            class="flex h-12 w-auto items-center justify-center rounded-2xl bg-white p-1 shadow-lg shadow-black/30 ring-1 ring-white/40 ring-inset transition-transform duration-300 hover:-translate-y-0.5 sm:h-16 lg:h-20 sm:p-1.5 lg:p-2"
          >
            <img
              :src="b.src"
              :alt="b.alt"
              class="h-full w-auto object-contain"
              loading="lazy"
            />
          </figure>
        </div>

        <h1 class="mx-auto mt-6 max-w-3xl text-3xl font-extrabold leading-snug tracking-tight text-white sm:text-5xl lg:text-6xl">
          Wujudkan Panggilan
          <span class="italic text-secondary-300">Umrah</span> &amp; <span class="italic text-secondary-300">Haji</span>
          Anda Bersama Kami
        </h1>

        <p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          Sahabat perjalanan ibadah Anda menuju Baitullah — aman, nyaman, dan penuh keberkahan.
        </p>

        <div class="mt-9 flex flex-wrap items-center justify-center gap-4">
          <NuxtLink
            to="/paket-umrah"
            class="rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-9 py-3.5 text-sm font-bold text-white shadow-lg shadow-secondary-900/30 ring-1 ring-inset ring-white/20 transition hover:from-secondary-600 hover:to-secondary-800"
          >
            Lihat Paket Umrah
          </NuxtLink>
        </div>

        <!-- Indikator slide -->
        <div class="mt-10 flex items-center justify-center gap-2">
          <button
            v-for="(slide, i) in heroSlides"
            :key="i"
            type="button"
            :aria-label="`Ke slide ${i + 1}`"
            class="rounded-full transition-all"
            :class="i === heroIndex ? 'h-2 w-6 bg-white' : 'h-2 w-2 bg-white/35 hover:bg-white/60'"
            @click="setHeroIndex(i)"
          ></button>
        </div>

        <!-- Stats -->
        <div class="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/20 pt-8 text-center sm:mt-12 sm:gap-6">
          <div>
            <p class="text-2xl font-extrabold text-white sm:text-3xl">10+</p>
            <p class="mt-1 text-[11px] text-white/70 sm:text-xs">Tahun Pengalaman</p>
          </div>
          <div>
            <p class="text-2xl font-extrabold text-white sm:text-3xl">5.000+</p>
            <p class="mt-1 text-[11px] text-white/70 sm:text-xs">Jamaah Berangkat</p>
          </div>
          <div>
            <p class="text-2xl font-extrabold text-white sm:text-3xl">100%</p>
            <p class="mt-1 text-[11px] text-white/70 sm:text-xs">Izin Resmi Kemenag</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== TENTANG KAMI ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <div class="relative">
          <img
            src="/images/perjalanan/samira-travel-plus-wisata.webp"
            alt="Perjalanan Ibadah Umrah Samira Travel Internasional"
            class="aspect-[4/3] w-full cursor-zoom-in rounded-3xl object-cover shadow-xl"
            @click="openZoom('/images/perjalanan/samira-travel-plus-wisata.webp', 'Perjalanan Ibadah Samira Travel')"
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

    <!-- ===== UMRAH ===== -->
    <section class="bg-primary-100/60 py-16 lg:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Layanan Spesial Umrah</span>
            <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Umrah Dulu, Bayar Belakangan
            </h2>
            <p class="mt-5 leading-relaxed text-slate-600">
              Samira Travel memudahkan Anda yang ingin berangkat umrah melalui promo Layanan Spesial
              Umrah ini — lengkap dengan pengurusan visa, akomodasi, dan bimbingan ibadah, sehingga
              Anda bisa fokus beribadah dengan tenang.
            </p>
            <ul class="mt-6 space-y-3 text-sm text-slate-700">
              <li class="flex items-center gap-3">
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800">
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Visa &amp; dokumen diuruskan secara resmi
              </li>
              <li class="flex items-center gap-3">
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800">
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Hotel dekat Masjidil Haram &amp; Masjid Nabawi
              </li>
              <li class="flex items-center gap-3">
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800">
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Bimbingan Muthawif &amp; pembinaan ibadah
              </li>
            </ul>
            <a
              :href="`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Assalamualaikum, saya ingin konsultasi umrah')}`"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-8 inline-flex items-center rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-secondary-900/30 transition hover:from-secondary-600 hover:to-secondary-800"
            >
              Konsultasi Sekarang!
            </a>
          </div>
          <div class="relative order-first lg:order-none">
            <img
              src="/images/promo/samira-umrah-travel-umrah-promo-besar.webp"
              alt="Promo Umrah DP murah Samira Travel Internasional"
              class="aspect-[4/3] w-full cursor-zoom-in rounded-3xl object-cover shadow-xl"
              @click="openZoom('/images/promo/samira-umrah-travel-umrah-promo-besar.webp', 'Promo Layanan Spesial Umrah')"
            />
            <div class="absolute -bottom-6 -left-4 rounded-2xl bg-gradient-to-br from-secondary-500 to-secondary-700 px-6 py-4 text-white shadow-lg sm:-left-6">
              <p class="text-2xl font-extrabold">DP 1.5JT</p>
              <p class="text-sm font-medium">Bayar Belakangan</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== PENGHARGAAN & REKOR ===== -->
    <PrestasiAwards />

    <!-- ===== MENGAPA PILIH SAMIRA TRAVEL ===== -->
    <MengapaPilihSamiraTravel />

    <!-- ===== BEBERAPA PAKET UMRAH ===== -->
    <section class="bg-primary-100/60 py-16 lg:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end sm:gap-8">
          <div class="w-full">
            <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Paket Umrah</span>
            <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Beberapa Paket Umrah
            </h2>
            <p class="mt-3 max-w-xl pr-0 text-slate-600 sm:pr-8">
              Pilih paket yang sesuai kebutuhan Anda, semuanya sudah termasuk visa, tiket, hotel, dan bimbingan ibadah.
            </p>
          </div>
          <NuxtLink
            to="/paket-umrah"
            class="shrink-0 self-start rounded-full border border-secondary-600 px-6 py-3 text-sm font-bold text-secondary-700 transition hover:bg-gradient-to-br hover:from-secondary-500 hover:to-secondary-700 hover:text-white sm:self-auto"
          >
            Lihat Semua Paket
          </NuxtLink>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
          <CostCard v-for="p in paketUmrahPreview" :key="p.id" :jadwal="p" kompak :tampilkan-badge="false" />
        </div>
      </div>
    </section>

    <!-- ===== TESTIMONI VIDEO JAMAAH ===== -->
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
          <VideoEmbed v-for="v in videoTestimoni" :key="v.id" :video-id="v.id" :judul="v.judul" :mulai-detik="v.mulaiDetik ?? 0" />
        </div>
      </div>
    </section>

    <!-- ===== GALERI ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end sm:gap-8">
        <div class="w-full">
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Galeri</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Jejak Langkah Jamaah Kami
          </h2>
        </div>
        <NuxtLink to="/galeri" class="shrink-0 self-start rounded-full border border-secondary-600 px-6 py-3 text-sm font-bold text-secondary-700 transition hover:bg-gradient-to-br hover:from-secondary-500 hover:to-secondary-700 hover:text-white sm:self-auto">
          Lihat Semua
        </NuxtLink>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <div
          v-for="(f, i) in galeriPreview"
          :key="f"
          class="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-100 sm:rounded-3xl"
          @click="openZoom(f, `Galeri Samira Travel ${i + 1}`)"
        >
          <img
            :src="f"
            :alt="`Dokumentasi Perjalanan Umrah Samira Travel ${i + 1}`"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
        </div>
      </div>
    </section>

    <!-- ===== LIMA PASTI UMRAH ===== -->
    <LimaPastiUmrah />

    <!-- ===== FAQ ===== -->
    <FaqSection />

    <!-- ===== CTA KONSULTASI ===== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="overflow-hidden rounded-3xl bg-gradient-to-br from-primary-100 to-primary-200 p-8 text-primary-950 shadow-xl ring-1 ring-primary-200 sm:p-12">
        <div class="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span class="inline-block rounded-full border border-secondary-500/30 bg-secondary-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-700">Konsultasi Gratis</span>
            <h2 class="mt-4 text-3xl font-extrabold sm:text-4xl">
              Siap Berangkat Umrah atau Haji?
            </h2>
            <p class="mt-3 text-slate-600">
              Konsultasi gratis dengan tim kami. Kami siap membantu merencanakan perjalanan ibadah Anda.
            </p>
          </div>
          <div class="flex flex-wrap gap-4 lg:justify-end">
            <a
              :href="`https://wa.me/${site.whatsapp}?text=Assalamualaikum,%20saya%20ingin%20konsultasi%20umrah%20atau%20haji`"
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
