<script setup lang="ts">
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

const openIndex = ref<number | null>(0);
</script>

<template>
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
</template>
