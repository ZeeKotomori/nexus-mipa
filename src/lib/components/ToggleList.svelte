<script>
	let { items = $bindable() } = $props();
</script>

<ul class="mt-6 rounded-2xl border border-white/20 px-4">
	{#each items as item, i}
		{#if i > 0}
			<li aria-hidden="true" class="h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"></li>
		{/if}
		<li class="flex items-center gap-4 py-4">
			<div class="flex-1">
				<p class="text-sm">{item.label}</p>
				{#if item.desc}<p class="mt-0.5 text-xs text-neutral-400">{item.desc}</p>{/if}
			</div>
			<button
				role="switch"
				aria-checked={item.on}
				aria-label={item.label}
				onclick={() => (item.on = !item.on)}
				class="relative h-6 w-11 shrink-0 rounded-full transition {item.on ? 'bg-neon' : 'bg-white/20'}"
			>
				<span
					class="absolute top-0.5 left-0.5 size-5 rounded-full bg-white transition-transform {item.on ? 'translate-x-5' : ''}"
				></span>
			</button>
		</li>
	{/each}
</ul>