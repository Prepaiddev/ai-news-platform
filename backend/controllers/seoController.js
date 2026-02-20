const { Article } = require('../models');

exports.generateSitemap = async (req, res) => {
  const baseUrl = 'https://yourdomain.com'; // Replace with env var
  const articles = await Article.findAll({ where: { status: 'published' }, attributes: ['slug', 'updated_at'] });

  const urls = articles.map(article => `
    <url>
      <loc>${baseUrl}/article/${article.slug}</loc>
      <lastmod>${new Date(article.updated_at).toISOString()}</lastmod>
      <changefreq>daily</changefreq>
      <priority>0.8</priority>
    </url>
  `).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
        <loc>${baseUrl}/</loc>
        <changefreq>hourly</changefreq>
        <priority>1.0</priority>
      </url>
      ${urls}
    </urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(xml);
};
