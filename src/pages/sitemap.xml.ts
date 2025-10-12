import type { APIRoute } from 'astro';
import subtitlesData from '../data/subtitles.json';

export const GET: APIRoute = () => {
  const baseUrl = 'https://voronine.ru';
  const currentDate = new Date().toISOString();
  
  // Статические страницы
  const staticPages = [
    {
      url: baseUrl,
      lastmod: currentDate,
      changefreq: 'daily',
      priority: '1.0'
    },
    {
      url: `${baseUrl}/about`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: '0.8'
    },
    {
      url: `${baseUrl}/contacts`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: '0.7'
    }
  ];

  // Страницы субтитров
  const subtitlePages = subtitlesData.map(subtitle => {
    const slug = subtitle.filename.toLowerCase()
      .replace(/[^a-zA-Z0-9а-яё\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    
    return {
      url: `${baseUrl}/subtitle/${slug}`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: '0.9'
    };
  });

  const allPages = [...staticPages, ...subtitlePages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
