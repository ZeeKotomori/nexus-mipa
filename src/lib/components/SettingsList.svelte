<script>
	import { UserPen, Lock, Moon, Languages, Bell, Mail, ShieldUser, ChevronRight } from '@lucide/svelte';
	import { CircleQuestionMark as CircleHelp } from '@lucide/svelte';

	const groups = [
	{
		title: 'Akun',
		items: [
			{ label: 'Edit Profil', icon: UserPen, href: '/pengaturan/edit-profil' },
			{ label: 'Ubah Password', icon: Lock, href: '/pengaturan/password' }
		]
	},
	{
		title: 'Tampilan',
		items: [
			{ label: 'Mode Gelap', icon: Moon, href: '/pengaturan/mode-gelap' },
			{ label: 'Bahasa', icon: Languages, href: '/pengaturan/bahasa' }
		]
	},
	{
		title: 'Notifikasi',
		items: [
			{ label: 'Notifikasi', icon: Bell, href: '/pengaturan/notifikasi' },
			{ label: 'Email', icon: Mail, href: '/pengaturan/email' }
		]
	},
	{
		title: 'FAQ',
		items: [
			{ label: 'Bantuan dan Dukungan', icon: CircleHelp, href: '/pengaturan/bantuan' },
			{ label: 'Kebijakan Privasi', icon: ShieldUser, href: '/pengaturan/privasi' }
		]
	}
];
</script>

{#each groups as group}
	<h2 class="mt-6 mb-3 text-lg">{group.title}</h2>
	<ul class="rounded-2xl border border-white/20 px-3">
		{#each group.items as { label, icon: Icon, href }, i}
			<li class={i > 0 ? 'border-t border-white/10' : ''}>
				<a href={href ?? '#'} class="flex items-center gap-4 py-2.5 text-sm">
					<span class="grid size-10 place-items-center rounded-lg bg-white/5 text-neutral-300">
						<Icon class="size-5" strokeWidth={1.5} />
					</span>
					<span class="flex-1">{label}</span>
					<ChevronRight class="size-4 text-neutral-400" />
				</a>
			</li>
		{/each}
	</ul>
{/each}