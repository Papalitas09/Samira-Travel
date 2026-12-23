<script setup lang="ts">
const reasons = [
  {
    icon: "🛡️",
    title: "Legalitas Resmi",
    desc: "Berizin resmi Kemenag dengan jadwal, tiket, visa, dan hotel sesuai prinsip 5 Pasti Umrah.",
  },
  {
    icon: "💰",
    title: "Umrah Dulu, Bayar Nanti",
    desc: "Pembiayaan syariah dari mitra resmi: berangkat dulu, lunasi secara bertahap.",
  },
  {
    icon: "📖",
    title: "Bimbingan Sesuai Sunnah",
    desc: "Didampingi Tour Leader dan Muthawwif berpengalaman untuk kenyamanan ibadah semua usia.",
  },
  {
    icon: "🏨",
    title: "Fasilitas Transparan",
    desc: "Hotel strategis, transportasi nyaman, dan makanan nusantara tanpa biaya tersembunyi.",
  },
  {
    icon: "🏆",
    title: "Rekor MURI & Penghargaan",
    desc: "Pemegang rekor MURI jamaah terbanyak serta penghargaan nasional dan internasional.",
  },
  {
    icon: "🤝",
    title: "Pelayanan Sepenuh Hati",
    desc: "Didukung tim profesional yang melayani dengan tulus sejak pendaftaran hingga kembali.",
  },
];
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
    <div class="text-center">
      <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Kenapa Memilih Kami</span>
      <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">Mengapa Pilih Samira Travel?</h2>
      <p class="mx-auto mt-4 max-w-2xl text-slate-600">
        6 alasan mengapa ribuan jamaah mempercayakan perjalanan ibadahnya kepada Samira Travel.
      </p>
    </div>

    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="r in reasons"
        :key="r.title"
        class="group rounded-3xl bg-white p-7 text-center shadow-sm ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-900/5"
      >
        <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800 transition duration-300 group-hover:bg-primary-200">{{ r.icon }}</span>
        <h4 class="mt-4 text-lg font-extrabold text-slate-900">{{ r.title }}</h4>
        <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ r.desc }}</p>
      </div>
    </div>
  </section>
</template>
