<script setup lang="ts">
import site from "../data/site.json";

const { openZoom } = useImageZoom();

useHead({
  title: "Tentang Kami — Samira Travel",
  meta: [
    {
      name: "description",
      content: "Kenali Samira Travel lebih dekat: visi, misi, nilai, dan keunggulan agen travel Umrah yang berizin resmi Kemenag.",
    },
    { property: "og:title", content: "Tentang Kami — Samira Travel" },
  ],
});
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
          <span class="font-bold text-secondary-700" aria-current="page">Tentang Kami</span>
        </nav>
        <h1 class="text-4xl font-extrabold sm:text-5xl">Tentang Kami</h1>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">Mengenal lebih dekat {{ site.name }}</p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-500 to-transparent"></div>
      </div>
    </section>

    <!-- Tentang -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <img
          src="/images/SamiraTravelBersama.webp"
          alt="Tentang Samira Travel"
          class="aspect-[4/3] w-full cursor-zoom-in rounded-3xl object-cover shadow-xl lg:order-2"
          @click="openZoom('/images/SamiraTravelBersama.webp', 'Tentang Samira Travel')"
        />
        <div class="lg:order-1">
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Siapa Kami</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {{ site.name }}
          </h2>
          <p class="mt-5 leading-relaxed text-slate-600">
            {{ site.description }}  
          </p>
          <p class="mt-4 leading-relaxed text-slate-600">
            Kami memahami bahwa perjalanan umrah bukan sekadar perjalanan fisik, melainkan perjalanan spiritual yang sangat dinantikan. Oleh karena itu, setiap detail perjalanan mulai dari bimbingan manasik, pemilihan akomodasi, hingga pendampingan di Tanah Suci kami rancang dengan penuh perhatian agar Anda dapat fokus sepenuhnya pada kekhusyukan ibadah.
          </p>
        </div>
      </div>
    </section>

    <!-- Sejarah & Perjalanan -->
    <section class="py-16 lg:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          <img
            src="/images/CEO.png"
            alt="Perjalanan Samira Travel"
            class="aspect-[4/3] w-full cursor-zoom-in rounded-3xl object-cover shadow-xl"
            @click="openZoom('/images/CEO.png', 'Perjalanan Samira Travel')"
          />
          <div>
            <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Sejarah Kami</span>
            <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">Perjalanan Samira Travel</h2>
            <p class="mt-5 leading-relaxed text-slate-600">
             Samira Travel didirikan oleh H. Fauzi Wahyu Muntoro dengan sebuah visi sederhana namun mendalam: memberikan kemudahan bagi masyarakat Muslim agar bisa berangkat ke Tanah Suci tanpa terbebani kendala teknis maupun finansial.
            </p>
            <p class="mt-4 leading-relaxed text-slate-600">
              Berawal dari langkah kecil pada tahun 2016, Samira Travel terus tumbuh dan berkembang berkat kepercayaan dari para jemaah. Melalui berbagai inovasi layanan seperti sistem pembiayaan yang memudahkan dan pelayanan yang mengutamakan kenyamanan. Samira Travel berhasil memberangkatkan ribuan jemaah umrah dari berbagai penjuru Indonesia.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Legalitas & Izin Resmi -->
    <LegalitasPPIU />

    <!-- Penghargaan & Rekor -->
    <PrestasiAwards />

    <!-- Visi Misi -->
    <section class="bg-primary-100/60 py-16 lg:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-8 lg:grid-cols-3">
          <div class="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
            <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl">🎯</span>
            <h3 class="mt-5 text-xl font-extrabold text-slate-900">Visi</h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-600">
              Menjadi agen travel Umrah &amp; Haji yang paling dipercaya dan memberikan pelayanan terbaik di Indonesia.
            </p>
          </div>
          <div class="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
            <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-50 text-2xl">🚀</span>
            <h3 class="mt-5 text-xl font-extrabold text-slate-900">Misi</h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-600">
              Memberangkatkan jamaah dengan nyaman, aman, dan terjangkau serta memberikan bimbingan ibadah yang berkualitas.
            </p>
          </div>
          <div class="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
            <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl">🏆</span>
            <h3 class="mt-5 text-xl font-extrabold text-slate-900">Nilai Kami</h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-600">
              Kejujuran, transparansi, dan pelayanan yang penuh keikhlasan adalah fondasi setiap perjalanan kami.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Keunggulan -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div class="text-center">
        <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">Kenapa Memilih Kami</span>
        <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">Keunggulan Samira Travel</h2>
      </div>
      <div class="mx-auto mt-12 max-w-md space-y-8 lg:max-w-none lg:grid lg:grid-cols-4 lg:gap-8 lg:space-y-0">
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">🛡️</span>
          <h4 class="mt-4 font-bold text-slate-900">Legalitas Resmi</h4>
          <p class="mt-2 text-sm text-slate-600">Berizin resmi Kemenag dengan jadwal, tiket, visa, dan hotel sesuai prinsip 5 Pasti Umrah.</p>
        </div>
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">💰</span>
          <h4 class="mt-4 font-bold text-slate-900">Umrah Dulu, Bayar Nanti</h4>
          <p class="mt-2 text-sm text-slate-600">Pembiayaan syariah dari mitra resmi: berangkat dulu, lunasi secara bertahap.</p>
        </div>
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">📖</span>
          <h4 class="mt-4 font-bold text-slate-900">Bimbingan Sesuai Sunnah</h4>
          <p class="mt-2 text-sm text-slate-600">Didampingi Tour Leader dan Muthawwif berpengalaman untuk kenyamanan ibadah semua usia.</p>
        </div>
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">🏨</span>
          <h4 class="mt-4 font-bold text-slate-900">Fasilitas Transparan</h4>
          <p class="mt-2 text-sm text-slate-600">Hotel strategis, transportasi nyaman, dan makanan nusantara tanpa biaya tersembunyi.</p>
        </div>
      </div>
    </section>

    <!-- Gerakan 5 Pasti Umrah -->
    <!-- <LimaPastiUmrah /> -->
  </div>
</template>
