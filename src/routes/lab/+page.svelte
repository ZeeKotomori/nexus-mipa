<script>
	import { ArrowLeft, Info, Clock, ArrowLeftRight, TrendingUp, Weight, RotateCcw } from '@lucide/svelte';
	import TrajectoryChart from '#lib/components/TrajectoryChart.svelte';
	import { G, stats } from '#lib/physics.js';

	let v = $state(20);
	let angle = $state(45);

	let s = $derived(stats(v, angle));
	let changed = $derived(v !== 20 || angle !== 45);
	const fmt = (n, d = 1) => n.toFixed(d).replace('.', ',');

	const reset = () => {
		v = 20;
		angle = 45;
	};
</script>

<header class="flex items-center justify-between text-neon">
	<a href="/" class="flex items-center gap-2 text-lg"><ArrowLeft /> Simulasi</a>
	<Info />
</header>

<h1 class="mt-8 text-4xl font-bold">Gerak <span class="text-neon">Parabola</span></h1>
<p class="mt-2 text-neutral-400">Eksplorasi bagaimana sudut dan kecepatan memengaruhi lintasan benda</p>

<div class="mt-6 rounded-2xl border border-white/20 p-3">
	<TrajectoryChart {v} {angle} showGhost={angle !== 45} />
</div>

<section class="mt-5 rounded-2xl border border-white/20 p-5">
	<h2 class="text-lg font-semibold text-neon">Parameter Gerak</h2>

	<div class="mt-4 flex items-end justify-between text-sm">
		<label for="v">Kecepatan Awal (Vo)</label>
		<output class="text-base">{v} m/s</output>
	</div>
	<input id="v" type="range" min="5" max="40" step="1" bind:value={v} class="range mt-2"
		style="--fill:#22d3ee; --pct:{((v - 5) / 35) * 100}%" />

	<div class="mt-4 flex items-end justify-between text-sm">
		<label for="a">Sudut Peluncuran (θ)</label>
		<output class="text-base">{angle}°</output>
	</div>
	<input id="a" type="range" min="0" max="90" step="1" bind:value={angle} class="range mt-2"
		style="--fill:#a855f7; --pct:{(angle / 90) * 100}%" />
</section>

<section class="mt-5 grid grid-cols-2 gap-y-6 rounded-2xl border border-white/20 p-5 text-xs">
	{#each [
		{ icon: Clock, label: 'Waktu Tempuh', val: `${fmt(s.time, 2)} s` },
		{ icon: ArrowLeftRight, label: 'Jarak Horizontal', val: `${fmt(s.range)} m` },
		{ icon: TrendingUp, label: 'Tinggi Maksimum', val: `${fmt(s.height)} m` },
		{ icon: Weight, label: 'Percepatan Gravitasi', val: `${fmt(G)} m/s²` }
	] as { icon: Icon, label, val }}
		<div class="flex items-start gap-3">
			<Icon class="size-9 shrink-0 text-neon drop-shadow-[0_0_6px_#22d3ee]" strokeWidth={1.3} />
			<div>
				<p class="text-neon">{label}</p>
				<p class="mt-1 text-sm">{val}</p>
			</div>
		</div>
	{/each}
</section>

{#if changed}
	<button onclick={reset}
		class="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-neon py-3 font-medium text-black shadow-[0_0_25px_#22d3ee80]">
		Ulang <RotateCcw class="size-5" />
	</button>
{/if}