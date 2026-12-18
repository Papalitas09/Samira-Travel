<script setup lang="ts">
import site from "../data/site.json";

const props = defineProps<{
  paket: {
    id: string;
    nama: string;
    tipe: string;
    harga: number;
    durasi: string;
    maskapai: string;
    hotel: string;
    fasilitas: string[];
    unggulan: boolean;
  };
}>();

const { trackEvent } = useAnalytics();

function handleOrderClick() {
  trackEvent("click_whatsapp_package", { package_name: props.paket.nama });
}

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
</script>

<template>
  <div
    class="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:shadow-xl hover:-translate-y-1"
  >
    <!-- Badge unggulan -->
    <div v-if="paket.unggulan" class="absolute right-2 top-2 z-10 sm:right-4 sm:top-4">
      <span class="rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-2.5 py-1 text-[10px] font-bold text-white shadow sm:px-3 sm:text-xs">
        ⭐ Unggulan
      </span>
    </div>

    <!-- Header kartu -->
    <div class="bg-gradient-to-br from-primary-100 to-primary-200 p-6 text-primary-950">
      <div class="flex items-start justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-secondary-600">{{ paket.tipe }}</p>
          <h3 class="mt-1 text-xl font-extrabold">{{ paket.nama }}</h3>
        </div>
        <span class="flex h-11 w-11 items-center justify-center rounded-full bg-secondary-500/15 text-xl ring-1 ring-secondary-500/40">
          🕋
        </span>
      </div>
      <div class="mt-4 flex items-end justify-between">
        <div>
          <p class="text-xs text-slate-500">Harga mulai dari</p>
          <p class="mt-0.5 text-2xl font-extrabold text-secondary-600">{{ formatRupiah(paket.harga) }}</p>
        </div>
        <div class="text-right text-xs text-slate-500">
          <p class="flex items-center gap-1">
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ paket.durasi }}
          </p>
        </div>
      </div>
    </div>

    <!-- Body -->
    <div class="flex flex-1 flex-col p-6">
      <div class="space-y-2 text-sm text-slate-600">
        <p class="flex items-center gap-2.5">
          <span class="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-primary-700">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          <span>{{ paket.maskapai }}</span>
        </p>
        <p class="flex items-center gap-2.5">
          <span class="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-primary-700">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </span>
          <span>{{ paket.hotel }}</span>
        </p>
      </div>

      <div class="mt-5 border-t border-dashed border-slate-200 pt-5">
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Fasilitas</p>
        <ul class="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700">
          <li v-for="f in paket.fasilitas" :key="f" class="flex items-center gap-2.5">
            <svg class="h-4 w-4 shrink-0 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            {{ f }}
          </li>
        </ul>
      </div>

      <div class="mt-6 flex-1 flex items-end">
        <a
          :href="`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Assalamualaikum, saya tertarik dengan ' + paket.nama + ' (Rp ' + formatRupiah(paket.harga) + '). Mohon info lebih lanjut.')}`"
          target="_blank"
          class="w-full rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-5 py-3 text-center text-sm font-bold text-white transition hover:from-secondary-600 hover:to-secondary-800"
          @click="handleOrderClick"
        >
          Pesan Paket Ini
        </a>
      </div>
    </div>
  </div>
</template>
