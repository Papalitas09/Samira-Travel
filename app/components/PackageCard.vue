<script setup lang="ts">
import site from "../data/site.json";

const props = defineProps<{
  paket: {
    id: string;
    nama: string;
    tema: string;
    hargaMulai: number;
    badge?: string;
    hotel: {
      nama: string;
      jarak: string;
      bintang: number;
    };
    fasilitas: string[];
    unggulan: boolean;
  };
}>();

const { trackEvent } = useAnalytics();

function handleOrderClick() {
  trackEvent("whatsapp_click", { package_name: props.paket.nama });
}

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const starCount = computed(() => Array.from({ length: props.paket.hotel.bintang }, (_, i) => i));

/**
 * Warna aksen per tema paket — menciptakan perbedaan psikologis antar kategori.
 */
const aksen = computed(() => {
  const map: Record<string, Record<string, string>> = {
    reguler: {
      card: "bg-white",
      ring: "ring-slate-100 hover:ring-sky-200",
      bar: "bg-sky-500",
      header: "from-sky-100 to-sky-200/70",
      title: "text-primary-950",
      panel: "bg-slate-50 ring-slate-100",
      panelLabel: "text-slate-400",
      panelText: "text-slate-800",
      icon: "bg-sky-100 text-sky-700",
      panelMuted: "text-slate-600",
      dist: "text-sky-600",
      divider: "border-slate-200/80",
      star: "text-sky-400",
      starMuted: "text-slate-600",
      benefitLabel: "text-slate-400",
      benefitText: "text-slate-700",
      check: "bg-cta-100 text-cta-700",
    },
    wisata: {
      card: "bg-white",
      ring: "ring-slate-100 hover:ring-emerald-200",
      bar: "bg-emerald-500",
      header: "from-emerald-100 to-emerald-200/70",
      title: "text-primary-950",
      panel: "bg-slate-50 ring-slate-100",
      panelLabel: "text-slate-400",
      panelText: "text-slate-800",
      icon: "bg-emerald-100 text-emerald-700",
      panelMuted: "text-slate-600",
      dist: "text-emerald-600",
      divider: "border-slate-200/80",
      star: "text-emerald-400",
      starMuted: "text-slate-600",
      benefitLabel: "text-slate-400",
      benefitText: "text-slate-700",
      check: "bg-cta-100 text-cta-700",
    },
    spesial: {
      card: "bg-white",
      ring: "ring-slate-100 hover:ring-amber-200",
      bar: "bg-amber-500",
      header: "from-amber-100 to-amber-200/70",
      title: "text-primary-950",
      panel: "bg-slate-50 ring-slate-100",
      panelLabel: "text-slate-400",
      panelText: "text-slate-800",
      icon: "bg-amber-100 text-amber-700",
      panelMuted: "text-slate-600",
      dist: "text-amber-600",
      divider: "border-slate-200/80",
      star: "text-amber-400",
      starMuted: "text-slate-600",
      benefitLabel: "text-slate-400",
      benefitText: "text-slate-700",
      check: "bg-cta-100 text-cta-700",
    },
    khusus: {
      card: "bg-gradient-to-b from-[#0a1e4e] via-[#0d2759] to-[#103065]",
      ring: "ring-[#1b3a7a]/60 hover:ring-blue-500",
      bar: "bg-gradient-to-r from-amber-400 to-yellow-500",
      header: "from-[#0a1e4e] via-[#0d2759] to-[#0a1e4e]",
      title: "text-white",
      panel: "bg-white/10 ring-white/10",
      panelLabel: "text-blue-300",
      panelText: "text-blue-50",
      icon: "bg-amber-400/20 text-amber-300",
      panelMuted: "text-blue-200",
      dist: "text-amber-300",
      divider: "border-white/15",
      star: "text-amber-400",
      starMuted: "text-blue-200",
      benefitLabel: "text-blue-300",
      benefitText: "text-blue-100",
      check: "bg-amber-400/20 text-amber-300",
    },
    furoda: {
      card: "bg-gradient-to-b from-[#3b0a0a] via-[#4a0d0d] to-[#561010]",
      ring: "ring-[#7a1b1b]/60 hover:ring-red-500",
      bar: "bg-gradient-to-r from-amber-400 to-yellow-500",
      header: "from-[#3b0a0a] via-[#4a0d0d] to-[#3b0a0a]",
      title: "text-white",
      panel: "bg-white/10 ring-white/10",
      panelLabel: "text-red-300",
      panelText: "text-red-50",
      icon: "bg-amber-400/20 text-amber-300",
      panelMuted: "text-red-200",
      dist: "text-amber-300",
      divider: "border-white/15",
      star: "text-amber-400",
      starMuted: "text-red-200",
      benefitLabel: "text-red-300",
      benefitText: "text-red-100",
      check: "bg-amber-400/20 text-amber-300",
    },
  };
  return map[props.paket.tema] ?? map.reguler;
});
</script>

<template>
  <article
    class="group relative flex flex-col overflow-hidden rounded-3xl shadow-sm ring-1 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/5"
    :class="[aksen.card, aksen.ring]"
  >
    <!-- Garis aksen atas -->
    <div class="h-1.5 w-full" :class="aksen.bar"></div>

    <!-- ===== Header: Nama Paket ===== -->
    <div class="relative bg-gradient-to-br px-6 pb-5 pt-6" :class="aksen.header">
      <span
        v-if="paket.badge"
        class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-950 shadow-sm"
      >
        <svg class="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l2.9 6.26L21.5 9.27l-5 4.87 1.18 6.88L12 17.77l-5.68 3.25L7.5 14.14l-5-4.87 6.6-.99L12 2z" />
        </svg>
        {{ paket.badge }}
      </span>
      <h3 class="mt-1.5 text-xl font-extrabold leading-tight tracking-tight sm:text-2xl" :class="aksen.title">
        {{ paket.nama }}
      </h3>
      <p class="mt-1 text-xs font-semibold" :class="aksen.panelMuted">Harga mulai</p>
      <p class="mt-0.5 text-lg font-extrabold tracking-tight" :class="aksen.dist">
        {{ formatRupiah(paket.hargaMulai) }}
      </p>
    </div>

    <!-- ===== Body ===== -->
    <div class="flex flex-1 flex-col p-6">
      <!-- Hotel -->
      <div class="rounded-2xl p-4 ring-1" :class="aksen.panel">
        <p class="text-[11px] font-bold uppercase tracking-wide" :class="aksen.panelLabel">Hotel di Makkah</p>

        <p class="mt-2.5 flex items-start gap-2.5 text-[15px] font-bold leading-snug" :class="aksen.panelText">
          <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors" :class="aksen.icon">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 21V7a2 2 0 012-2h8a2 2 0 012 2v14M4 21h16M18 21V9a2 2 0 00-2-2h-4M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M9 13h6M9 17h6" />
            </svg>
          </span>
          {{ paket.hotel.nama }}
        </p>

        <p class="mt-3 flex items-center gap-1.5 text-sm" :class="aksen.panelMuted">
          <svg class="h-4 w-4 shrink-0" :class="aksen.dist" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 5a2 2 0 10-4 0 2 2 0 004 0zM15 11l-3.5 2.5L13 21h2.5l-1-4.5L18 15l-1.5-4.5L15 11zM9 8l-2 3 3 3" />
          </svg>
          {{ paket.hotel.jarak }}
        </p>

        <!-- Rating bintang -->
        <div class="mt-3.5 flex items-center gap-2 border-t pt-3.5" :class="aksen.divider">
          <div class="flex items-center gap-0.5">
            <svg v-for="s in starCount" :key="s" class="h-4 w-4" :class="aksen.star" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l2.9 6.26L21.5 9.27l-5 4.87 1.18 6.88L12 17.77l-5.68 3.25L7.5 14.14l-5-4.87 6.6-.99L12 2z" />
            </svg>
          </div>
          <span class="text-xs font-semibold" :class="aksen.starMuted">Hotel Bintang {{ paket.hotel.bintang }}</span>
        </div>
      </div>

      <!-- Benefit / Fasilitas -->
      <div class="mt-6 flex-1">
        <p class="text-[11px] font-bold uppercase tracking-wide" :class="aksen.benefitLabel">Benefit yang Didapat</p>
        <ul class="mt-3 space-y-2.5 text-sm" :class="aksen.benefitText">
          <li v-for="f in paket.fasilitas" :key="f" class="flex items-start gap-2.5">
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" :class="aksen.check">
              <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <span class="leading-snug">{{ f }}</span>
          </li>
        </ul>
      </div>

      <!-- Tombol WhatsApp -->
      <div class="mt-auto pt-6">
        <a
          :href="`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Assalamualaikum, saya tertarik dengan ' + paket.nama + ' (mulai ' + formatRupiah(paket.hargaMulai) + '). Mohon info lebih lanjut.')}`"
          target="_blank"
          class="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-cta-500 to-cta-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:from-cta-600 hover:to-cta-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta-500 focus-visible:ring-offset-2"
          @click="handleOrderClick"
        >
          <svg class="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.18c-.25.7-1.46 1.34-2.01 1.4-.55.06-1.03.29-3.46-.72-2.93-1.22-4.79-4.4-4.94-4.6-.15-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36.19 0 .38 0 .55.01.18.01.42-.07.65.5.25.6.84 2.07.91 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.6.17.3.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.13.63-.08.17-.2.73-.85.92-1.14.19-.29.38-.24.64-.15.26.1 1.65.78 1.93.92.28.15.47.22.54.34.07.12.07.69-.18 1.39z" />
          </svg>
          Pesan Paket Ini
        </a>
      </div>
    </div>
  </article>
</template>
