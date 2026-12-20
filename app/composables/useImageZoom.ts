/**
 * Lightbox zoom global untuk semua gambar di website.
 *
 * State bersifat modul-level sehingga dapat diakses dari mana saja
 * (halaman / komponen apa pun) tanpa perlu prop-drilling.
 */
import { ref } from "vue";

const isOpen = ref(false);
const currentSrc = ref("");
const currentAlt = ref("");

export function useImageZoom() {
  function openZoom(src: string, alt = "") {
    if (!src) return;
    currentSrc.value = src;
    currentAlt.value = alt;
    isOpen.value = true;
  }

  function closeZoom() {
    isOpen.value = false;
  }

  return { isOpen, currentSrc, currentAlt, openZoom, closeZoom };
}
