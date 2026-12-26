<script setup lang="ts">
defineProps<{
  foto: { src: string; kategori: string }[];
}>();

const { openZoom } = useImageZoom();

const labelKategori: Record<string, string> = {
  perjalanan: "🕋 Perjalanan",
  prestasi: "🏅 Prestasi",
  lainnya: "📄 Lainnya",
};

function altFoto(f: { src: string; kategori: string }, i: number) {
  const kategori = f.kategori === "prestasi" ? "Prestasi" : "Perjalanan Ibadah Umrah";
  return `${kategori} Samira Travel ${i + 1}`;
}
</script>

<template>
  <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
    <div
      v-for="(f, i) in foto"
      :key="`${f.src}-${i}`"
      class="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-3xl"
      @click="openZoom(f.src, `Galeri Samira Travel ${i + 1}`)"
    >
      <img
        :src="f.src"
        :alt="altFoto(f, i)"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div class="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent opacity-0 transition group-hover:opacity-100">
        <span v-if="labelKategori[f.kategori] && f.kategori !== 'perjalanan' && f.kategori !== 'prestasi' && f.kategori !== 'lainnya'" class="p-3 text-xs font-semibold text-white">
          {{ labelKategori[f.kategori] }}
        </span>
      </div>
      <span
        v-if="labelKategori[f.kategori]"
        class="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm"
      >
        {{ labelKategori[f.kategori] }}
      </span>
    </div>
  </div>
</template>
