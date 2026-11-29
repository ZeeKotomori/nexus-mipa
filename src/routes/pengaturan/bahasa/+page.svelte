<script>
	import { Check } from '@lucide/svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';

	const languages = ['Bahasa Indonesia', 'English'];
	let selected = $state('Bahasa Indonesia');
</script>

<PageHeader label="Bahasa" href="/pengaturan" info={false} />

<ul class="mt-6 rounded-2xl border border-white/20 px-4">
	{#each languages as lang, i}
		{#if i > 0}
			<li aria-hidden="true" class="h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"></li>
		{/if}
		<li>
			<button onclick={() => (selected = lang)} class="flex w-full items-center justify-between py-4 text-sm">
				<span class={selected === lang ? 'text-neon' : ''}>{lang}</span>
				{#if selected === lang}<Check class="size-5 text-neon" />{/if}
			</button>
		</li>
	{/each}
</ul>