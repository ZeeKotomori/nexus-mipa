<script>
	import { stats, trajectory } from '#lib/physics.js';

	let { v = 20, angle = 45 } = $props();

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
	<g stroke="#22d3ee" stroke-opacity="0.18" stroke-width="0.6">
		{#each vLines as x}<line x1={x} x2={x} y1={pad.t} y2={baseY} />{/each}
		{#each hLines as y}<line x1={pad.l} x2={W - pad.r} y1={y} y2={y} />{/each}
	</g>

	<line x1={pad.l - 10} x2={W - pad.r + 10} y1={baseY} y2={baseY} stroke="#a855f7" stroke-width="3" />

	<!-- acuan -->
	<path d={refPath} fill="none" stroke="#22d3ee" stroke-width="1.5" />
	<!-- lintasan saat ini -->
	{#if changed}
		<path d={curPath} fill="none" stroke="white" stroke-width="1.5" stroke-dasharray="6 4" />
	{/if}

	<g font-size="8" fill="white" text-anchor="middle">
		<circle cx={sx(0)} cy={baseY} r="3.5" fill="#22d3ee" />
		<text x={sx(0)} y={baseY - 8}>Titik Awal</text>

		<circle cx={sx(cur.range)} cy={baseY} r="3.5" fill="white" />
		<text x={sx(cur.range)} y={baseY - 8}>Titik Akhir</text>

		<circle cx={apex[0]} cy={apex[1]} r="3.5" fill="#a855f7" />
		<text x={apex[0]} y={apex[1] - 7}>Puncak</text>

		<g fill="#9ca3af">
			<text x={sx(0)} y={baseY + 14}>0</text>
			<text x={sx(cur.range)} y={baseY + 14}>{fmt(cur.range)}</text>
			{#if changed}
				<circle cx={sx(ref.range)} cy={baseY} r="3" fill="#22d3ee" />
				<text x={sx(ref.range)} y={baseY + 14}>{fmt(ref.range)}</text>
			{/if}
		</g>
	</g>
</svg>