# Next.js Programmatic SEO Crypto Tracker

kThis is a Server-Side Rendered (SSR) Next.js application designed for programmatic SEO, tracking real-time cryptocurrency data.

## 🚀 Features

-   **Server-Side Rendering (SSR):** Powered by Next.js `getServerSideProps` for optimal SEO.
-   **Programmatic SEO:** Dynamic pages generated for thousands of cryptocurrencies.
-   **Dynamic Metadata:** Unique Title, Description, and OpenGraph tags for every page.
-   **Structured Data:** JSON-LD Schema markup for "FinancialProduct" to help Google indexing.
-   **Sitemap Generation:** Automatically generates specialized sitemaps.
-   **Modern UI:** Built with Tailwind CSS, responsive design, and dark mode support.

## 🛠️ Tech Stack

-   **Framework:** Next.js (Pages Router)
-   **Library:** React.js
-   **Styling:** Tailwind CSS
-   **Data Source:** CoinGecko API
-   **Icons:** React Icons

## 🏃‍♂️ Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd nextjs-seo-project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 4. Build for Production
```bash
npm run build
npm start
```

## 📂 Project Structure

-   `pages/index.js` - Homepage (Dashboard of top coins)
-   `pages/coin/[id].js` - Dynamic Coin Detail Page (SSR)
-   `components/Layout.js` - Main layout wrapper
-   `lib/api.js` - API utility functions
-   `scripts/generate-sitemap.js` - SEO Sitemap generator
-   `styles/globals.css` - Global Tailwind imports

## 🔍 SEO Strategy

This project uses a programmatic approach to SEO:
1.  **Template-Based:** One page template (`[id].js`) serves thousands of unique URLs.
2.  **Fast Indexing:** SSR ensures crawlers see content immediately (no JS rendering delay).
3.  **Rich Snippets:** Valid Schema.org markup is injected for rich search results.

## ⚠️ API Rate Limits

The project uses the free CoinGecko API which has rate limits (approx. 10-30 calls/minute). If you see an error, wait a minute and refresh.
