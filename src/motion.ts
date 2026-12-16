import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const el = (s: string) => document.querySelector<HTMLElement>(s)!;
const all = (s: string) => document.querySelectorAll<HTMLElement>(s);
el('#menu').onclick = () =>
  el('#menu').setAttribute('aria-expanded', String(el('#nav').classList.toggle('open')));
function closeMenu() {
  el('#nav').classList.remove('open');
  el('#menu').setAttribute('aria-expanded', 'false');
}
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('#menu')) closeMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});
const dialogMotion = matchMedia('(prefers-reduced-motion: reduce)');
const dialogs = [...document.querySelectorAll<HTMLDialogElement>('dialog')];
let switchingDialog = false;
let cancelledSwitch = false;
let dialogOpener: HTMLElement | null = null;
const closingDialogs = new WeakMap<HTMLDialogElement, Promise<void>>();
function closeDialog(dialog: HTMLDialogElement): Promise<void> {
  const pending = closingDialogs.get(dialog);
  if (pending) return pending;
  const closing = (async () => {
    dialog.classList.add('is-closing');
    if (!dialogMotion.matches) {
      await dialog
        .animate(
          [
            { opacity: 1, transform: 'translateY(0) scale(1)' },
            { opacity: 0, transform: 'translateY(12px) scale(.98)' },
          ],
          { duration: 180, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' },
        )
        .finished.catch(() => {});
    }
    dialog.close();
    dialog.getAnimations().forEach((animation) => animation.cancel());
    dialog.classList.remove('is-closing');
    closingDialogs.delete(dialog);
    if (!switchingDialog) dialogOpener?.focus({ preventScroll: true });
  })();
  closingDialogs.set(dialog, closing);
  void closing.then(() => closingDialogs.delete(dialog));
  return closing;
}
dialogs.forEach((dialog) => {
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    if (switchingDialog) cancelledSwitch = true;
    void closeDialog(dialog);
  });
  dialog.querySelector('form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    void closeDialog(dialog);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      void closeDialog(dialog);
  });
});
all('[data-game],[data-get]').forEach((btn) => {
  btn.onclick = async () => {
    if (switchingDialog) return;
    switchingDialog = true;
    cancelledSwitch = false;
    const current = document.querySelector<HTMLDialogElement>('dialog[open]');
    if (!current) dialogOpener = btn;
    if (current) await closeDialog(current);
    if (cancelledSwitch) {
      switchingDialog = false;
      dialogOpener?.focus({ preventScroll: true });
      return;
    }
    const dialog = dialogs[Number(btn.dataset.game ?? dialogs.length - 1)];
    dialog.showModal();
    if (!dialogMotion.matches) {
      dialog.animate(
        [
          { opacity: 0, transform: 'translateY(24px) scale(.96)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        { duration: 380, easing: 'cubic-bezier(.16, 1, .3, 1)' },
      );
      dialog.querySelectorAll('.store-button').forEach((button, index) => {
        button.animate(
          [
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 300,
            delay: 90 + index * 55,
            fill: 'backwards',
            easing: 'cubic-bezier(.16, 1, .3, 1)',
          },
        );
      });
    }
    switchingDialog = false;
  };
});
const steps = all('.step');
gsap
  .matchMedia()
  .add(
    '(min-width:1001px) and (min-height:750px) and (prefers-reduced-motion:no-preference)',
    () => {
      let previous = 0;
      ScrollTrigger.create({
        trigger: '#how',
        start: 'center center',
        end: '+=100%',
        pin: true,
        onUpdate: ({ progress }) => {
          const current = Math.min(2, Math.floor(progress * 3));
          if (previous !== current) {
            select(current);
            previous = current;
          }
        },
      });
    },
  );
function select(i: number) {
  steps.forEach((s, j) => s.setAttribute('aria-pressed', String(i === j)));
  all('.screen').forEach((s, j) => (s.hidden = i !== j));
}
steps.forEach((s, i) => (s.onclick = () => select(i)));
const toggle = el('#toggle');
toggle.onclick = () =>
  (toggle.textContent = el('.course').classList.toggle('on')
    ? toggle.dataset.stop!
    : toggle.dataset.start!);
const gallery = el('.gallery');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
all('.prev,.next').forEach(
  (button, i) =>
    (button.onclick = () => {
      const end = gallery.scrollWidth - gallery.clientWidth;
      const x = gallery.scrollLeft;
      gallery.scrollTo({
        left: i ? (x >= end - 2 ? 0 : x + 276) : x <= 2 ? end : x - 276,
        behavior: reduced.matches ? 'instant' : 'smooth',
      });
    }),
);
gsap.matchMedia().add('(prefers-reduced-motion:no-preference)', () => {
  const mobile = matchMedia('(max-width: 800px)');
  const hero = {
    trigger: '.hero',
    start: () => (mobile.matches ? 0 : 'top top'),
    end: 'bottom top',
    scrub: true,
    invalidateOnRefresh: true,
  };
  gsap.to('.orb', { yPercent: () => (mobile.matches ? 48 : 30), scrollTrigger: hero });
  gsap.to('.heroArt', { yPercent: () => (mobile.matches ? 20 : 12), scrollTrigger: hero });
  gsap.to('.loot', {
    y: 16,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    stagger: 0.7,
  });
  gsap.fromTo(
    '.stage .phone',
    { rotateY: -26, rotateZ: 7 },
    { rotateY: 12, rotateZ: -4, scrollTrigger: { trigger: '#how', scrub: true } },
  );
  all('.block h2').forEach((h) =>
    gsap.from(h, {
      y: 35,
      opacity: 0,
      duration: 0.55,
      scrollTrigger: { trigger: h, start: 'top 95%' },
    }),
  );
  const move = (e: PointerEvent) => {
    if (e.pointerType === 'mouse')
      gsap.to('.dust,.orb', {
        x: (e.clientX / innerWidth - 0.5) * 42,
        duration: 0.6,
        overwrite: 'auto',
      });
  };
  window.addEventListener('pointermove', move);
  return () => window.removeEventListener('pointermove', move);
});
