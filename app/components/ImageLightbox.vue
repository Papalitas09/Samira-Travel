<script setup lang="ts">
const { isOpen, currentSrc, currentAlt, closeZoom } = useImageZoom();

// Tutup dengan tombol Escape
function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") closeZoom();
}

// Atur body scroll lock + listener keyboard saat terbuka
watch(isOpen, (open) => {
  if (open) {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeydown);
  } else {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", onKeydown);
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        @click.self="closeZoom"
        role="dialog"
        aria-modal="true"
        aria-label="Pratinjau gambar"
      >
        <!-- Tombol tutup -->
        <button
          type="button"
          class="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Tutup"
          @click="closeZoom"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Gambar zoom -->
        <div class="max-h-full max-w-full">
          <img
            :src="currentSrc"
            :alt="currentAlt"
            class="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
