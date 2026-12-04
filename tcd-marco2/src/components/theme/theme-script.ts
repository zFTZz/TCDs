export const THEME_STORAGE_KEY = "theme";

/** Script inline executado no <head> antes da pintura: aplica o tema salvo e evita o flash (FOUC). */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})()`;
