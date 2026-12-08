<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import { theme, setTheme } from '#lib/theme.svelte.js';

	let dark = $derived(theme.mode === 'dark');
</script>

<PageHeader label="Mode Gelap" href="/pengaturan" info={false} />

<div class="mt-6 rounded-2xl border border-white/20 px-4">
	<div class="flex items-center gap-4 py-4">
		<div class="flex-1">
			<p class="text-sm">Mode Gelap</p>
			<p class="mt-0.5 text-xs text-neutral-400">{dark ? 'Tema gelap aktif' : 'Tema terang aktif'}</p>
		</div>
		<button
			role="switch"
			aria-checked={dark}
			aria-label="Mode Gelap"
			onclick={() => setTheme(dark ? 'light' : 'dark')}
			class="relative h-6 w-11 shrink-0 rounded-full transition {dark ? 'bg-neon' : 'bg-white/20'}"
		>
			<span class="absolute top-0.5 left-0.5 size-5 rounded-full bg-[#ffffff] transition-transform {dark ? 'translate-x-5' : ''}"></span>
		</button>
	</div>
</div>