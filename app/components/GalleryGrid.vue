<script setup lang="ts">
defineProps<{
  foto: string[];
}>();

const { openZoom } = useImageZoom();
</script>

<template>
  <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
    <div
      v-for="(f, i) in foto"
      :key="`${f}-${i}`"
      class="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-3xl"
      @click="openZoom(f, `Galeri Samira Travel ${i + 1}`)"
    >
      <img
        :src="f"
        :alt="`Galeri Samira Travel ${i + 1}`"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div class="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent opacity-0 transition group-hover:opacity-100">
        <span class="p-3 text-xs font-semibold text-white">🕋 Umrah</span>
      </div>
    </div>
  </div>
</template>
