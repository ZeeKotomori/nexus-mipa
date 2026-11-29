<script>
	import { ChevronDown } from '@lucide/svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';

	const faqs = [
		{ q: 'Bagaimana cara memakai simulasi?', a: 'Buka tab Lab, lalu geser slider kecepatan awal dan sudut. Grafik dan hasil perhitungan berubah langsung.' },
		{ q: 'Garis putus-putus di grafik itu apa?', a: 'Garis cyan adalah lintasan acuan (20 m/s, 45°). Garis putus-putus adalah lintasan dengan parameter yang kamu atur.' },
		{ q: 'Di mana materi dan rumus?', a: 'Buka tab Perpus, pilih topik, lalu pindah antara Konsep Dasar, Rumus, dan Contoh Soal.' },
		{ q: 'Bagaimana menghubungi dukungan?', a: 'Kirim pesan ke email dukungan yang tercantum di halaman Tentang Aplikasi.' }
	];
</script>

<PageHeader label="Bantuan dan Dukungan" href="/pengaturan" info={false} />

<ul class="mt-6 space-y-3">
	{#each faqs as { q, a }}
		<li>
			<details class="group rounded-xl border border-white/20 px-4 py-3">
				<summary class="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium">
					{q}
					<ChevronDown class="size-4 shrink-0 text-neon transition-transform group-open:rotate-180" />
				</summary>
				<p class="mt-2 text-xs leading-relaxed text-neutral-400">{a}</p>
			</details>
		</li>
	{/each}
</ul>