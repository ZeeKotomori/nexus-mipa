<script>
	import { Search, ChevronRight } from '@lucide/svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageTitle from '#lib/components/PageTitle.svelte';
	import { subjects } from '#lib/data/perpus.js';

	let q = $state('');
	let list = $derived(subjects.filter((s) => s.title.toLowerCase().includes(q.trim().toLowerCase())));
</script>

<PageHeader label="Perpus" />
<PageTitle white="Perpus" desc="Koleksi materi, rumus, dan referensi untuk mendukung belajarmu" />

<label class="mt-6 flex items-center gap-2 rounded-xl border border-white/40 px-3 py-2.5 shadow-[0_0_15px_color-mix(in_oklab,var(--color-neon)_20%,transparent)] focus-within:border-neon">
	<Search class="size-4 text-neutral-300" />
	<input bind:value={q} placeholder="Cari materi..." class="w-full bg-transparent text-sm outline-none placeholder:text-neutral-300" />
</label>

<ul class="mt-6 space-y-4">
	{#each list as { slug, title, desc, icon: Icon }}
		<li>
			<a href="/perpus/{slug}" class="flex items-center gap-4 rounded-xl border border-white/20 p-3">
				<span class="grid size-12 shrink-0 place-items-center rounded-lg bg-neon/10 text-neon">
					<Icon class="size-7" strokeWidth={1.5} />
				</span>
				<span class="flex-1">
					<span class="block font-semibold">{title}</span>
					<span class="block text-xs text-neutral-400">{desc}</span>
				</span>
				<ChevronRight class="shrink-0 text-neon" />
			</a>
		</li>
	{:else}
		<li class="text-center text-sm text-neutral-400">Materi tidak ditemukan.</li>
	{/each}
</ul>