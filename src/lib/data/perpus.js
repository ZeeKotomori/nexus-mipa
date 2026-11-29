import { MoveUpRight, Orbit, Waves, Thermometer, Atom } from '@lucide/svelte';

export const subjects = [
	{ slug: 'kinematika', title: 'Kinematika', desc: 'Gerak lurus dan gerakan parabola', icon: MoveUpRight },
	{ slug: 'dinamika', title: 'Dinamika', desc: 'Gaya dan Hukum Newton', icon: Orbit },
	{ slug: 'gelombang', title: 'Gelombang', desc: 'Gelombang mekanik dan bunyi', icon: Waves },
	{ slug: 'listrik-statis', title: 'Listrik Statis', desc: 'Gaya listrik, Medan listrik, Rangkaian kapasitor', icon: Thermometer },
	{ slug: 'kemagnetan', title: 'Kemagnetan', desc: 'Medan magnet, Gaya magnet', icon: Atom }
];

export const contents = {
	kinematika: {
		subtitle: 'Gerak lurus dan gerak parabola',
		intro:
			'Kinematika adalah cabang mekanika yang mempelajari gerak benda berdasarkan posisi, perpindahan, kecepatan, percepatan, dan waktu',
		konsep: [
			{ title: 'Posisi', desc: 'Letak benda terhadap titik acuan.' },
			{ title: 'Jarak dan perpindahan', desc: 'Jarak adalah total perpindahan; perpindahan adalah perubahan posisi' },
			{ title: 'Kelajuan dan Kecepatan', desc: 'Kelajuan berdasarkan jarak, sedangkan kecepatan berdasarkan perpindahan' },
			{ title: 'Percepatan', desc: 'Perubahan kecepatan setiap satuan waktu' }
		],
		rumus: [
			{ title: 'Kecepatan rata-rata', tex: 'v = \\Delta x / \\Delta t', desc: 'Perpindahan dibagi selang waktu' },
			{ title: 'Percepatan rata-rata', tex: 'a = \\Delta v / \\Delta t', desc: 'Perubahan kecepatan dibagi selang waktu' },
			{ title: 'Gerak lurus beraturan (GLB)', tex: 'x = x_0 + vt', desc: 'Kecepatan konstan, percepatan nol.' },
			{ title: 'Gerak lurus berubah beraturan (GLBB)', tex: 'v = v_0 + at', desc: 'Percepatan konstan.' },
			{ title: 'Perpindahan pada GLBB', tex: '\\Delta x = v_0 t + \\tfrac{1}{2}at^2', desc: 'Berlaku untuk percepatan konstan.' }
		],
		catatan: 'Keterangan: Δ berarti perubahan; x posisi; v kecepatan; a percepatan; t waktu.',
		soal: {
			badge: 'Soal GLBB',
			teks: 'Sebuah mobil bergerak dengan kecepatan awal 4 m/s. Mobil mengalami percepatan konstan 2 m/s² selama 3 sekon. Tentukan kecepatan akhirnya!',
			besaran: ['Kecepatan awal, v₀ = 4 m/s', 'Percepatan, a = 2 m/s²', 'Waktu, t = 3 s'],
			rumus: { title: 'Gerak lurus berubah beraturan (GLBB)', tex: 'v = v_0 + at', desc: 'Percepatan konstan.' },
			hitung: 'v = 4 + (2 × 3) = 10 m/s',
			jawaban: '10 m/s',
			arti: 'Artinya, kecepatan mobil bertambah 2 m/s setiap sekon sehingga setelah 3 sekon kecepatannya menjadi 10 m/s.',
			latihan: {
				q: 'Benda bergerak dengan kecepatan awal 5 m/s dan percepatan 3 m/s² selama 2 sekon. Berapa kecepatan akhirnya?',
				options: ['8 m/s', '11 m/s', '15 m/s', '6 m/s'],
				answer: 1,
				pembahasan: 'v = v₀ + at = 5 + (3 × 2) = 11 m/s.'
			}
		}
	}
};