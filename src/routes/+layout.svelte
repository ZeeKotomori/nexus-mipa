<script>
	import './layout.css';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import BottomNav from '#lib/components/BottomNav.svelte';
	import { initTheme } from '#lib/theme.svelte.js';

	let { children } = $props();

	onMount(initTheme);

	let hideNav = $derived(['/notifikasi', '/pengaturan'].some((p) => page.url.pathname.startsWith(p)));
</script>

<svelte:head><title>Nexus MIPA</title></svelte:head>

<div class="mx-auto min-h-dvh bg-surface px-6 pt-6 md:max-w-md {hideNav ? 'pb-10' : 'pb-28'}">
	{@render children()}
</div>
{#if !hideNav}<BottomNav />{/if}