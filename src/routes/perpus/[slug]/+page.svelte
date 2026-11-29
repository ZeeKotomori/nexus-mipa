<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageTitle from '#lib/components/PageTitle.svelte';
	import Formula from '#lib/components/Formula.svelte';
	import { contents } from '#lib/data/perpus.js';

	let { data } = $props();
	let c = $derived(contents[data.slug]);

	const tabs = ['Konsep Dasar', 'Rumus', 'Contoh Soal'];
	let tab = $state(0);
	let picked = $state(null);
	let benar = $derived(picked !== null && picked === c?.soal.latihan.answer);
</script>

<PageHeader label="Perpus" href="/perpus" />

{#if c}
	<PageTitle white={data.title} desc={c.subtitle} />

	<div class="mt-6 grid grid-cols-3 gap-2" role="tablist">
		{#each tabs as t, i}
			<button
				role="tab"
				aria-selected={tab === i}
				onclick={() => (tab = i)}
				class="rounded-xl border py-2 text-xs font-semibold transition
					{tab === i ? 'border-neon text-neon shadow-[0_0_12px_#22d3ee55]' : 'border-white/30 text-white'}"
			>
				{t}
			</button>
		{/each}
	</div>

	<p class="mt-5 text-[11px] leading-relaxed text-neutral-400">{c.intro}</p>

	{#if tab === 0}
		<ul class="mt-4 space-y-3">
			{#each c.konsep as k}
				<li class="rounded-xl border border-white/25 px-3 py-2">
					<p class="font-semibold">{k.title}</p>
					<p class="text-[11px] text-neutral-400">{k.desc}</p>
				</li>
			{/each}
		</ul>
	{:else if tab === 1}
		<ul class="mt-4 space-y-3">
			{#each c.rumus as r}
				<li class="rounded-xl border border-white/25 p-3">
					<p class="font-semibold">{r.title}</p>
					<div class="my-2"><Formula tex={r.tex} /></div>
					<p class="text-[11px] text-neutral-400">{r.desc}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-4 text-xs text-neutral-400">{c.catatan}</p>
	{:else}
		{@const s = c.soal}
		<section class="mt-4 rounded-xl border border-white/25 p-3">
			<p class="font-semibold">Contoh Soal</p>
			<span class="mt-1 inline-block rounded bg-neon/10 px-2 py-0.5 text-[10px] text-neon">{s.badge}</span>
			<p class="mt-2 text-[11px] text-neutral-400">{s.teks}</p>
		</section>

		<div class="mt-4 space-y-3 text-[11px] text-neutral-400">
			<div>
				<p class="text-sm text-white">Langkah 1 — Identifikasi besaran</p>
				{#each s.besaran as b}<p>{b}</p>{/each}
			</div>
			<p class="text-sm text-white">Langkah 2 — Pilih rumus</p>
		</div>

		<div class="mt-3 rounded-xl border border-white/25 p-3">
			<p class="font-semibold">{s.rumus.title}</p>
			<div class="my-2"><Formula tex={s.rumus.tex} /></div>
			<p class="text-[11px] text-neutral-400">{s.rumus.desc}</p>
		</div>

		<p class="mt-3 text-sm">Langkah 3 — Hitung hasil</p>
		<p class="text-[11px] text-neutral-400">{s.hitung}</p>

		<div class="mt-3 rounded-xl border border-white/25 p-3">
			<p class="font-semibold text-neon">Jawaban: {s.jawaban}</p>
			<p class="mt-1 text-[11px] text-neutral-400">{s.arti}</p>
		</div>

		<hr class="my-5 border-0 border-t border-white/20" />

		<p class="text-sm">Latihan Mandiri</p>
		<p class="mt-1 text-[11px] text-neutral-400">{s.latihan.q}</p>

		<fieldset class="mt-3 space-y-1.5 text-xs">
			{#each s.latihan.options as opt, i}
				<label class="flex cursor-pointer items-center gap-2">
					<input type="radio" name="latihan" value={i} bind:group={picked} class="size-3.5 accent-white" />
					{opt}
				</label>
			{/each}
		</fieldset>

		{#if picked !== null}
			<div class="mt-4 rounded-xl border border-white/25 p-3 text-xs">
				<p class="font-semibold {benar ? 'text-neon' : 'text-red-500'}">{benar ? 'Benar !' : 'Belum Tepat.'}</p>
				<p class="text-neutral-400">{s.latihan.pembahasan}</p>
			</div>
		{/if}
	{/if}
{:else}
	<PageTitle white={data.title} desc="Materi ini segera hadir." />
{/if}