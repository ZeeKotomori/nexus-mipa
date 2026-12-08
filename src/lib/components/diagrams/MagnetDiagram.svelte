<script>
	let { B = 0.5, I = 4, L = 0.5 } = $props();

	const F_MAX = 10; // B=2 T, I=10 A, L=0.5 m
	let F = $derived(B * I * L);
	let arrow = $derived(14 + Math.min(F / F_MAX, 1) * 64);

	const rows = [25, 55, 125, 155];
	const marks = [];
	for (const y of [40, 70, 110, 140]) for (const x of [50, 110, 170, 230, 290]) marks.push([x, y]);
</script>

<svg viewBox="0 0 340 195" class="w-full" role="img" aria-label="Gaya magnet pada kawat berarus dalam medan magnet">
	<defs>
		<marker id="mg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
			<path d="M0 0 L10 5 L0 10 z" class="fill-violet-neon" />
		</marker>
		<marker id="mg-arrow-i" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
			<path d="M0 0 L10 5 L0 10 z" class="fill-neon" />
		</marker>
	</defs>

	{#each rows as y}
		<line x1="20" y1={y} x2="320" y2={y} class="stroke-neon" stroke-opacity="0.6" stroke-dasharray="4 4" />
	{/each}
	{#each marks as [x, y]}
		<text {x} {y} text-anchor="middle" font-size="11" class="fill-neon">×</text>
	{/each}
	<text x="10" y="20" font-size="9" class="fill-neon">B</text>

	<!-- kawat -->
	<line x1="40" y1="90" x2="300" y2="90" class="stroke-neon" stroke-width="6" stroke-linecap="round" />

	<!-- arah arus -->
	<line x1="230" y1="104" x2="275" y2="104" class="stroke-neon" stroke-width="1.5" marker-end="url(#mg-arrow-i)" />
	<text x="252" y="116" text-anchor="middle" font-size="9" class="fill-neon">I</text>

	<!-- gaya magnet -->
	<line x1="170" y1="85" x2="170" y2={85 - arrow} class="stroke-violet-neon" stroke-width="3" marker-end="url(#mg-arrow)" />
	<text x="180" y={85 - arrow + 8} font-size="10" class="fill-violet-neon">F</text>

	<text x="170" y="176" text-anchor="middle" font-size="8.5" class="fill-neutral-400">× = medan magnet masuk bidang</text>
	<text x="170" y="188" text-anchor="middle" font-size="8.5" class="fill-neutral-400">Ilustrasi arah gaya pada kawat</text>
</svg>
