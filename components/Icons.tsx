const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true } as const;

export const ArrowRight = () => (
  <svg {...base}><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
);
export const ArrowLeft = () => (
  <svg {...base}><path d="M20 12H4m6-6-6 6 6 6" /></svg>
);
export const Plus = () => (
  <svg {...base}><path d="M12 5v14M5 12h14" /></svg>
);
export const Close = () => (
  <svg {...base} strokeWidth={1.8}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Search = () => (
  <svg {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
);
export const GridIcon = () => (
  <svg {...base}><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></svg>
);
export const ListIcon = () => (
  <svg {...base}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
);
export const Upload = () => (
  <svg {...base} strokeWidth={1.5}><path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4" /></svg>
);
export const WhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24ZM9.11 7.42c-.17 0-.45.06-.69.32-.24.26-.92.9-.92 2.2s.94 2.56 1.08 2.75c.14.18 1.85 2.81 4.46 3.94 2.18.94 2.62.75 3.09.71.47-.04 1.52-.62 1.74-1.24.22-.62.22-1.15.15-1.26-.07-.11-.25-.17-.51-.3-.26-.13-1.53-.76-1.77-.84-.24-.08-.41-.12-.58.14-.17.26-.66.83-.81 1-.15.17-.3.19-.56.06-.26-.13-1.1-.4-2.1-1.29-.78-.7-1.31-1.56-1.46-1.82-.15-.26-.02-.4.11-.53.12-.12.26-.3.4-.46.14-.16.19-.27.28-.45.09-.18.04-.33-.02-.46-.06-.13-.54-1.31-.74-1.8-.2-.49-.4-.42-.55-.43l-.47-.01Z" />
  </svg>
);
