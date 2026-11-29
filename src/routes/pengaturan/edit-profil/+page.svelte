<script>
	import { goto } from '$app/navigation';
	import PageHeader from '#lib/components/PageHeader.svelte';

	let nama = $state('Fajar Imam Tasdik');
	let status = $state('Mahasiswa Fisika');
	let saved = $state(false);

	function simpan() {
		saved = true;
		setTimeout(() => goto('/profil'), 700);
	}
</script>

<PageHeader label="Edit Profil" href="/pengaturan" info={false} />

<div class="mt-8 space-y-5">
	<div>
		<label for="nama" class="text-sm text-neutral-300">Nama</label>
		<input id="nama" bind:value={nama} class="mt-2 w-full rounded-xl border border-white/30 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-neon" />
	</div>
	<div>
		<label for="status" class="text-sm text-neutral-300">Status</label>
		<input id="status" bind:value={status} class="mt-2 w-full rounded-xl border border-white/30 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-neon" />
	</div>
</div>

<button
	onclick={simpan}
	disabled={!nama.trim()}
	class="mt-8 w-full rounded-full bg-neon py-3 font-medium text-black shadow-[0_0_25px_#22d3ee80] disabled:opacity-40"
>
	{saved ? 'Tersimpan ✓' : 'Simpan'}
</button>