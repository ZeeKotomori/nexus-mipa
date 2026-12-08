import { MoveUpRight, Orbit, Waves, Thermometer, Atom } from '@lucide/svelte';

export const subjects = [
	{ slug: 'kinematika', title: 'Kinematika', desc: 'Gerak lurus dan gerakan parabola', icon: MoveUpRight },
	{ slug: 'dinamika', title: 'Dinamika', desc: 'Gaya dan Hukum Newton', icon: Orbit },
	{ slug: 'gelombang', title: 'Gelombang', desc: 'Gelombang mekanik dan bunyi', icon: Waves },
	{ slug: 'listrik-statis', title: 'Listrik Statis', desc: 'Gaya listrik, Medan listrik, Rangkaian kapasitor', icon: Thermometer },
	{ slug: 'kemagnetan', title: 'Kemagnetan', desc: 'Medan magnet, Gaya magnet, Medan magnet induksi', icon: Atom }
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
	},

	'listrik-statis': {
		subtitle: 'Gaya listrik, Medan listrik, Rangkaian kapasitor',
		intro:
			'Listrik statis adalah fenomena ketidakseimbangan muatan listrik pada permukaan benda yang berada dalam kondisi diam atau tidak mengalir.',
		konsep: [
			{ title: 'Gaya listrik', desc: 'Gaya tarik menarik atau tolak menolak yang ditimbulkan oleh benda benda bermuatan listrik' },
			{ title: 'Medan listrik', desc: 'Ruang disekitar benda bermuatan listrik yang masih dipengaruhi oleh gaya listrik.' },
			{ title: 'Rangkaian kapasitor', desc: 'Susunan dua atau lebih kapasitor yang dihubungkan bersama.' }
		],
		rumus: [
			{ title: 'Hukum Coulomb', tex: 'F = k\\,\\dfrac{q_1 q_2}{r^2}', desc: 'Gaya listrik antara dua muatan berdasarkan besar muatan dan jarak pemisahnya.' },
			{ title: 'Kuat medan listrik', tex: 'E = k\\,\\dfrac{q}{r^2}', desc: 'Medan listrik di sekitar muatan titik; arahnya menjauhi muatan positif.' },
			{ title: 'Kapasitor seri', tex: '\\dfrac{1}{C_{tot}} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}', desc: 'Muatan sama pada tiap kapasitor, tegangan terbagi.' },
			{ title: 'Kapasitor paralel', tex: 'C_{tot} = C_1 + C_2', desc: 'Tegangan sama pada tiap kapasitor, muatan terbagi.' }
		],
		catatan: 'Keterangan: k = 8,99 × 10⁹ N·m²/C²; q muatan (C); r jarak (m); C kapasitansi (F).',
		soal: {
			badge: 'Soal Coulomb',
			teks: 'Dua muatan q₁ = 2 µC dan q₂ = 3 µC terpisah sejauh 3 cm. Tentukan besar gaya listrik di antara keduanya!',
			besaran: ['Muatan pertama, q₁ = 2 × 10⁻⁶ C', 'Muatan kedua, q₂ = 3 × 10⁻⁶ C', 'Jarak, r = 3 × 10⁻² m'],
			rumus: { title: 'Hukum Coulomb', tex: 'F = k\\,\\dfrac{q_1 q_2}{r^2}', desc: 'Gaya antara dua muatan titik.' },
			hitung: 'F = 8,99×10⁹ × (2×10⁻⁶)(3×10⁻⁶) / (3×10⁻²)² ≈ 59,9 N',
			jawaban: '≈ 59,9 N',
			arti: 'Kedua muatan sejenis, jadi gaya bersifat tolak-menolak dengan besar sekitar 59,9 N.',
			latihan: {
				q: 'Dua muatan masing-masing 1 µC terpisah 10 cm. Berapa gaya listrik di antara keduanya?',
				options: ['0,9 N', '9 N', '90 N', '0,09 N'],
				answer: 0,
				pembahasan: 'F = 8,99×10⁹ × (1×10⁻⁶)² / (0,1)² ≈ 0,9 N.'
			}
		}
	},

	kemagnetan: {
		subtitle: 'Medan magnet, Gaya magnet, Medan magnet induksi',
		intro:
			'Kemagnetan mempelajari gejala magnet serta hubungannya dengan arus listrik, mencakup medan magnet, gaya magnet, dan induksi.',
		konsep: [
			{ title: 'Medan magnet', desc: 'Daerah disekitar magnet yang masih dipengaruhi oleh gaya magnet' },
			{ title: 'Gaya magnet', desc: 'Gaya yang dialami muatan listrik bergerak atau kawat berarus ketika berada dalam medan magnet' },
			{ title: 'Medan magnet induksi', desc: 'Di sekitar kawat, kawat melingkar, solenoida' }
		],
		rumus: [
			{ title: 'Medan magnet kawat lurus', tex: 'B = \\dfrac{\\mu_0 I}{2\\pi a}', desc: 'Medan magnet yang dihasilkan oleh arus listrik pada kawat lurus panjang.' },
			{ title: 'Gaya magnet pada muatan', tex: 'F = q\\,v\\,B\\sin\\theta', desc: 'Gaya magnet yang bekerja pada muatan listrik bergerak dalam medan magnet.' },
			{ title: 'Gaya magnet pada kawat', tex: 'F = B\\,I\\,L\\sin\\theta', desc: 'Gaya pada kawat berarus yang berada dalam medan magnet.' }
		],
		catatan: 'Keterangan: μ₀ = 4π × 10⁻⁷ T·m/A; B medan magnet (T); I arus (A); L panjang kawat (m).',
		soal: {
			badge: 'Soal Gaya Magnet',
			teks: 'Kawat sepanjang 0,5 m dialiri arus 4 A dan berada tegak lurus medan magnet 0,2 T. Tentukan gaya magnet pada kawat!',
			besaran: ['Panjang kawat, L = 0,5 m', 'Arus, I = 4 A', 'Medan magnet, B = 0,2 T, θ = 90°'],
			rumus: { title: 'Gaya magnet pada kawat', tex: 'F = B\\,I\\,L\\sin\\theta', desc: 'Berlaku untuk kawat berarus dalam medan magnet.' },
			hitung: 'F = 0,2 × 4 × 0,5 × sin 90° = 0,4 N',
			jawaban: '0,4 N',
			arti: 'Kawat mengalami gaya 0,4 N yang arahnya tegak lurus terhadap arus dan medan magnet.',
			latihan: {
				q: 'Kawat 0,4 m dialiri arus 3 A dalam medan magnet 0,5 T tegak lurus. Berapa gaya magnetnya?',
				options: ['0,3 N', '0,6 N', '1,2 N', '6 N'],
				answer: 1,
				pembahasan: 'F = B I L = 0,5 × 3 × 0,4 = 0,6 N.'
			}
		}
	}
};
