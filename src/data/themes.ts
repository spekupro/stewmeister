import type { Theme } from '../interfaces/theme';

export const THEME_STORAGE_KEY = 'stewmeister-theme';

export const DEFAULT_THEME_ID = 'deep-blue';

export const THEMES: readonly Theme[] = [
  { id: 'midnight', label: 'Midnight', swatches: ['#0a0e1a', '#1f6bff', '#ffa45c'] },
  { id: 'deep-blue', label: 'Deep blue', swatches: ['#0b1c6e', '#ffffff', '#ff77bc'] },
  { id: 'seal', label: 'Seal & navy', swatches: ['#0a1838', '#4f7191', '#ef3f73'] },
  { id: 'plum', label: 'Plum', swatches: ['#160d24', '#7a4dff', '#c6f24e'] },
  { id: 'ivory', label: 'Ivory', swatches: ['#f7f4ec', '#17573a', '#ff7a2f'] },
];
