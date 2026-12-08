<script>
	import { page } from '$app/state';

	const tabs = [
		{ href: '/lab', label: 'Gerak Parabola' },
		{ href: '/lab/listrik', label: 'Listrik & Magnet' }
	];
</script>

<div class="mt-6 grid grid-cols-2 gap-2">
	{#each tabs as t}
		{@const active = page.url.pathname.replace(/\/$/, '') === t.href}
		<a
			href={t.href}
			aria-current={active ? 'page' : undefined}
			class="rounded-xl border py-2 text-center text-xs font-semibold transition
				{active ? 'border-neon text-neon glow-sm' : 'border-white/30'}"
		>
			{t.label}
		</a>
	{/each}
</div>
