const axios = require('axios');
const fs = require('fs');
const path = require('path');

const COINGECKO_API = 'https://api.coingecko.com/api/v3';
const BASE_URL = 'https://your-domain.com'; // Replace with actual domain

async function generateSitemap() {
    try {
        console.log('Fetching top coins for sitemap...');
        const response = await axios.get(`${COINGECKO_API}/coins/markets`, {
            params: {
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 100, // Generate for top 100 coins
                page: 1,
                sparkline: false,
            },
        });

        const coins = response.data;

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${BASE_URL}</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  ${coins
                .map((coin) => {
                    return `
  <url>
    <loc>${BASE_URL}/coin/${coin.id}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>0.8</priority>
  </url>`;
                })
                .join('')}
</urlset>`;

        const sitemapPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
        fs.writeFileSync(sitemapPath, sitemap);
        console.log(`✅ sitemap.xml generated successfully in ${sitemapPath}`);
    } catch (error) {
        console.error('❌ Error generating sitemap:', error);
    }
}

generateSitemap();
