<script>
	let { c1 = 3, c2 = 3, v = 12 } = $props();
</script>

<svg viewBox="0 0 340 190" class="w-full" role="img" aria-label="Dua kapasitor tersusun seri dengan sumber tegangan">
	<g class="stroke-neon" stroke-width="2" fill="none" stroke-linecap="round">
		<!-- kawat -->
		<path d="M60 60 H122 M134 60 H206 M218 60 H280 V140 H60 V98 M60 90 V60" />
		<!-- kapasitor 1 -->
		<path d="M126 46 V74 M134 46 V74" stroke-width="3" />
		<!-- kapasitor 2 -->
		<path d="M210 46 V74 M218 46 V74" stroke-width="3" />
		<!-- baterai -->
		<path d="M48 90 H72" stroke-width="3" />
		<path d="M54 98 H66" stroke-width="3" />
	</g>

	<text x="172" y="26" text-anchor="middle" font-size="9" class="fill-neon">Kapasitor tersusun</text>
	<text x="172" y="37" text-anchor="middle" font-size="9" class="fill-neon">berurutan</text>

	<text x="130" y="92" text-anchor="middle" font-size="9" class="fill-white">C₁ = {c1} µF</text>
	<text x="214" y="92" text-anchor="middle" font-size="9" class="fill-white">C₂ = {c2} µF</text>

	<text x="40" y="96" text-anchor="end" font-size="9" class="fill-violet-neon">{v} V</text>
	<text x="74" y="88" font-size="9" class="fill-neutral-400">+</text>
	<text x="74" y="106" font-size="9" class="fill-neutral-400">−</text>

	<text x="170" y="168" text-anchor="middle" font-size="9" class="fill-neutral-400">Sumber tegangan</text>
</svg>
