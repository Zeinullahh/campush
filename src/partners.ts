const button = document.querySelector<HTMLButtonElement>('[data-partner-pause]')!;
const marquee = document.querySelector<HTMLElement>('.partner-marquee')!;
button.hidden = false;
const observer = new IntersectionObserver(([entry]) => {
  marquee.dataset.inView = String(entry.isIntersecting);
});
observer.observe(marquee);
button.addEventListener('click', () => {
  const paused = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(paused));
  marquee.dataset.paused = String(paused);
  const label = paused ? button.dataset.play! : button.dataset.pause!;
  button.setAttribute('aria-label', label);
  button.title = label;
});
