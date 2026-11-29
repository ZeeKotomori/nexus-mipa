<script>
	import PageHeader from '#lib/components/PageHeader.svelte';

	let lama = $state('');
	let baru = $state('');
	let ulang = $state('');
	let pesan = $state(null);

	function simpan() {
		if (baru.length < 8) return (pesan = { ok: false, t: 'Password baru minimal 8 karakter.' });
		if (baru !== ulang) return (pesan = { ok: false, t: 'Konfirmasi password tidak sama.' });
		pesan = { ok: true, t: 'Password berhasil diubah.' };
		lama = baru = ulang = '';
	}

	const field = 'mt-2 w-full rounded-xl border border-white/30 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-neon';
</script>

<PageHeader label="Ubah Password" href="/pengaturan" info={false} />

<div class="mt-8 space-y-5">
	<div>
		<label for="lama" class="text-sm text-neutral-300">Password lama</label>
		<input id="lama" type="password" autocomplete="current-password" bind:value={lama} class={field} />
	</div>
	<div>
		<label for="baru" class="text-sm text-neutral-300">Password baru</label>
		<input id="baru" type="password" autocomplete="new-password" bind:value={baru} class={field} />
	</div>
	<div>
		<label for="ulang" class="text-sm text-neutral-300">Ulangi password baru</label>
		<input id="ulang" type="password" autocomplete="new-password" bind:value={ulang} class={field} />
	</div>
</div>

{#if pesan}
	<p class="mt-5 text-center text-sm {pesan.ok ? 'text-neon' : 'text-red-500'}">{pesan.t}</p>
{/if}

<button
	onclick={simpan}
	disabled={!lama || !baru || !ulang}
	class="mt-6 w-full rounded-full bg-neon py-3 font-medium text-black shadow-[0_0_25px_#22d3ee80] disabled:opacity-40"
>
	Simpan
</button>