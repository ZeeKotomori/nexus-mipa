import { error } from '@sveltejs/kit';
import { subjects } from '#lib/data/perpus.js';

export function load({ params }) {
	const subject = subjects.find((s) => s.slug === params.slug);
	if (!subject) error(404, 'Materi tidak ditemukan');
	return { slug: subject.slug, title: subject.title };
}