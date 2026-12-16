const button = document.querySelector<HTMLButtonElement>('[data-partner-pause]')!;
const marquee = document.querySelector<HTMLElement>('.partner-marquee')!;
button.hidden = false;
const observer = new IntersectionObserver(([entry]) => {
  marquee.dataset.inView = String(entry.isIntersecting);
});
observer.observe(marquee);

const track = marquee.querySelector<HTMLElement>('.partner-track')!;
const group = track.querySelector<HTMLElement>('.partner-group')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function moveLogos(pixels: number) {
  const loop = track.getAnimations()[0];
  if (!loop) {
    // Reduced motion uses a single, natively scrollable list.
    const before = marquee.scrollLeft;
    marquee.scrollLeft += pixels;
    return marquee.scrollLeft !== before;
  }

  // Seek the existing animation so playback continues from the dragged position.
  const duration = Number(loop.effect!.getTiming().duration);
  const time = Number(loop.currentTime) + (pixels / group.getBoundingClientRect().width) * duration;
  loop.currentTime = ((time % duration) + duration) % duration;
  return true;
}

let drag: { id: number; x: number } | undefined;
marquee.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0 || drag) return;
  if (reduced.matches && event.pointerType === 'touch') return;
  marquee.setPointerCapture(event.pointerId);
  drag = { id: event.pointerId, x: event.clientX };
  marquee.dataset.dragging = '';
});
marquee.addEventListener('pointermove', (event) => {
  if (drag?.id !== event.pointerId) return;
  moveLogos(drag.x - event.clientX);
  drag.x = event.clientX;
});
marquee.addEventListener('lostpointercapture', (event) => {
  if (drag?.id !== event.pointerId) return;
  drag = undefined;
  delete marquee.dataset.dragging;
});

marquee.addEventListener(
  'wheel',
  (event) => {
    if (event.ctrlKey || !event.cancelable) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? marquee.clientWidth : 1;
    const { deltaX, deltaY } = event;
    const delta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
    if (delta && moveLogos(delta * unit)) event.preventDefault();
  },
  { passive: false },
);
marquee.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const step = group.getBoundingClientRect().width / group.childElementCount;
  moveLogos(event.key === 'ArrowLeft' ? -step : step);
  event.preventDefault();
});

button.addEventListener('click', () => {
  const paused = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(paused));
  marquee.dataset.paused = String(paused);
  const label = paused ? button.dataset.play! : button.dataset.pause!;
  button.setAttribute('aria-label', label);
  button.title = label;
});
