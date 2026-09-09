const SITE = 'https://www.alhadiquran.com';
const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://atrktyvbzyosqddrndqf.supabase.co';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || '';

const corePaths = ['/', '/courses/', '/teachers/', '/kids-zone/', '/fees/', '/resources/', '/about/', '/contact/'];

export default async function handler(_req: any, res: any) {
  try {
    const urls = new Map<string, { lastmod?: string; priority?: number; changefreq?: string }>();
    for (const path of corePaths) urls.set(path, { priority: path === '/' ? 1 : 0.8, changefreq: 'weekly' });

    if (SUPABASE_ANON_KEY) {
      const endpoint = `${SUPABASE_URL}/rest/v1/site_pages?select=slug,%22updatedAt%22,seo&published=eq.true`;
      const response = await fetch(endpoint, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } });
      if (response.ok) {
        const pages = await response.json();
        for (const page of pages || []) {
          const seo = page.seo || {};
          if (seo.sitemapIncluded === false) continue;
          const slug = String(page.slug || '').replace(/^\/+|\/+$/g, '');
          if (!slug) continue;
          urls.set(`/${slug}/`, { lastmod: page.updatedAt || undefined, priority: Number(seo.sitemapPriority ?? 0.7), changefreq: seo.changeFrequency || 'weekly' });
        }
      }
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Array.from(urls.entries()).map(([path, meta]) => `  <url><loc>${SITE}${path}</loc>${meta.lastmod ? `<lastmod>${new Date(meta.lastmod).toISOString()}</lastmod>` : ''}<changefreq>${meta.changefreq || 'weekly'}</changefreq><priority>${Math.max(0, Math.min(1, meta.priority ?? 0.7)).toFixed(1)}</priority></url>`).join('\n')}\n</urlset>`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(xml);
  } catch (error) {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}/</loc></url></urlset>`);
  }
}
