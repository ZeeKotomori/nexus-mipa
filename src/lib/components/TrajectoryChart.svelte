<script>
	import { stats, trajectory } from '#lib/physics.js';

	let { v = 20, angle = 45, axes = false } = $props();

	const REF = { v: 20, angle: 45 };
	const ref = stats(REF.v, REF.angle);

	const W = 340, H = 170;
	const pad = { l: 28, r: 28, t: 34, b: 30 };
	const pw = W - pad.l - pad.r;
	const ph = H - pad.t - pad.b;
	const baseY = H - pad.b;

	let changed = $derived(v !== REF.v || angle !== REF.angle);
	let cur = $derived(stats(v, angle));
	let xMax = $derived(Math.max(cur.range, ref.range));
	let yMax = $derived(Math.max(cur.height, ref.height));

	const sx = (x) => pad.l + (x / xMax) * pw;
	const sy = (y) => baseY - (y / yMax) * ph;
	const toPath = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x)},${sy(y)}`).join(' ');

	let refPath = $derived(toPath(trajectory(REF.v, REF.angle)));
	let curPath = $derived(toPath(trajectory(v, angle)));
	let apex = $derived([sx(cur.range / 2), sy(cur.height)]);

	const fmt = (n) => n.toFixed(1).replace('.', ',');
	const vLines = Array.from({ length: 9 }, (_, i) => pad.l + (i * pw) / 8);
	const hLines = Array.from({ length: 6 }, (_, i) => pad.t + (i * ph) / 5);
</script>

<svg viewBox="0 0 {W} {H}" class="w-full" role="img" aria-label="Grafik lintasan gerak parabola">
	<!-- grid -->
	<g class="stroke-neon" stroke-width="0.7" style="stroke-opacity: var(--grid-op)">
		{#each vLines as x}<line x1={x} x2={x} y1={pad.t} y2={baseY} />{/each}
		{#each hLines as y}<line x1={pad.l} x2={W - pad.r} y1={y} y2={y} />{/each}
	</g>

	<!-- tanah -->
	<line x1={pad.l - 10} x2={W - pad.r + 10} y1={baseY} y2={baseY} class="stroke-violet-neon" stroke-width="3" />

	{#if axes}
		<line x1={pad.l} x2={pad.l} y1={pad.t - 12} y2={baseY} class="stroke-violet-neon" stroke-width="2.5" />
		<text x={pad.l - 12} y={pad.t - 14} font-size="8" class="fill-white">Y</text>
		<text x={W - pad.r + 16} y={baseY + 3} font-size="8" class="fill-white">X</text>
	{/if}

	<!-- lintasan acuan (45°, 20 m/s) -->
	<path d={refPath} fill="none" class="stroke-neon" stroke-width="2" />

	<!-- lintasan saat ini -->
	{#if changed}
		<path d={curPath} fill="none" class="stroke-white" stroke-width="1.8" stroke-dasharray="6 4" />
	{/if}

	<!-- titik dan label -->
	<g font-size="8" text-anchor="middle" class="fill-white">
		<circle cx={sx(0)} cy={baseY} r="3.5" class="fill-neon" />
		<text x={sx(0)} y={baseY - 8}>Titik Awal</text>

		<circle cx={sx(cur.range)} cy={baseY} r="3.5" class="fill-white" />
		<text x={sx(cur.range)} y={baseY - 8}>Titik Akhir</text>

		<circle cx={apex[0]} cy={apex[1]} r="3.5" class="fill-violet-neon" />
		<text x={apex[0]} y={apex[1] - 7}>Puncak</text>

		<g class="fill-neutral-400">
			<text x={sx(0)} y={baseY + 14}>0</text>
			<text x={sx(cur.range)} y={baseY + 14}>{fmt(cur.range)}</text>
			{#if changed}
				<circle cx={sx(ref.range)} cy={baseY} r="3" class="fill-neon" />
				<text x={sx(ref.range)} y={baseY + 14}>{fmt(ref.range)}</text>
			{/if}
		</g>
	</g>
</svg>