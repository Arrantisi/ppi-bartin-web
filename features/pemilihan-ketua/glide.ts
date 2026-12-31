/**
 * Menggulir dengan mulus sampai `target` berada `top` piksel dari atas layar;
 * bawaannya `scroll-margin-top`. Berhenti begitu pengguna mengambil alih.
 */
export function glideTo(target: HTMLElement, top?: number) {
  const start = window.scrollY;
  const margin = top ?? parseFloat(getComputedStyle(target).scrollMarginTop || "0");
  // Dihitung ulang tiap frame, karena tinggi halaman bisa berubah di tengah jalan.
  const end = () =>
    Math.min(
      window.scrollY + target.getBoundingClientRect().top - margin,
      document.documentElement.scrollHeight - window.innerHeight,
    );
  const duration = Math.min(1500, 750 + Math.abs(end() - start) * 0.2);
  const began = performance.now();
  const stop = new AbortController();
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(type, () => stop.abort(), { passive: true, signal: stop.signal });
  }

  const step = (now: number) => {
    if (stop.signal.aborted) return;
    const t = Math.min(1, Math.max(0, (now - began) / duration));
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
    window.scrollTo({ top: start + (end() - start) * eased, behavior: "instant" });
    if (t < 1) requestAnimationFrame(step);
    else stop.abort();
  };
  requestAnimationFrame(step);
}
