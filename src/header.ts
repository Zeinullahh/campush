const siteHeader = document.querySelector<HTMLElement>('.site-header');
if (siteHeader) {
  const syncHeader = () => siteHeader.toggleAttribute('data-scrolled', window.scrollY > 24);
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });
  window.addEventListener('pageshow', syncHeader);
}

const picker = document.querySelector<HTMLDetailsElement>('.language-picker');
if (picker) {
  const search = picker.querySelector<HTMLInputElement>('[data-language-search]')!;
  const options = [...picker.querySelectorAll<HTMLAnchorElement>('[data-language-option]')];
  options.forEach((option) => {
    option.addEventListener('click', () => {
      if (document.querySelector('.legal-page')) {
        const destination = new URL(option.href);
        destination.search = location.search;
        destination.searchParams.delete('lang');
        destination.hash = location.hash;
        option.href = destination.href;
      }
      try {
        localStorage.setItem('campush-language', option.lang);
      } catch {
        // English has no locale prefix, so retain an explicit choice even without storage.
        if (option.lang === 'en') {
          const destination = new URL(option.href);
          destination.searchParams.set('lang', 'en');
          option.href = destination.href;
        }
      }
    });
  });
  const empty = picker.querySelector<HTMLElement>('[data-language-empty]')!;
  picker.querySelector<HTMLElement>('.language-search')!.hidden = false;
  const normalize = (value: string) =>
    value
      .normalize('NFKD')
      .toLowerCase()
      .replace(/\p{M}/gu, '')
      .replace(/[^\p{L}\p{N}]/gu, '');
  function filter() {
    const query = normalize(search.value);
    const exact = query
      ? options.filter((option) =>
          option.dataset.search!.split(/\s+/u).some((alias) => normalize(alias) === query),
        )
      : [];
    options.forEach((option) => {
      option.hidden =
        exact.length > 0
          ? !exact.includes(option)
          : !normalize(option.dataset.search!).includes(query);
    });
    empty.hidden = options.some((option) => !option.hidden);
  }
  search.addEventListener('input', filter);
  search.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      options.find((option) => !option.hidden)?.focus();
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      options.find((option) => !option.hidden)?.click();
    }
  });
  picker.addEventListener('toggle', () => {
    if (picker.open) {
      search.value = '';
      filter();
      search.focus({ preventScroll: true });
    }
  });
  document.addEventListener('click', (event) => {
    if (!picker.contains(event.target as Node)) picker.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary')!.focus();
    }
  });
  picker.addEventListener('focusout', () => {
    requestAnimationFrame(() => {
      if (!picker.contains(document.activeElement)) picker.open = false;
    });
  });
}

const root = document.documentElement;
const themeToggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')!;
const preference = matchMedia('(prefers-color-scheme: light)');
const headerMotion = matchMedia('(prefers-reduced-motion: reduce)');
let themeTransition: ViewTransition | undefined;
let explicitChoice = false;
try {
  explicitChoice = ['light', 'dark'].includes(localStorage.getItem('campush-theme') || '');
} catch {}
function syncThemeButton() {
  const label =
    root.dataset.theme === 'light' ? themeToggle.dataset.dark! : themeToggle.dataset.light!;
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
}
themeToggle.hidden = false;
syncThemeButton();
function switchTheme() {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  explicitChoice = true;
  try {
    localStorage.setItem('campush-theme', theme);
  } catch {}
  syncThemeButton();
}
themeToggle.addEventListener('click', () => {
  if (headerMotion.matches || !document.startViewTransition) {
    switchTheme();
    return;
  }

  // Expand from the control to the farthest corner, including on tall screens.
  const bounds = themeToggle.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty('--theme-origin', `${x}px ${y}px`);
  root.style.setProperty('--theme-radius', `${Math.ceil(radius)}px`);
  const transition = document.startViewTransition(() => {
    root.classList.add('theme-changing');
    switchTheme();
  });
  themeTransition = transition;
  // A second tap can skip the reveal before the browser captures the new theme.
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    if (themeTransition !== transition) return;
    themeTransition = undefined;
    root.classList.remove('theme-changing');
    root.style.removeProperty('--theme-origin');
    root.style.removeProperty('--theme-radius');
  });
});
preference.addEventListener('change', () => {
  if (!explicitChoice) {
    root.dataset.theme = preference.matches ? 'light' : 'dark';
    syncThemeButton();
  }
});

// Assemble the header once, using transforms so its layout stays in place.
if (siteHeader && !headerMotion.matches && window.scrollY <= 24) {
  const entrance: Animation[] = [];
  const assemble = (node: Element | null, x: number, y: number, delay: number, rotate = 0) => {
    if (!node || !node.getClientRects().length) return;
    entrance.push(
      node.animate(
        [
          { opacity: 0, transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(.96)` },
          { opacity: 1, transform: 'translate(0, 0) rotate(0deg) scale(1)' },
        ],
        { duration: 640, delay, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' },
      ),
    );
  };

  assemble(siteHeader.querySelector('.brand img'), -24, -12, 0, -12);
  assemble(siteHeader.querySelector('.brand-name'), -14, -6, 65);
  const navigation = [...siteHeader.querySelectorAll('#nav > a > span')];
  navigation.forEach((link, index) => {
    assemble(link, (index - (navigation.length - 1) / 2) * 14, -18, 110 + index * 45);
  });
  const controls = [...siteHeader.querySelectorAll('.header-controls > *')].filter(
    (control) => control.getClientRects().length > 0,
  );
  controls.forEach((control, index) => {
    const contents = control.matches('details')
      ? control.querySelectorAll('summary > *')
      : control.children;
    [...contents].forEach((content) => {
      assemble(content, 24 + index * 6, -10, 170 + index * 50);
    });
  });

  // Interaction immediately settles the entrance, keeping every control responsive.
  const settle = () => entrance.forEach((animation) => animation.cancel());
  siteHeader.addEventListener('pointerdown', settle, { once: true, capture: true });
  siteHeader.addEventListener('focusin', settle, { once: true });
  window.addEventListener('resize', settle, { once: true });
  window.addEventListener('pagehide', settle, { once: true });
  headerMotion.addEventListener('change', settle, { once: true });
  void Promise.allSettled(entrance.map((animation) => animation.finished)).then(() => {
    siteHeader.removeEventListener('pointerdown', settle, true);
    siteHeader.removeEventListener('focusin', settle);
    window.removeEventListener('resize', settle);
    window.removeEventListener('pagehide', settle);
    headerMotion.removeEventListener('change', settle);
  });
}
