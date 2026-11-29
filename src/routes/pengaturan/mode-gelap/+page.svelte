<script>
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ToggleList from '#lib/components/ToggleList.svelte';

	let items = $state([
		{ label: 'Mode Gelap', desc: 'Gunakan tema gelap di seluruh aplikasi', on: true }
	]);
</script>

<PageHeader label="Mode Gelap" href="/pengaturan" info={false} />
<ToggleList bind:items />