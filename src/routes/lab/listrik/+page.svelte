<script>
	import { RotateCcw } from '@lucide/svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageTitle from '#lib/components/PageTitle.svelte';
	import LabSwitcher from '#lib/components/LabSwitcher.svelte';
	import Slider from '#lib/components/Slider.svelte';
	import CoulombDiagram from '#lib/components/diagrams/CoulombDiagram.svelte';
	import FieldDiagram from '#lib/components/diagrams/FieldDiagram.svelte';
	import CapacitorDiagram from '#lib/components/diagrams/CapacitorDiagram.svelte';
	import MagnetDiagram from '#lib/components/diagrams/MagnetDiagram.svelte';
	import { coulombForce, fieldStrength, seriesC, magneticForce, sci, num } from '#lib/electro.js';

	const modes = [
		{ key: 'coulomb', label: 'Gaya Coulomb', title: 'Listrik statis', panel: 'Parameter Gaya Coulomb',
			desc: 'Eksplorasi bagaimana muatan dan jarak memengaruhi gaya listrik' },
		{ key: 'medan', label: 'Medan Listrik', title: 'Listrik statis', panel: 'Parameter Medan Listrik',
			desc: 'Eksplorasi bagaimana muatan dan jarak memengaruhi kuat medan listrik' },
		{ key: 'kapasitor', label: 'Kapasitor', title: 'Listrik statis', panel: 'Parameter Rangkaian',
			desc: 'Eksplorasi bagaimana kapasitansi dan tegangan memengaruhi rangkaian kapasitor seri' },
		{ key: 'magnet', label: 'Gaya Magnet', title: 'Kemagnetan', panel: 'Parameter Gaya Magnet',
			desc: 'Eksplorasi bagaimana medan magnet dan arus memengaruhi gaya pada kawat' }
	];

	const DEF = { q1: 3, q2: -3, d: 4, q: 3, r: 4, c1: 3, c2: 3, v: 12, B: 0.5, I: 4 };
	const L = 0.5; // panjang kawat (m)

	let mode = $state('coulomb');
	let s = $state({ ...DEF });
	let m = $derived(modes.find((x) => x.key === mode));

	const reset = () => Object.assign(s, DEF);
	const sign = (v) => (v > 0 ? `+${v}` : `${v}`);

	let Fc = $derived(coulombForce(s.q1, s.q2, s.d));
	let E = $derived(fieldStrength(s.q, s.r));
	let cTot = $derived(seriesC(s.c1, s.c2));
	let Q = $derived(cTot * s.v); // µF × V = µC
	let F = $derived(magneticForce(s.B, s.I, L));

	let results = $derived.by(() => {
		if (mode === 'coulomb')
			return [
				{ label: 'Besar Gaya Coulomb', val: Fc === 0 ? '0 N' : Fc >= 0.1 ? `${num(Fc, 1)} N` : `${sci(Fc)} N` },
				{ label: 'Arah gaya', val: Fc === 0 ? 'Tidak ada gaya' : s.q1 * s.q2 < 0 ? 'Saling mendekat' : 'Saling menjauh' },
				{ label: 'Jarak antar muatan', val: `${s.d} cm` }
			];
		if (mode === 'medan')
			return [
				{ label: 'Kuat Medan Listrik', val: `${sci(Math.abs(E))} N/C` },
				{ label: 'Arah medan', val: s.q === 0 ? 'Tidak ada medan' : s.q > 0 ? 'Menjauhi muatan' : 'Mendekati muatan' },
				{ label: 'Muatan sumber', val: `${sign(s.q)} µC` }
			];
		if (mode === 'kapasitor')
			return [
				{ label: 'Kapasitansi total', val: `${num(cTot)} µF` },
				{ label: 'Muatan total', val: `${num(Q, 1)} µC` },
				{ label: 'Tegangan sumber', val: `${s.v} V` }
			];
		return [
			{ label: 'Gaya magnet', val: `${num(F)} N` },
			{ label: 'Arah gaya', val: 'Ke atas (tegak lurus B dan I)' },
			{ label: 'Panjang kawat', val: `L = ${num(L, 1)} m` }
		];
	});
</script>

<PageHeader label="Simulasi" />
<PageTitle white="" accent={m.title} desc={m.desc} />
<LabSwitcher />

<div class="mt-4 grid grid-cols-4 gap-1.5" role="tablist">
	{#each modes as t}
		<button
			role="tab"
			aria-selected={mode === t.key}
			onclick={() => (mode = t.key)}
			class="rounded-xl border px-1 py-2 text-[10px] font-semibold transition
				{mode === t.key ? 'border-neon text-neon glow-sm' : 'border-white/30'}"
		>
			{t.label}
		</button>
	{/each}
</div>

<div class="mt-5 rounded-2xl border border-white/20 p-3">
	{#if mode === 'coulomb'}
		<CoulombDiagram q1={s.q1} q2={s.q2} d={s.d} />
	{:else if mode === 'medan'}
		<FieldDiagram q={s.q} r={s.r} />
	{:else if mode === 'kapasitor'}
		<CapacitorDiagram c1={s.c1} c2={s.c2} v={s.v} />
	{:else}
		<MagnetDiagram B={s.B} I={s.I} {L} />
	{/if}
</div>

<section class="mt-5 rounded-2xl border border-white/20 p-5">
	<h2 class="text-lg font-semibold text-neon">{m.panel}</h2>

	{#if mode === 'coulomb'}
		<Slider label="Muatan pertama q1" bind:value={s.q1} min={-10} max={10} display={(v) => `${sign(v)} µC`} />
		<Slider label="Muatan kedua q2" bind:value={s.q2} min={-10} max={10} display={(v) => `${sign(v)} µC`} />
		<Slider label="Jarak r" bind:value={s.d} min={1} max={10} unit="cm" accent="violet" />
	{:else if mode === 'medan'}
		<Slider label="Muatan sumber q" bind:value={s.q} min={-10} max={10} display={(v) => `${sign(v)} µC`} />
		<Slider label="Jarak muatan uji" bind:value={s.r} min={1} max={10} unit="cm" accent="violet" />
	{:else if mode === 'kapasitor'}
		<Slider label="Kapasitansi C1" bind:value={s.c1} min={1} max={10} unit="µF" />
		<Slider label="Kapasitansi C2" bind:value={s.c2} min={1} max={10} unit="µF" accent="violet" />
		<Slider label="Tegangan sumber" bind:value={s.v} min={1} max={24} unit="V" />
	{:else}
		<Slider label="Medan magnet B" bind:value={s.B} min={0.1} max={2} step={0.1} display={(v) => `${num(v, 1)} T`} />
		<Slider label="Arus listrik I" bind:value={s.I} min={1} max={10} unit="A" accent="violet" />
	{/if}
</section>

<section class="mt-5 rounded-2xl border border-white/20 p-5 text-sm">
	{#each results as r, i}
		<div class="flex items-baseline justify-between gap-3 {i > 0 ? 'mt-3' : ''}">
			<span class={i === 0 ? 'font-semibold text-neon' : 'text-neutral-300'}>{r.label}</span>
			<span class="text-right {i === 0 ? 'font-semibold' : ''}">{r.val}</span>
		</div>
	{/each}
</section>

<button
	onclick={reset}
	class="glow mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-neon py-3 font-medium text-black"
>
	Ulang <RotateCcw class="size-5" />
</button>