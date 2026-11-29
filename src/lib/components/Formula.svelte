<script>
	import katex from 'katex';
	import 'katex/dist/katex.min.css';

	let { tex, boxed = true } = $props();
	let html = $derived(katex.renderToString(tex, { throwOnError: false }));
</script>

<div class="text-center text-neon {boxed ? 'rounded-lg bg-neon/10 px-4 py-2 text-2xl' : 'text-lg'}">
	{@html html}
</div>