<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ToggleList from '#lib/components/ToggleList.svelte';

	let items = $state([
		{ label: 'Pengingat belajar', desc: 'Ingatkan aku untuk belajar setiap hari', on: true },
		{ label: 'Target dan pencapaian', desc: 'Kabar saat target belajar tercapai', on: true },
		{ label: 'Rekomendasi', desc: 'Saran eksperimen dan materi', on: false }
	]);
</script>

<PageHeader label="Notifikasi" href="/pengaturan" info={false} />
<ToggleList bind:items />

<a href="/notifikasi" class="mt-6 block text-center text-sm text-neon">Lihat semua notifikasi</a>