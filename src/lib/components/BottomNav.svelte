<script>
	import { page } from '$app/state';
	import { House, BookOpen, FlaskConical, User } from '@lucide/svelte';

	const items = [
		{ href: '/', label: 'Beranda', icon: House },
		{ href: '/perpus', label: 'Perpus', icon: BookOpen },
		{ href: '/lab', label: 'Lab', icon: FlaskConical },
		{ href: '/profil', label: 'Profil', icon: User }
	];

	const active = (href) =>
		href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href);
</script>

<nav
	class="fixed inset-x-0 bottom-0 z-10 mx-auto flex justify-around rounded-t-2xl border border-white/10 bg-neutral-950/95 px-2 pt-3 pb-4 backdrop-blur md:max-w-md"
>
	{#each items as { href, label, icon: Icon }}
		<a {href} class="flex w-16 flex-col items-center gap-1 text-[11px] font-medium
			{active(href) ? 'text-neon drop-shadow-[0_0_8px_#22d3ee]' : 'text-neutral-400'}">
			<Icon class="size-7" fill={active(href) ? 'currentColor' : 'none'} strokeWidth={1.5} />
			{label}
		</a>
	{/each}
</nav>