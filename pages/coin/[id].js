import Layout from '@/components/Layout';
import { getCoinData } from '@/lib/api';
import Head from 'next/head';
import Link from 'next/link';
import { FaArrowLeft, FaArrowUp, FaArrowDown, FaTwitter, FaReddit, FaGlobe } from 'react-icons/fa';

export default function CoinDetail({ coin, error }) {
    if (error || !coin) {
        return (
            <Layout title="Coin Not Found">
                <div className="text-center py-20">
                    <h1 className="text-3xl font-bold text-red-500 mb-4">Error Loading Coin</h1>
                    <p className="text-lg text-gray-600 mb-8">{error || "Coin data unavailable"}</p>
                    <div className="flex justify-center space-x-4">
                        <button
                            onClick={() => window.location.reload()}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                            Retry
                        </button>
                        <Link href="/" className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </Layout>
        );
    }

    // JSON-LD Schema for SEO
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
        "name": coin.name,
        "image": coin.image?.large,
        "description": coin.description?.en?.split('. ')[0] + '.',
        "brand": {
            "@type": "Brand",
            "name": coin.name
        },
        "offers": {
            "@type": "Offer",
            "priceCurrency": "USD",
            "price": coin.market_data?.current_price?.usd
        }
    };

    return (
        <Layout title={`${coin.name} (${coin.symbol.toUpperCase()}) Price, Charts & Market Cap`}>
            <Head>
                <meta name="description" content={`Get the latest ${coin.name} price, market cap, trading volume, and historical data. ${coin.description?.en?.substring(0, 150)}...`} />
                <meta property="og:title" content={`${coin.name} Price - CryptoTracker`} />
                <meta property="og:description" content={`Current price of ${coin.name} is $${coin.market_data?.current_price?.usd}. View live charts and market data.`} />
                <meta property="og:image" content={coin.image?.large} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
                />
            </Head>

            <div className="max-w-4xl mx-auto">
                <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 transition">
                    <FaArrowLeft className="mr-2" /> Back to Dashboard
                </Link>

                {/* Header Section */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <img src={coin.image?.large} alt={coin.name} className="w-20 h-20" />
                            <div>
                                <h1 className="text-4xl font-bold mb-1">{coin.name} <span className="text-gray-500 text-2xl uppercase">({coin.symbol})</span></h1>
                                <div className="flex items-center gap-2">
                                    <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-semibold">
                                        Rank #{coin.market_cap_rank}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="text-center md:text-right">
                            <div className="text-5xl font-bold mb-2">
                                ${coin.market_data?.current_price?.usd?.toLocaleString()}
                            </div>
                            <div className={`text-xl font-bold flex items-center justify-center md:justify-end ${coin.market_data?.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {coin.market_data?.price_change_percentage_24h >= 0 ? <FaArrowUp className="mr-1" /> : <FaArrowDown className="mr-1" />}
                                {coin.market_data?.price_change_percentage_24h ? coin.market_data.price_change_percentage_24h.toFixed(2) : '0.00'}% (24h)
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <StatCard label="Market Cap" value={`$${coin.market_data?.market_cap?.usd?.toLocaleString()}`} />
                    <StatCard label="24h Volume" value={`$${coin.market_data?.total_volume?.usd?.toLocaleString()}`} />
                    <StatCard label="High 24h" value={`$${coin.market_data?.high_24h?.usd?.toLocaleString()}`} />
                    <StatCard label="Low 24h" value={`$${coin.market_data?.low_24h?.usd?.toLocaleString()}`} />
                </div>

                {/* Description & Links */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
                        <h2 className="text-2xl font-bold mb-4">About {coin.name}</h2>
                        <div
                            className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300"
                            dangerouslySetInnerHTML={{ __html: coin.description?.en || "No description available." }}
                        />
                    </div>

                    <div className="lg:col-span-1 space-y-4">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
                            <h3 className="text-xl font-bold mb-4">Official Links</h3>
                            <div className="flex flex-col space-y-3">
                                {coin.links?.homepage?.[0] && (
                                    <a href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer" className="flex items-center text-blue-600 hover:underline">
                                        <FaGlobe className="mr-2" /> Website
                                    </a>
                                )}
                                {coin.links?.twitter_screen_name && (
                                    <a href={`https://twitter.com/${coin.links.twitter_screen_name}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-blue-400 hover:underline">
                                        <FaTwitter className="mr-2" /> Twitter
                                    </a>
                                )}
                                {coin.links?.subreddit_url && (
                                    <a href={coin.links.subreddit_url} target="_blank" rel="noopener noreferrer" className="flex items-center text-orange-600 hover:underline">
                                        <FaReddit className="mr-2" /> Reddit
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

function StatCard({ label, value }) {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">{label}</p>
            <p className="text-xl font-bold">{value}</p>
        </div>
    );
}

export async function getServerSideProps({ params }) {
    const coin = await getCoinData(params.id);

    if (!coin) {
        return {
            props: {
                coin: null,
                error: "Failed to fetch coin data or coin not found.",
            },
        };
    }

    return {
        props: {
            coin,
            error: null,
        },
    };
}
