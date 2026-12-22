<script setup lang="ts">
defineProps<{
  videoId: string;
  judul?: string;
}>();
</script>

<template>
  <div class="overflow-hidden rounded-2xl bg-primary-100 shadow-lg ring-1 ring-primary-200">
    <div class="relative aspect-video">
      <iframe
        :src="`https://www.youtube.com/embed/${videoId}`"
        class="absolute inset-0 h-full w-full"
        :title="judul || 'Video Samira Travel'"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </div>
    <div v-if="judul" class="border-t border-primary-200 px-5 py-4">
      <p class="text-sm font-semibold text-primary-950">{{ judul }}</p>
    </div>
  </div>
</template>
