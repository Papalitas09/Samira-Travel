<script setup lang="ts">
const { openZoom } = useImageZoom();

const photos = [
  { src: "/images/penghargaan/rekor-muri-jamaah-terbanyak-masa-pandemi.webp", alt: "Rekor MURI Jamaah Terbanyak Masa Pandemi Samira Travel", label: "Rekor MURI Jamaah Terbanyak" },
  { src: "/images/penghargaan/rekor-muri-lafal-talbiyah-terbanyak.webp", alt: "Rekor MURI Pembacaan Lafal Talbiyah Masal Samira Travel", label: "Rekor MURI Pembacaan Lafal Talbiyah Masal" },
  { src: "/images/penghargaan/rekor-muri-jamaah-terbanyak-satu-tahun.webp", alt: "Rekor MURI Jamaah Terbanyak Satu Tahun Samira Travel", label: "Rekor MURI Jamaah Terbanyak Satu Tahun" },
  { src: "/images/penghargaan/saudia-best-umroh-travel-partner-2025.webp", alt: "Penghargaan Saudia Best Umroh Travel Partner 2025 Samira Travel", label: "Saudia Best Umroh Travel Partner 2025" },
  { src: "/images/penghargaan/World Record.webp", alt: "Keberangkatan jemaah Samira Travel Pecahkan Rekor Dunia", label: "World Record Guinness" },
  { src: "/images/penghargaan/apsi-2026-jamaah-terbanyaak.webp", alt: "Penghargaan APSI 2026 Jamaah Umroh Terbanyak Samira Travel", label: "Anugerah Perjalanan Suci Indonesia (APSI)" },
];

const carouselRef = ref<HTMLElement | null>(null);
const activeIndex = ref(0);

function goTo(index: number) {
  const el = carouselRef.value;
  if (!el) return;
  const item = el.children[index] as HTMLElement | undefined;
  if (!item) return;
  el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: "smooth" });
}

function onScroll() {
  const el = carouselRef.value;
  if (!el) return;
  let closest = 0;
  let minDist = Infinity;
  Array.from(el.children).forEach((child, i) => {
    const item = child as HTMLElement;
    const dist = Math.abs(item.offsetLeft - el.scrollLeft);
    if (dist < minDist) {
      minDist = dist;
      closest = i;
    }
  });
  activeIndex.value = closest;
}

const records = [
  {
    title: "Rekor MURI — Keberangkatan umrah terbanyak di masa pandemi (2020–2022)",
    detail: "8.176 jemaah",
    date: "29 Maret 2022",
  },
  {
    title: "Rekor MURI — Pembacaan lafal talbiyah massal terbanyak",
    detail: "5.600 peserta",
    date: "23 Juli 2023",
  },
  {
    title: "Rekor MURI — Penyelenggara umrah dengan jemaah terbanyak dalam satu tahun (2024)",
    detail: "29.171 jemaah",
    date: "19 Juli 2025",
  },
  {
    title: "Guinness World Records — Largest Attendance of an Outdoor Halal Dinner Event (Milad ke-9, Jeddah)",
    detail: "10.440+ peserta",
    date: "7 Juni 2026",
  },
];

const awards = [
  {
    title: "Saudia Best Umroh Travel Partner 2025 — Platinum Award (SAUDIA Airlines)",
    date: "20 Januari 2026",
  },
  {
    title: "Anugerah Perjalanan Suci Indonesia / APSI — Jamaah Umroh Terbanyak & Kinerja Operasional Terbaik",
    date: "September 2026",
  },
  {
    title: "Anugerah Damai Indonesiaku (tvOne & Crown Boarding School) — Kontribusi pendidikan, beasiswa & kewirausahaan",
    date: "9 Desember 2026",
  },
  {
    title: "Islamic Philanthropy Award — Pemberdayaan masyarakat sektor pendidikan & kewirausahaan",
    date: "Desember 2026",
  },
];
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
    <!-- Header -->
    <div class="text-center">
      <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Prestasi &amp; Kepercayaan</span>
      <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Penghargaan &amp; Rekor Samira Travel
      </h2>
      <p class="mx-auto mt-4 max-w-2xl text-slate-600">
        Rekor dan penghargaan yang kami raih adalah bukti nyata komitmen Samira Travel
        dalam memberikan pelayanan terbaik bagi setiap jamaah.
      </p>
    </div>

    <!-- Foto: carousel (mobile) / grid (desktop) -->
    <div class="relative mt-12">
      <div
        ref="carouselRef"
        @scroll.passive="onScroll"
        class="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0"
      >
        <div
          v-for="(foto, index) in photos"
          :key="index"
          class="group relative aspect-[4/3] w-[85%] shrink-0 cursor-pointer snap-center overflow-hidden rounded-3xl shadow-sm ring-1 ring-slate-100 sm:w-auto"
          @click="openZoom(foto.src, foto.alt)"
        >
          <img
            :src="foto.src"
            :alt="foto.alt"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <p class="text-sm font-bold text-white" v-html="foto.label"></p>
          </div>
        </div>
      </div>

      <!-- Navigasi mobile (panah & indikator) -->
      <div class="mt-5 flex items-center justify-center gap-4 sm:hidden">
        <button
          type="button"
          aria-label="Foto sebelumnya"
          class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary-800 shadow ring-1 ring-slate-200 transition hover:bg-primary-50 disabled:opacity-40"
          :disabled="activeIndex === 0"
          @click="goTo(activeIndex - 1)"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div class="flex items-center gap-2">
          <button
            v-for="(foto, index) in photos"
            :key="index"
            type="button"
            :aria-label="`Ke foto ${index + 1}`"
            class="h-2.5 rounded-full transition-all"
            :class="activeIndex === index ? 'w-6 bg-secondary-600' : 'w-2.5 bg-slate-300'"
            @click="goTo(index)"
          ></button>
        </div>

        <button
          type="button"
          aria-label="Foto berikutnya"
          class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary-800 shadow ring-1 ring-slate-200 transition hover:bg-primary-50 disabled:opacity-40"
          :disabled="activeIndex === photos.length - 1"
          @click="goTo(activeIndex + 1)"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Rekor (Bullet List) -->
    <div class="mt-14 grid gap-12 lg:grid-cols-2">
      <div class="rounded-3xl bg-primary-100/60 p-7 ring-1 ring-primary-200 sm:p-9">
        <div class="flex items-center gap-3">
          <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm ring-1 ring-slate-100">🌐</span>
          <div>
            <h3 class="text-xl font-extrabold text-slate-900">Pencapaian Rekor</h3>
            <p class="text-xs font-medium text-slate-500">Nasional &amp; Dunia</p>
          </div>
        </div>

        <ul class="mt-6 space-y-5">
          <li v-for="(item, index) in records" :key="index" class="flex gap-3.5">
            <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-600 text-xs font-bold text-white">
              {{ index + 1 }}
            </span>
            <div>
              <p class="text-sm leading-relaxed text-slate-700">{{ item.title }}</p>
              <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span class="text-sm font-extrabold text-secondary-600">{{ item.detail }}</span>
                <span class="text-xs font-medium text-slate-400">{{ item.date }}</span>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- Penghargaan (Bullet List) -->
      <div class="rounded-3xl bg-primary-100/60 p-7 ring-1 ring-primary-200 sm:p-9">
        <div class="flex items-center gap-3">
          <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm ring-1 ring-slate-100">🎖️</span>
          <div>
            <h3 class="text-xl font-extrabold text-slate-900">Penghargaan</h3>
            <p class="text-xs font-medium text-slate-500">Nasional &amp; Internasional</p>
          </div>
        </div>

        <ul class="mt-6 space-y-5">
          <li v-for="(item, index) in awards" :key="index" class="flex gap-3.5">
            <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-600 text-xs font-bold text-white">
              {{ index + 1 }}
            </span>
            <div>
              <p class="text-sm leading-relaxed text-slate-700">{{ item.title }}</p>
              <p class="mt-1 text-xs font-medium text-slate-400">{{ item.date }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
