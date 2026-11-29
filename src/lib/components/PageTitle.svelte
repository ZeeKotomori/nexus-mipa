<script>
	import Dots from './Dots.svelte';
	let { white, accent = '', desc } = $props();
</script>

<div class="mt-8">
	<div class="flex items-start justify-between">
		<h1 class="text-4xl font-bold">{white} <span class="text-neon">{accent}</span></h1>
		<Dots />
	</div>
	<p class="mt-2 text-neutral-400">{desc}</p>
</div>