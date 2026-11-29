<script>
	import { User, Pencil, Sprout, Brain, GraduationCap, Hexagon, CircleHelp, Info, LogOut, ChevronRight } from '@lucide/svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';

	const stats = [
		{ n: 3, label: 'Materi Selesai' },
		{ n: 12, label: 'Eksperimen' },
		{ n: 3, label: 'Hari Aktif' }
	];
	const badges = [
		{ icon: Sprout, title: 'Pemula', sub: 'Gerak', cls: 'border-neon/60 text-neon' },
		{ icon: Brain, title: 'Pengamat', sub: 'Gelombang', cls: 'border-violet-neon/50 text-violet-neon' },
		{ icon: GraduationCap, title: 'Eksplorator', sub: 'Energi', cls: 'border-amber-500/40 text-amber-400' }
	];
	const menu = [
		{ icon: Hexagon, label: 'Pengaturan', href: '/pengaturan' },
		{ icon: CircleHelp, label: 'Bantuan & FAQ', href: '/pengaturan/bantuan' },
		{ icon: Info, label: 'Tentang Aplikasi', href: '/pengaturan/privasi' },
		{ icon: LogOut, label: 'Keluar', href: '/logout' }
	];
</script>

<PageHeader label="Profil" />

<div class="mt-6 flex items-center gap-4 px-2">
	<div class="grid size-20 place-items-center rounded-full bg-neutral-400 text-neutral-800 shadow-[0_0_12px_#ffffff55]">
		<User class="size-12" fill="currentColor" />
	</div>
	<div class="flex-1">
		<p class="text-sm font-semibold">Fajar Imam Tasdik</p>
		<p class="text-[10px] text-neutral-400">Mahasiswa Fisika</p>
	</div>
	<button aria-label="Edit profil"><Pencil class="size-5" /></button>
</div>

<div class="mt-5 grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20 py-4 text-center">
	{#each stats as { n, label }}
		<div>
			<p class="text-lg">{n}</p>
			<p class="text-[10px] text-neutral-300">{label}</p>
		</div>
	{/each}
</div>

<h2 class="mt-8 text-lg font-semibold">Pencapaian</h2>
<div class="mt-3 grid grid-cols-3 gap-3">
	{#each badges as { icon: Icon, title, sub, cls }}
		<div class="flex aspect-square flex-col items-center justify-center rounded-xl border {cls}">
			<Icon class="size-9" strokeWidth={1.3} />
			<p class="mt-2 text-[11px] font-medium text-white">{title}</p>
			<p class="text-[9px] text-neutral-400">{sub}</p>
		</div>
	{/each}
</div>

<ul class="mt-10">
	{#each menu as { icon: Icon, label, href }}
		<li class="border-t border-white/20 last:border-b">
			<a {href} class="flex items-center gap-3 py-4 text-neutral-300">
				<Icon class="size-6" strokeWidth={1.5} />
				<span class="flex-1">{label}</span>
				<ChevronRight class="size-5" />
			</a>
		</li>
	{/each}
</ul>