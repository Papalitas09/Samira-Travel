<script setup lang="ts">
import site from "../data/site.json";

const { openZoom } = useImageZoom();

const openIndex = ref<number | null>(0);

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

const faqs = [
  {
    q: "Apa saja syarat untuk mendaftar Umrah melalui Samira Travel?",
    a: "Anda memerlukan paspor dengan masa berlaku minimal 8 bulan, pas foto sesuai ketentuan Kemenag, serta dokumen pendukung lainnya. Tim kami akan membantu mengurus visa dan dokumen sehingga Anda tinggal menyiapkan diri.",
  },
  {
    q: "Apakah harga paket sudah termasuk semua biaya?",
    a: "Ya, harga paket sudah termasuk visa, tiket pesawat pulang-pergi, hotel dekat Masjid, transportasi, konsumsi, serta bimbingan ibadah. Biaya pribadi seperti oleh-oleh di luar paket tidak termasuk.",
  },
  {
    q: "Bagaimana cara pembayaran dan apakah ada cicilan?",
    a: "Pembayaran dapat dilakukan secara tunai atau transfer bank. Kami juga menyediakan skema cicilan hingga beberapa bulan, sesuai kebijakan paket yang dipilih. Konsultasi dengan admin untuk detailnya.",
  },
  {
    q: "Apakah Samira Travel berizin resmi?",
    a: "Ya, Samira Travel terdaftar dan memiliki izin resmi dari Kementerian Agama RI (Kemenag) sebagai Penyelenggara Perjalanan Ibadah Umrah (PPIU).",
  },
  {
    q: "Bagaimana jika jadwal keberangkatan berubah atau dibatalkan?",
    a: "Kami akan menginformasikan perubahan jadwal secepatnya. Apabila terjadi pembatalan sesuai ketentuan, dana Anda akan kami kelola sesuai peraturan yang berlaku dan dikonsultasikan lebih lanjut.",
  },
];
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="bg-primary-100 py-16 text-primary-950">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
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
      <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">🕋</span>
          <h4 class="mt-4 font-bold text-slate-900">Hotel Dekat Masjid</h4>
          <p class="mt-2 text-sm text-slate-600">Memilih hotel terbaik dekat Masjidil Haram &amp; Nabawi.</p>
        </div>
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">📖</span>
          <h4 class="mt-4 font-bold text-slate-900">Bimbingan Ibadah</h4>
          <p class="mt-2 text-sm text-slate-600">Muthawif berpengalaman mendampingi seluruh rangkaian ibadah.</p>
        </div>
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">🛡️</span>
          <h4 class="mt-4 font-bold text-slate-900">Aman &amp; Resmi</h4>
          <p class="mt-2 text-sm text-slate-600">Berizin resmi Kemenag dan didukung asuransi perjalanan.</p>
        </div>
        <div class="text-center">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-3xl text-primary-800">⏱️</span>
          <h4 class="mt-4 font-bold text-slate-900">Pelayanan Responsif</h4>
          <p class="mt-2 text-sm text-slate-600">Tim kami siap melayani kapan pun Anda membutuhkan.</p>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="bg-primary-100/60 py-16 lg:py-20">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-secondary-600">FAQ</span>
          <h2 class="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">Pertanyaan yang Sering Diajukan</h2>
          <p class="mt-3 text-slate-600">Temukan jawaban atas pertanyaan seputar layanan kami.</p>
        </div>

        <div class="mt-10 space-y-4">
          <div
            v-for="(item, index) in faqs"
            :key="index"
            class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100"
          >
            <button
              class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              @click="openIndex = openIndex === index ? null : index"
              :aria-expanded="openIndex === index"
            >
              <span class="font-semibold text-slate-900">{{ item.q }}</span>
              <span
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition"
                :class="openIndex === index ? 'bg-secondary-600 text-white rotate-180' : 'bg-primary-100 text-primary-800'"
              >
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            <div v-show="openIndex === index" class="border-t border-slate-100 px-6 py-5">
              <p class="text-sm leading-relaxed text-slate-600">{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
