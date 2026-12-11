{
  const icon = document.querySelector('.research-icon');
  const pupil = icon.querySelector('.research-icon-pupil');

  // The white shape is the intersection of two circular arcs in the PNG.
  // Shrink both circles by the pupil radius to keep its entire edge inside.
  const imageSize = 1000;
  const eyeCenterX = 500;
  const eyeCenterY = 511;
  const arcOffset = 280;
  const pupilTravelRadius = 445 - 132.4323 - 3;

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;

    const bounds = icon.getBoundingClientRect();
    const dx = (event.clientX - bounds.left) / bounds.width * imageSize - eyeCenterX;
    const dy = (event.clientY - bounds.top) / bounds.height * imageSize - eyeCenterY;
    const distance = Math.hypot(dx, dy);
    const towardArc = arcOffset * Math.abs(dy) / (distance || 1);
    const edge = Math.sqrt(pupilTravelRadius ** 2 - arcOffset ** 2 + towardArc ** 2) - towardArc;
    const scale = Math.min(1, edge / (distance || 1));

    pupil.style.left = `${(eyeCenterX + dx * scale) / imageSize * 100}%`;
    pupil.style.top = `${(eyeCenterY + dy * scale) / imageSize * 100}%`;
  }, { passive: true });
}
