<script setup lang="ts">
const props = defineProps<{
  videoId: string;
  judul?: string;
  kategori?: string;
}>();

const labelKategori: Record<string, string> = {
  perjalanan: "🕋 Perjalanan",
  testimoni: "💬 Testimoni",
  penghargaan: "🏆 Penghargaan",
};

const dimainkan = ref(false);
const thumbnail = computed(() => `https://i.ytimg.com/vi/${props.videoId}/hqdefault.jpg`);

function putar() {
  dimainkan.value = true;
}
</script>

<template>
  <div class="overflow-hidden rounded-2xl bg-primary-100 shadow-lg ring-1 ring-primary-200">
    <div class="relative aspect-video">
      <iframe
        v-if="dimainkan"
        :src="`https://www.youtube.com/embed/${videoId}?autoplay=1`"
        class="absolute inset-0 h-full w-full"
        :title="judul || 'Video Samira Travel'"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
      <button
        v-else
        type="button"
        class="group absolute inset-0 h-full w-full"
        :aria-label="`Putar video: ${judul || 'Video Samira Travel'}`"
        @click="putar"
      >
        <img
          :src="thumbnail"
          :alt="judul || 'Video Samira Travel'"
          class="h-full w-full object-cover"
          loading="lazy"
        />
        <span class="absolute inset-0 bg-black/15 transition group-hover:bg-black/5"></span>
        <span class="absolute inset-0 flex items-center justify-center">
          <span class="flex h-12 items-center justify-center rounded-2xl bg-red-600 pl-5 pr-6 shadow-xl transition group-hover:bg-red-500">
            <svg class="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </button>
      <span
        v-if="!dimainkan && labelKategori[kategori]"
        class="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm"
      >
        {{ labelKategori[kategori] }}
      </span>
    </div>
    <div v-if="judul" class="border-t border-primary-200 px-5 py-4">
      <p class="text-sm font-semibold text-primary-950">{{ judul }}</p>
    </div>
  </div>
</template>
