<script setup lang="ts">
const props = defineProps<{
  error: { statusCode?: number; statusMessage?: string; message?: string };
}>();

const is404 = computed(() => props.error?.statusCode === 404);

useHead({
  title: is404.value ? "Halaman Tidak Ditemukan" : "Terjadi Kesalahan",
  meta: [{ name: "robots", content: "noindex" }],
});
</script>

<template>
  <div class="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-primary-100 py-16">
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-secondary-500/10 blur-3xl"></div>
      <div class="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-secondary-400/5 blur-3xl"></div>
      <div class="absolute inset-0 opacity-10">
        <img src="/images/placeholder-umrah.svg" alt="" class="h-full w-full object-cover" />
      </div>
    </div>

    <div class="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
      <p class="bg-gradient-to-r from-secondary-500 to-secondary-700 bg-clip-text text-[110px] font-extrabold leading-none text-transparent sm:text-[150px]">
        {{ is404 ? "404" : error.statusCode || "500" }}
      </p>
      <h1 class="mt-2 text-2xl font-extrabold text-primary-950 sm:text-3xl">
        {{ is404 ? "Halaman Tidak Ditemukan" : "Terjadi Kesalahan" }}
      </h1>
      <p class="mx-auto mt-3 max-w-md text-slate-600">
        <template v-if="is404">
          Kami tidak dapat menemukan halaman yang Anda cari. Silakan kembali ke beranda atau hubungi kami.
        </template>
        <template v-else>
          Terjadi kesalahan saat memuat halaman. Silakan coba lagi beberapa saat lagi.
        </template>
      </p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
        <NuxtLink
          to="/"
          class="rounded-full bg-gradient-to-br from-secondary-500 to-secondary-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:from-secondary-600 hover:to-secondary-800"
        >
          Kembali ke Beranda
        </NuxtLink>
        <NuxtLink
          to="/kontak"
          class="rounded-full border border-primary-400 bg-white/60 px-7 py-3.5 text-sm font-bold text-primary-800 backdrop-blur transition hover:bg-white"
        >
          Hubungi Kami
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
