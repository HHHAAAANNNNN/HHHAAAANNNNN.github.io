// Akses bersama ke instance Lenis agar komponen lain (mis. menu mobile)
// bisa menghentikan/menjalankan kembali smooth scroll.
let lenisInstance = null;

export function setLenis(instance) {
  lenisInstance = instance;
}

export function stopSmoothScroll() {
  lenisInstance?.stop();
}

export function startSmoothScroll() {
  lenisInstance?.start();
}

export function scrollToPosition(top, options = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(top, options);
    return;
  }

  window.scrollTo({
    top,
    behavior: options.immediate ? "auto" : "smooth",
  });
}
