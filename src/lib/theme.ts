export type Theme = 'dark' | 'light';

export const THEME_KEY = 'lf-theme';
export const INTRO_KEY = 'lf-intro';

/**
 * Runs in <head> before first paint:
 * - applies the saved theme (dark is the default, so nothing flashes);
 * - marks the intro as skipped when it was already seen this session, when a
 *   video link was opened directly (/work/…) or when motion is reduced.
 */
export const headScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}try{if(sessionStorage.getItem("${INTRO_KEY}")==="1"||location.pathname.indexOf("/work/")===0||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="skip"}catch(e){}})()`;

export const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export function writeTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable: theme still applies for this visit */
  }
}
