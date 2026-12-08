<script>
	import {
		Atom,
		Menu,
		ChevronRight,
		Orbit,
		AudioWaveform,
		Zap,
		ArrowUpRight,
		ArrowLeft
	} from '@lucide/svelte';
	import TrajectoryChart from '#lib/components/TrajectoryChart.svelte';
	import SettingsList from '#lib/components/SettingsList.svelte';
	import Dots from '#lib/components/Dots.svelte';

	let menuOpen = $state(false);

	const topics = [
		{ title: 'Gerak', desc: 'Gerak dan Lintasan Benda', icon: Orbit, href: '/topik/gerak' },
		{ title: 'Gelombang Mekanika', desc: 'Gelombang dan Getaran', icon: AudioWaveform, href: '/perpus/gelombang' },
		{ title: 'Hukum Newton', desc: 'Energi dan Transformasinya', icon: Zap, href: '/perpus/dinamika' }
	];
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<header class="flex items-center justify-between">
	<div class="flex items-center gap-3">
		<div class="grid size-11 place-items-center rounded-xl bg-neon text-black">
			<Atom class="size-7" />
		</div>
		<div class="leading-tight">
			<p class="text-lg font-bold">NEXUS MIPA</p>
			<p class="text-sm tracking-wide text-neutral-400">SCIENCE EXPLORATION</p>
		</div>
	</div>
	<button aria-label="Menu" onclick={() => (menuOpen = true)}><Menu class="size-9" /></button>
</header>

<section class="mt-8">
	<div class="flex items-start justify-between">
		<h1 class="text-4xl font-bold">Explore the <span class="text-neon">unseen</span></h1>
		<Dots />
	</div>
	<p class="mt-2 text-neutral-400">Temukan konsep sains di balik dunia yang kamu lihat</p>
</section>

<div class="mt-6 rounded-2xl border border-white/20 p-3">
	<TrajectoryChart v={20} angle={45} />
</div>

<a
	href="/lab"
	class="mt-6 flex items-center justify-center gap-2 rounded-full bg-neon py-3 text-sm font-medium text-black shadow-[0_0_25px_#22d3ee80]"
>
	Masuk Simulasi <ArrowUpRight class="size-4" />
</a>

<h2 class="mt-8 text-2xl font-semibold">Jelajahi Topik</h2>
<p class="mt-1 text-xs text-neutral-400">Pilih konsep yang ingin Kamu pahami</p>

<ul class="mt-4 space-y-4">
	{#each topics as { title, desc, icon: Icon, href }}
		<li>
			<a {href} class="flex items-center gap-4 rounded-xl border border-white/20 p-3">
				<div class="grid size-12 place-items-center rounded-lg bg-neon/10 text-neon">
					<Icon class="size-8" strokeWidth={1.5} />
				</div>
				<div class="flex-1">
					<p class="font-semibold">{title}</p>
					<p class="text-xs text-neutral-400">{desc}</p>
				</div>
				<ChevronRight class="text-neon" />
			</a>
		</li>
	{/each}
</ul>

{#if menuOpen}
	<div class="fixed inset-0 z-20 mx-auto flex justify-end md:max-w-md">
		<button
			class="absolute inset-0 bg-black/40 backdrop-blur-sm"
			aria-label="Tutup menu"
			onclick={() => (menuOpen = false)}
		></button>
		<aside class="relative h-full w-[70%] overflow-y-auto bg-surface px-5 pt-6 pb-10 shadow-2xl">
			<button onclick={() => (menuOpen = false)} class="flex items-center gap-2 text-lg text-neon">
				<ArrowLeft class="size-7" /> Pengaturan
			</button>
			<SettingsList />
		</aside>
	</div>
{/if}