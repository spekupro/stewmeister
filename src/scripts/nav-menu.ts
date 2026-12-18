function setOpen(toggle: HTMLButtonElement, links: HTMLElement, open: boolean): void {
  toggle.setAttribute('aria-expanded', String(open));
  links.toggleAttribute('data-open', open);
}

function initNavMenu(root: HTMLElement): void {
  const toggle = root.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const links = root.querySelector<HTMLElement>('[data-nav-links]');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => setOpen(toggle, links, toggle.getAttribute('aria-expanded') !== 'true'));

  links.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) setOpen(toggle, links, false);
  });

  document.addEventListener('click', (event) => {
    if (event.target instanceof Node && !root.contains(event.target)) setOpen(toggle, links, false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(toggle, links, false);
  });
}

document.querySelectorAll<HTMLElement>('[data-nav]').forEach(initNavMenu);
