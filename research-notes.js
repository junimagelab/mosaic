const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const videos = document.querySelectorAll('.notes-content video');
  const playback = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) target.pause();
      else if (!reducedMotion.matches) target.play().catch(() => {});
    }
  }, { threshold: 0.5 });

  videos.forEach(video => playback.observe(video));
}
