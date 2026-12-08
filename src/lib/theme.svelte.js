import { browser } from '$app/environment';

const KEY = 'nexus-theme';

export const theme = $state({ mode: 'dark' });

/** Dipanggil sekali di +layout.svelte (onMount). */
export function initTheme() {
	if (!browser) return;
	let saved = null;
	try {
		saved = localStorage.getItem(KEY);
	} catch {
		/* storage diblokir: pakai default */
	}
	theme.mode = saved === 'light' ? 'light' : 'dark';
	document.documentElement.dataset.theme = theme.mode;
}

export function setTheme(mode) {
	theme.mode = mode;
	if (!browser) return;
	document.documentElement.dataset.theme = mode;
	try {
		localStorage.setItem(KEY, mode);
	} catch {
		/* abaikan */
	}
}

export const toggleTheme = () => setTheme(theme.mode === 'dark' ? 'light' : 'dark');
