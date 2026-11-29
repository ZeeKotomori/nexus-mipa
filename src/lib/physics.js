export const G = 9.8;
const rad = (d) => (d * Math.PI) / 180;

export function stats(v, angle) {
	const a = rad(angle);
	return {
		time: (2 * v * Math.sin(a)) / G,
		range: (v * v * Math.sin(2 * a)) / G,
		height: (v * v * Math.sin(a) ** 2) / (2 * G)
	};
}

/** titik-titik lintasan (x, y) dalam meter */
export function trajectory(v, angle, n = 60) {
	const a = rad(angle);
	const { time } = stats(v, angle);
	return Array.from({ length: n + 1 }, (_, i) => {
		const t = (time * i) / n;
		return [v * Math.cos(a) * t, v * Math.sin(a) * t - 0.5 * G * t * t];
	});
}