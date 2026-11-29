<script>
	import { AlarmClock, Trophy, ChartColumn, FlaskConical, CalendarClock, Lightbulb, ChevronRight } from '@lucide/svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';

	const items = [
		{ icon: AlarmClock, title: 'Waktunya belajar!', desc: 'Lanjutkan perjalanan belajarmu selama 15 menit hari ini', time: '1 jam lalu' },
		{ icon: Trophy, title: 'Target belajar tercapai!', desc: 'Kamu berhasil menyelesaikan target belajar hari ini', time: '10 menit lalu' },
		{ icon: ChartColumn, title: 'Progres belajarmu meningkat', desc: 'Kamu berhasil menjawab 8 dari soal latihan', time: 'Kemarin' },
		{ icon: FlaskConical, title: 'Eksperimen selesai', desc: 'Kamu telah menyelesaikan simulasi gerak parabola', time: '3 jam lalu' },
		{ icon: CalendarClock, title: 'Jadwal belajar mendatang', desc: 'Besok, lanjutkan materi dan Gelombang', time: '2 jam yang lalu' },
		{ icon: Lightbulb, title: 'Rekomendasi untukmu', desc: 'Coba bandingkan sudut 30°, 45°, dan 60°', time: '2 hari yang lalu' }
	];
</script>

<PageHeader label="Notifikasi" info={false} />

<ul class="mt-6 space-y-4">
	{#each items as { icon: Icon, title, desc, time }}
		<li>
			<a href="/lab" class="flex items-center gap-3 rounded-xl border border-neon/40 p-3">
				<span class="grid size-14 shrink-0 place-items-center rounded-lg bg-neon/10 text-neon">
					<Icon class="size-8" strokeWidth={1.3} />
				</span>
				<span class="flex-1 text-sm">
					<span class="block font-medium">{title}</span>
					<span class="block text-xs text-neutral-400">{desc}</span>
					<span class="mt-1 block text-xs text-neutral-300">{time}</span>
				</span>
				<ChevronRight class="text-neon" />
			</a>
		</li>
	{/each}
</ul>