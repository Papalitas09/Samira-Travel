<script setup lang="ts">
const items = [
  {
    title: "Pasti Travel/PPIU Berizin Resmi",
    desc: "Terdaftar dan memiliki izin Penyelenggara Perjalanan Ibadah Umrah (PPIU) yang sah.",
    icon: "badge",
  },
  {
    title: "Pasti Jadwal Keberangkatan",
    desc: "Tanggal, jam berangkat/pulang, serta durasi program jelas.",
    icon: "calendar",
  },
  {
    title: "Pasti Tiket & Penerbangan",
    desc: "Maskapai, nomor penerbangan, dan tiket pulang-pergi sudah terkonfirmasi (hati-hati dengan harga tidak masuk akal).",
    icon: "plane",
  },
  {
    title: "Pasti Hotel",
    desc: "Nama, kelas, alamat/lokasi di Makkah dan Madinah jelas (termasuk kelayakan dan jarak ke tempat ibadah).",
    icon: "hotel",
  },
  {
    title: "Pasti Visa",
    desc: "Visa umrah terbit dan terurus sesuai ketentuan sebelum keberangkatan.",
    icon: "visa",
  },
];
</script>

<template>
  <section class="bg-gradient-to-br from-white to-primary-100 py-16 lg:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Perlindungan Jamaah</span>
        <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Gerakan 5 Pasti Umrah
        </h2>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">
          Standar resmi Kementerian Agama RI untuk melindungi jamaah dari penipuan dan memastikan
          setiap perjalanan ibadah terjamin.
        </p>
      </div>

      <div class="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <div
          v-for="item in items"
          :key="item.title"
          class="group flex flex-col rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/5 sm:p-7"
        >
          <!-- Logo + badge terverifikasi -->
          <div class="flex items-start justify-between gap-3">
            <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-100 text-primary-700 sm:h-14 sm:w-14">
              <svg
                v-if="item.icon === 'badge'"
                class="h-6 w-6 sm:h-7 sm:w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <svg v-else-if="item.icon === 'calendar'" class="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <svg v-else-if="item.icon === 'plane'" class="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <svg v-else-if="item.icon === 'hotel'" class="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 21V7a2 2 0 012-2h8a2 2 0 012 2v14M4 21h16M18 21V9a2 2 0 00-2-2h-4M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M9 13h6M9 17h6" />
              </svg>
              <svg v-else class="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 8v4m0 4h.01" />
              </svg>
            </span>
            <span class="flex shrink-0 items-center gap-1 rounded-full bg-cta-50 px-2.5 py-1 ring-1 ring-cta-200">
              <svg class="h-3.5 w-3.5 text-cta-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span class="text-[11px] font-bold uppercase tracking-wide text-cta-700">Terverifikasi</span>
            </span>
          </div>

          <h3 class="mt-4 text-lg font-extrabold leading-snug text-slate-900">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
