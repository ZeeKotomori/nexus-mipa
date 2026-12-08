/** Konstanta Coulomb (N·m²/C²) */
export const K = 8.99e9;

/** Kuat medan listrik E = kq/r² (N/C). q dalam µC, r dalam cm. Tanda mengikuti muatan. */
export const fieldStrength = (qMicro, rCm) => (K * qMicro * 1e-6) / (rCm / 100) ** 2;

/** Besar gaya Coulomb F = k|q1·q2|/r² (N). q dalam µC, r dalam cm. */
export const coulombForce = (q1Micro, q2Micro, rCm) =>
	(K * Math.abs(q1Micro * q2Micro) * 1e-12) / (rCm / 100) ** 2;

/** Kapasitansi pengganti dua kapasitor seri (satuan sama dengan input). */
export const seriesC = (c1, c2) => (c1 * c2) / (c1 + c2);

/** Gaya magnet pada kawat berarus: F = B·I·L·sin(θ). */
export const magneticForce = (B, I, L, thetaDeg = 90) => B * I * L * Math.sin((thetaDeg * Math.PI) / 180);

const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

/** Notasi ilmiah berformat Indonesia, mis. 1,69 × 10⁷ */
export function sci(x, digits = 2) {
	if (x === 0) return '0';
	const sign = x < 0 ? '-' : '';
	const a = Math.abs(x);
	let e = Math.floor(Math.log10(a));
	let m = a / 10 ** e;
	if (Number(m.toFixed(digits)) >= 10) {
		m /= 10;
		e += 1;
	}
	const sup = String(e)
		.split('')
		.map((c) => SUP[c])
		.join('');
	return `${sign}${m.toFixed(digits).replace('.', ',')} × 10${sup}`;
}

/** Angka desimal berformat Indonesia (koma). */
export const num = (x, d = 2) => x.toFixed(d).replace('.', ',');
