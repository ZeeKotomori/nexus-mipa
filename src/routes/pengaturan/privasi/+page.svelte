<script>
	import PageHeader from '#lib/components/PageHeader.svelte';

	const sections = [
		{ t: 'Data yang kami simpan', p: 'Nama, progres belajar, dan hasil eksperimen yang kamu jalankan di aplikasi.' },
		{ t: 'Penggunaan data', p: 'Data dipakai untuk menampilkan progres, pencapaian, dan rekomendasi materi.' },
		{ t: 'Pengelolaan data', p: 'Kamu bisa mengubah data profil kapan saja lewat menu Edit Profil.' }
	];
</script>

<PageHeader label="Kebijakan Privasi" href="/pengaturan" info={false} />

<div class="mt-6 space-y-5">
	{#each sections as { t, p }}
		<section>
			<h2 class="font-semibold text-neon">{t}</h2>
			<p class="mt-1 text-sm leading-relaxed text-neutral-300">{p}</p>
		</section>
	{/each}
</div>