<script>
	import { ArrowLeft, CircleAlert } from '@lucide/svelte';
	let { label, href = '/', info = true } = $props();
</script>

<header class="flex items-center justify-between text-neon">
	<a {href} class="flex items-center gap-2 text-lg"><ArrowLeft class="size-7" /> {label}</a>
	{#if info}
		<a href="/notifikasi" aria-label="Notifikasi"><CircleAlert class="size-6" /></a>
	{/if}
</header>