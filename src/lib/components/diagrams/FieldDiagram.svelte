<script>
	let { q = 3, r = 4 } = $props();

	const W = 340, H = 190, cx = 170, cy = 100, R0 = 20;
	let rpx = $derived(28 + r * 5.5);
	let len = $derived(q === 0 ? 0 : 24 + Math.min(Math.abs(q), 10) * 4);
	let outward = $derived(q >= 0);
	const angles = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);

	function seg(a) {
		const x1 = cx + Math.cos(a) * R0, y1 = cy + Math.sin(a) * R0;
		const x2 = cx + Math.cos(a) * (R0 + len), y2 = cy + Math.sin(a) * (R0 + len);
		return outward ? { x1, y1, x2, y2 } : { x1: x2, y1: y2, x2: x1, y2: y1 };
	}
</script>

<svg viewBox="0 0 {W} {H}" class="w-full" role="img" aria-label="Medan listrik di sekitar muatan titik">
	<defs>
		<marker id="fd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
			<path d="M0 0 L10 5 L0 10 z" class="fill-neon" />
		</marker>
		<radialGradient id="fd-glow">
			<stop offset="0%" style="stop-color: var(--color-neon)" stop-opacity="0.45" />
			<stop offset="100%" style="stop-color: var(--color-neon)" stop-opacity="0" />
		</radialGradient>
	</defs>

	<!-- garis medan -->
	{#each angles as a}
		{@const s = seg(a)}
		{#if len > 0}
			<line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} class="stroke-neon" stroke-width="1.6" marker-end="url(#fd-arrow)" />
		{/if}
	{/each}

	<!-- muatan sumber -->
	<circle {cx} {cy} r="46" fill="url(#fd-glow)" />
	<circle {cx} {cy} r="16" fill="#0f3a4a" stroke-width="2" class={q < 0 ? 'stroke-violet-neon' : 'stroke-neon'} />
	<text x={cx} y={cy + 6} text-anchor="middle" font-size="20" font-weight="700" fill="#ffffff">
		{q === 0 ? '0' : q < 0 ? '−' : '+'}
	</text>

	<!-- muatan uji -->
	<line x1={cx} y1={cy - R0 + 4} x2={cx} y2={cy - rpx} class="stroke-violet-neon" stroke-dasharray="3 3" stroke-opacity="0.6" />
	<circle cx={cx} cy={cy - rpx} r="5" class="fill-violet-neon" />
	<text x={cx + 10} y={cy - rpx + 3} font-size="9" class="fill-violet-neon">Muatan uji</text>
	<text x="10" y="14" font-size="9" class="fill-neutral-400">Garis medan listrik</text>

	<text x={cx} y={H - 6} text-anchor="middle" font-size="9" class="fill-neutral-400">
		{q === 0 ? 'Tidak ada medan listrik' : `Arah medan ${outward ? 'menjauhi' : 'mendekati'} muatan`}
	</text>
</svg>
