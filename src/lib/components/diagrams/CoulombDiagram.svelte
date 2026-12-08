<script>
	import { coulombForce } from '#lib/electro.js';

	let { q1 = 3, q2 = -3, d = 4 } = $props();

	const W = 340, H = 190, cy = 80, x1 = 60;
	let x2 = $derived(x1 + 40 + d * 19);
	let F = $derived(coulombForce(q1, q2, d));
	let attract = $derived(q1 * q2 < 0);
	let len = $derived(F === 0 ? 0 : 12 + 24 * Math.min(1, Math.log10(F + 1) / 4));
	let dir1 = $derived(attract ? 1 : -1);
	let dir2 = $derived(-dir1);

	const rad = (q) => 11 + Math.min(Math.abs(q), 10) * 0.7;
	const symbol = (q) => (q === 0 ? '0' : q < 0 ? '−' : '+');
	const sg = (q) => (q > 0 ? `+${q}` : `${q}`);

	let charges = $derived([
		{ x: x1, q: q1, n: 'q₁' },
		{ x: x2, q: q2, n: 'q₂' }
	]);
</script>

<svg viewBox="0 0 {W} {H}" class="w-full" role="img" aria-label="Gaya Coulomb antara dua muatan">
	<defs>
		<marker id="cl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
			<path d="M0 0 L10 5 L0 10 z" class="fill-violet-neon" />
		</marker>
	</defs>

	<!-- garis penghubung -->
	<line x1={x1 + rad(q1)} y1={cy} x2={x2 - rad(q2)} y2={cy} class="stroke-neutral-400" stroke-dasharray="4 4" />

	<!-- muatan -->
	{#each charges as c}
		<circle cx={c.x} cy={cy} r={rad(c.q)} fill="#0f3a4a" stroke-width="2" class={c.q < 0 ? 'stroke-violet-neon' : 'stroke-neon'} />
		<text x={c.x} y={cy + 6} text-anchor="middle" font-size="18" font-weight="700" fill="#ffffff">{symbol(c.q)}</text>
		<text x={c.x} y={cy - rad(c.q) - 10} text-anchor="middle" font-size="9" class={c.q < 0 ? 'fill-violet-neon' : 'fill-neon'}>
			{c.n} = {sg(c.q)} µC
		</text>
	{/each}

	<!-- panah gaya -->
	{#if len > 0}
		<line x1={x1} y1={cy + 34} x2={x1 + dir1 * len} y2={cy + 34} class="stroke-violet-neon" stroke-width="2.5" marker-end="url(#cl-arrow)" />
		<line x1={x2} y1={cy + 34} x2={x2 + dir2 * len} y2={cy + 34} class="stroke-violet-neon" stroke-width="2.5" marker-end="url(#cl-arrow)" />
		<text x={x1 + (dir1 * len) / 2} y={cy + 28} text-anchor="middle" font-size="9" class="fill-violet-neon">F</text>
		<text x={x2 + (dir2 * len) / 2} y={cy + 28} text-anchor="middle" font-size="9" class="fill-violet-neon">F</text>
	{/if}

	<!-- jarak r -->
	<g class="stroke-neutral-400" stroke-width="1.2">
		<line x1={x1} y1={cy + 70} x2={x2} y2={cy + 70} />
		<line x1={x1} y1={cy + 65} x2={x1} y2={cy + 75} />
		<line x1={x2} y1={cy + 65} x2={x2} y2={cy + 75} />
	</g>
	<text x={(x1 + x2) / 2} y={cy + 88} text-anchor="middle" font-size="9" class="fill-neutral-400">r = {d} cm</text>
</svg>