// Choose the entrance before first paint. Preserve deep links and history restores.
if (
  !location.hash &&
  performance.getEntriesByType('navigation')[0]?.type !== 'back_forward' &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches
) {
  document.documentElement.classList.add('intro');
}
