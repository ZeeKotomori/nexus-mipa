<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageTitle from '#lib/components/PageTitle.svelte';
	import Formula from '#lib/components/Formula.svelte';
	import TrajectoryChart from '#lib/components/TrajectoryChart.svelte';

	let answer = $state('');
	let status = $derived.by(() => {
		if (!answer.trim()) return null;
		const n = parseFloat(answer.replace(',', '.'));
		return Math.abs(n - 40.8) < 0.05 ? 'Benar' : 'Belum tepat';
	});
</script>

<PageHeader label="Gerak" />
<PageTitle white="Gerak" accent="Parabola" desc="Gerak Parabola adalah gerak dua dimensi yang banyak ditemukan dalam kehidupan sehari-hari" />

<div class="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl border border-white/20 p-4">
	<TrajectoryChart />
	<div class="h-20 w-px bg-white/30"></div>
	<Formula boxed={false} tex={'R = \\dfrac{v_0^2 \\sin 2\\theta}{g}'} />
</div>

<h2 class="mt-8 font-semibold text-neon">Penjelasan</h2>
<p class="mt-2 text-sm leading-relaxed text-neutral-300">
	Gerak parabola adalah gerak dua dimensi yang merupakan kombinasi dari gerak lurus beraturan pada sumbu horizontal dan
	gerak lurus berubah beraturan pada sumbu vertikal. Lintasan yang dihasilkan berbentuk parabola
</p>

<section class="mt-6 rounded-2xl border border-white/25 p-4">
	<p class="text-sm font-medium">contoh soal</p>
	<p class="mt-2 text-sm text-neutral-300">
		Sebuah benda dilempar dengan kecepatan awal 20 m/s pada sudut 45°. Berapa jarak horizontal maksimumnya? (g = 9,8 m/s²)
	</p>
	<input
		bind:value={answer}
		placeholder="Jawab..."
		class="mt-4 w-full rounded-xl border border-white/40 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-neon"
	/>
</section>

{#if status}
	<p class="mx-auto mt-4 rounded-xl border px-4 py-2 text-center text-sm
		{status === 'Benar' ? 'border-neon/60 text-neon' : 'border-red-500/60 text-red-500'}">
		{status}
	</p>
{/if}