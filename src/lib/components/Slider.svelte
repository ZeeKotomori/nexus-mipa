<script>
	let { label, value = $bindable(), min, max, step = 1, unit = '', accent = 'neon', display } = $props();

	const id = $props.id();
	let pct = $derived(((value - min) / (max - min)) * 100);
	let shown = $derived(display ? display(value) : `${value} ${unit}`.trim());
</script>

<div class="mt-4">
	<div class="flex items-end justify-between text-sm">
		<label for={id} class="text-neutral-300">{label}</label>
		<output for={id} class="text-base font-medium">{shown}</output>
	</div>
	<input
		{id}
		type="range"
		{min}
		{max}
		{step}
		bind:value
		class="range mt-2"
		style="--fill: var(--color-{accent === 'violet' ? 'violet-neon' : 'neon'}); --pct: {pct}%"
	/>
</div>
