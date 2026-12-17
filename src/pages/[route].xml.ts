import type { APIRoute, GetStaticPaths } from 'astro';

export const getStaticPaths: GetStaticPaths = () =>
	import.meta.env.SITE ? [{ params: { route: 'sitemap' } }] : [];

export const GET: APIRoute = ({ site }) => {
	if (!site) return new Response(null, { status: 404 });
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${new URL('/', site).toString()}</loc></url></urlset>`;
	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
