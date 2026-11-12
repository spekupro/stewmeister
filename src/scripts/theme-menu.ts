import { THEME_STORAGE_KEY } from '../data/themes';

function storeTheme(id: string): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, id);
  } catch {}
}

function markActive(options: HTMLButtonElement[], id: string): void {
  options.forEach((option) => option.setAttribute('aria-checked', String(option.dataset.themeId === id)));
}

function setOpen(toggle: HTMLButtonElement, panel: HTMLElement, open: boolean): void {
  toggle.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}

function selectTheme(id: string, options: HTMLButtonElement[]): void {
  document.documentElement.dataset.theme = id;
  storeTheme(id);
  markActive(options, id);
}

function initThemeMenu(root: HTMLElement): void {
  const toggle = root.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const panel = root.querySelector<HTMLElement>('[data-theme-panel]');
  if (!toggle || !panel) return;

  const options = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-theme-id]'));
  markActive(options, document.documentElement.dataset.theme ?? '');

  toggle.addEventListener('click', () => setOpen(toggle, panel, toggle.getAttribute('aria-expanded') !== 'true'));

  options.forEach((option) =>
    option.addEventListener('click', () => {
      const id = option.dataset.themeId;
      if (!id) return;
      selectTheme(id, options);
      setOpen(toggle, panel, false);
    }),
  );

  document.addEventListener('click', (event) => {
    if (event.target instanceof Node && !root.contains(event.target)) setOpen(toggle, panel, false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(toggle, panel, false);
  });
}

document.querySelectorAll<HTMLElement>('[data-theme-menu]').forEach(initThemeMenu);
