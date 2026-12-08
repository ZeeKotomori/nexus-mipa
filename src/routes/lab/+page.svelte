<script>
	import { Clock, ArrowLeftRight, TrendingUp, Weight, RotateCcw } from '@lucide/svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageTitle from '#lib/components/PageTitle.svelte';
	import LabSwitcher from '#lib/components/LabSwitcher.svelte';
	import Slider from '#lib/components/Slider.svelte';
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

<PageHeader label="Simulasi" />
<PageTitle
	white="Gerak"
	accent="Parabola"
	desc="Eksplorasi bagaimana sudut dan kecepatan memengaruhi lintasan benda"
/>
<LabSwitcher />

<div class="mt-5 rounded-2xl border border-white/20 p-3">
	<TrajectoryChart {v} {angle} />
</div>

<section class="mt-5 rounded-2xl border border-white/20 p-5">
	<h2 class="text-lg font-semibold text-neon">Parameter Gerak</h2>
	<Slider label="Kecepatan Awal (Vo)" bind:value={v} min={5} max={40} unit="m/s" />
	<Slider label="Sudut Peluncuran (θ)" bind:value={angle} min={0} max={90} unit="°" accent="violet" />
</section>

<section class="mt-5 grid grid-cols-2 gap-y-6 rounded-2xl border border-white/20 p-5 text-xs">
	{#each [
		{ icon: Clock, label: 'Waktu Tempuh', val: `${fmt(s.time, 2)} s` },
		{ icon: ArrowLeftRight, label: 'Jarak Horizontal', val: `${fmt(s.range)} m` },
		{ icon: TrendingUp, label: 'Tinggi Maksimum', val: `${fmt(s.height)} m` },
		{ icon: Weight, label: 'Percepatan Gravitasi', val: `${fmt(G)} m/s²` }
	] as { icon: Icon, label, val }}
		<div class="flex items-start gap-3">
			<Icon class="size-9 shrink-0 text-neon drop-shadow-[0_0_6px_var(--color-neon)]" strokeWidth={1.3} />
			<div>
				<p class="text-neon">{label}</p>
				<p class="mt-1 text-sm">{val}</p>
			</div>
		</div>
	{/each}
</section>

{#if changed}
	<button
		onclick={reset}
		class="glow mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-neon py-3 font-medium text-black"
	>
		Ulang <RotateCcw class="size-5" />
	</button>
{/if}