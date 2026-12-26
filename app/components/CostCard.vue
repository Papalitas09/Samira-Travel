<script setup lang="ts">
import site from "../data/site.json";

const { openZoom } = useImageZoom();

const props = defineProps<{
  jadwal: {
    id: string;
    judul: string;
    poster: string;
    berangkat: string;
    hari: number;
    maskapai: string;
    bandara: string;
    hargaMulai: number;
    jenis?: string;
  };
  kompak?: boolean;
  /** Tampilkan badge kategori di pojok kiri atas poster. Default true. */
  tampilkanBadge?: boolean;
}>();

const { trackEvent } = useAnalytics();

function handleDaftarClick() {
  trackEvent("whatsapp_click", { schedule_title: props.jadwal.judul });
}

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const formatTanggal = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));

const labelKategori = computed(() => {
  if (props.tampilkanBadge === false) return null;
  const map: Record<string, string> = {
    reguler: "Reguler",
    "plus-wisata": "Plus Wisata",
    spesial: "Spesial",
    khusus: "Haji Khusus",
    furoda: "Haji Furoda",
  };
  return map[props.jadwal.jenis ?? ""] ?? null;
});

const altPoster = computed(() => {
  const judul = props.jadwal.judul;
  const jenis = props.jadwal.jenis ?? "";
  if (jenis === "khusus" || jenis === "furoda") {
    return `Paket Haji ${judul} Samira Travel Internasional`;
  }
  return `Paket Umrah ${judul} Samira Travel Internasional`;
});

/**
 * Keberangkatan bisa berupa satu tanggal, atau beberapa tanggal dipisah koma.
 * Dikelompokkan per bulan lalu dirangkai hari-harinya, misal:
 * "2, 6, 7, 8, 9 Januari 2027"
 */
const daftarKeberangkatan = computed(() => {
  const raw = props.jadwal.berangkat ?? "";
  const daftar = raw
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t && !Number.isNaN(new Date(t).getTime()))
    .map((t) => new Date(t))
    .sort((a, b) => a.getTime() - b.getTime());

  if (daftar.length === 0) return [];

  // Kelompokkan berdasarkan bulan + tahun
  const grup = new Map<string, number[]>();
  const labelBulan = new Map<string, string>();

  for (const d of daftar) {
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (!grup.has(key)) {
      grup.set(key, []);
      labelBulan.set(
        key,
        new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(d),
      );
    }
    grup.get(key)!.push(d.getDate());
  }

  // Sortir grup berdasarkan waktu
  const keys = [...grup.keys()].sort();
  return keys.map((key) => {
    const hari = grup.get(key)!.sort((a, b) => a - b);
    return `${hari.join(", ")} ${labelBulan.get(key)}`;
  });
});
</script>

<template>
  <article
    class="group flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/5"
  >
    <!-- ===== Poster (vertikal) ===== -->
    <div
      class="relative cursor-pointer overflow-hidden"
      :class="kompak ? 'aspect-[3/4]' : 'aspect-[2/3]'"
      @click="openZoom(jadwal.poster, jadwal.judul)"
    >
      <img
        :src="jadwal.poster"
        :alt="altPoster"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
      <span
        v-if="labelKategori"
        class="absolute left-3 top-3 inline-flex items-center rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm"
      >
        {{ labelKategori }}
      </span>
      <div class="absolute inset-x-0 bottom-0" :class="kompak ? 'p-3' : 'p-4'">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-primary-800 shadow-sm">
          <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {{ jadwal.hari }} Hari
        </span>
      </div>
    </div>

    <!-- ===== Body ===== -->
    <div class="flex flex-1 flex-col" :class="kompak ? 'p-4' : 'p-4'">
      <!-- Title -->
      <h3 class="font-extrabold leading-snug tracking-tight text-slate-900" :class="kompak ? 'text-sm' : 'text-base'">
        {{ jadwal.judul }}
      </h3>

      <!-- Tanggal -->
      <div class="mt-3 space-y-2.5" :class="kompak ? 'text-[13px]' : 'text-sm'">
        <p class="flex items-start gap-2">
          <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </span>
          <span class="leading-snug">
            <span class="block text-[11px] text-slate-400">Keberangkatan</span>
            <span class="font-semibold text-slate-700">
              <template v-if="daftarKeberangkatan.length > 1">
                <span v-for="(g, i) in daftarKeberangkatan" :key="g" class="block">
                  {{ g }}<span v-if="i < daftarKeberangkatan.length - 1">;</span>
                </span>
              </template>
              <template v-else>{{ daftarKeberangkatan[0] }}</template>
            </span>
          </span>
        </p>
      </div>

      <div class="mt-3 border-t border-dashed border-slate-200 pt-3">
        <!-- Maskapai -->
        <p class="flex items-center gap-2 text-sm text-slate-600">
          <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </span>
          <span class="font-semibold text-slate-700">{{ jadwal.maskapai }}</span>
        </p>

        <!-- Start point -->
        <p class="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          <span class="min-w-0 font-semibold text-slate-700">{{ jadwal.bandara }}</span>
        </p>
      </div>

      <!-- Harga mulai -->
      <div class="mt-3 rounded-xl bg-primary-100/50 px-3.5 py-2.5 ring-1 ring-primary-100">
        <p class="text-[11px] font-bold uppercase tracking-wide text-slate-500">Harga Mulai</p>
        <p class="mt-0.5 break-words text-base font-extrabold tracking-tight text-secondary-700">{{ formatRupiah(jadwal.hargaMulai) }}</p>
      </div>

      <!-- Tombol Daftar -->
      <div class="mt-auto pt-4">
        <a
          :href="`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Assalamualaikum, saya ingin mendaftar jadwal ' + jadwal.judul + ' (' + formatRupiah(jadwal.hargaMulai) + '). Mohon info lebih lanjut.')}`"
          target="_blank"
          class="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-cta-500 to-cta-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:from-cta-600 hover:to-cta-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta-500 focus-visible:ring-offset-2"
          @click="handleDaftarClick"
        >
          <svg class="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.18c-.25.7-1.46 1.34-2.01 1.4-.55.06-1.03.29-3.46-.72-2.93-1.22-4.79-4.4-4.94-4.6-.15-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36.19 0 .38 0 .55.01.18.01.42-.07.65.5.25.6.84 2.07.91 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.6.17.3.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.13.63-.08.17-.2.73-.85.92-1.14.19-.29.38-.24.64-.15.26.1 1.65.78 1.93.92.28.15.47.22.54.34.07.12.07.69-.18 1.39z" />
          </svg>
          Daftar
        </a>
      </div>
    </div>
  </article>
</template>
