<script setup lang="ts">
import site from "../data/site.json";

useHead({
  title: "Kontak — Samira Travel",
  meta: [
    {
      name: "description",
      content: "Hubungi Samira Travel melalui WhatsApp, email, Instagram, TikTok, Facebook, dan YouTube. Kami siap melayani pendaftaran Umrah Anda.",
    },
    { property: "og:title", content: "Kontak — Samira Travel" },
  ],
});
</script>

<template>
  <div>
    <!-- Page header -->
    <section class="bg-primary-100 py-16 text-primary-950">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h1 class="text-4xl font-extrabold sm:text-5xl">Kontak Kami</h1>
        <p class="mx-auto mt-4 max-w-2xl text-slate-600">
          Hubungi kami melalui berbagai platform yang tersedia. Kami siap melayani Anda.
        </p>
        <div class="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-secondary-500 to-transparent"></div>
      </div>
    </section>

    <!-- Contact -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 class="text-2xl font-extrabold text-slate-900">Terhubung dengan Kami</h2>
          <p class="mt-3 text-slate-600">
            Pilih media yang paling Anda sukai untuk berkomunikasi dengan tim {{ site.name }}.
          </p>
          <div class="mt-8">
            <ContactInfo />
          </div>
        </div>

        <!-- Form konsultasi -->
        <div class="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
          <h3 class="text-xl font-extrabold text-slate-900">Formulir Konsultasi</h3>
          <p class="mt-2 text-sm text-slate-500">
            Isi data Anda, tim kami akan menghubungi Anda melalui WhatsApp.
          </p>
          <form class="mt-6 space-y-4">
            <div>
              <label class="mb-1.5 block text-sm font-semibold text-slate-700">Nama Lengkap</label>
              <input
                type="text"
                placeholder="Nama Anda"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-semibold text-slate-700">Nomor WhatsApp</label>
              <input
                type="tel"
                placeholder="08xxxxxxxxxx"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-semibold text-slate-700">Paket yang Diminati</label>
              <select class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100">
                <option value="">-- Pilih Paket --</option>
                <option>Paket Umrah Safara</option>
                <option>Paket Umrah Sukari</option>
                <option>Paket Umrah Safawi</option>
                <option>Paket Umrah Majol</option>
                <option>Undefined / Konsultasi</option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-semibold text-slate-700">Pesan</label>
              <textarea
                rows="3"
                placeholder="Tuliskan pertanyaan Anda..."
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              ></textarea>
            </div>
            <a
              :href="`https://wa.me/${site.whatsapp}?text=Assalamualaikum,%20saya%20ingin%20konsultasi%20umrah`"
              target="_blank"
              class="block w-full rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-5 py-3.5 text-sm font-bold text-white text-center transition hover:from-secondary-600 hover:to-secondary-800"
            >
              Kirim via WhatsApp
            </a>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
