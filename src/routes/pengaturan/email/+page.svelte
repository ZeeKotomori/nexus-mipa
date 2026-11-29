<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ToggleList from '#lib/components/ToggleList.svelte';

	let items = $state([
		{ label: 'Ringkasan mingguan', desc: 'Progres belajar dikirim tiap minggu', on: true },
		{ label: 'Materi baru', desc: 'Kabar saat ada materi atau simulasi baru', on: false },
		{ label: 'Info akun', desc: 'Perubahan password dan keamanan', on: true }
	]);
</script>

<PageHeader label="Email" href="/pengaturan" info={false} />
<ToggleList bind:items />