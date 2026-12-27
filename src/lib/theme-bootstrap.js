/**
 * Runs inline at the start of <body>, before first paint, so a stored theme never flashes.
 * Without a stored choice the CSS follows the operating system by itself.
 *
 * It is a string because astro.config.mjs hashes these exact bytes for the CSP.
 * The other half of the contract (writing the choice) is in ThemeToggle.astro.
 */
export const themeBootstrap =
  "try{const t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}";
