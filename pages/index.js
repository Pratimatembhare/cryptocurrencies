import Layout from '@/components/Layout';
import { getTopCoins } from '@/lib/api';
import Link from 'next/link';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

export default function Home({ coins, error }) {
  if (error) {
    return (
      <Layout>
        <div className="text-center text-red-500 py-10">
          <h2 className="text-2xl font-bold">Error loading data</h2>
          <p>{error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
          Top Cryptocurrencies
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Real-time prices and market caps designed for SEO.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coins.map((coin) => (
          <Link href={`/coin/${coin.id}`} key={coin.id} className="block group">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-4 mb-4">
                <img src={coin.image} alt={coin.name} className="w-12 h-12" />
                <div>
                  <h2 className="text-2xl font-bold group-hover:text-blue-500 transition">{coin.name}</h2>
                  <span className="text-gray-500 uppercase font-semibold">{coin.symbol}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600 dark:text-gray-400">Price:</span>
                <span className="text-xl font-bold">${coin.current_price.toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">24h Change:</span>
                <div className={`flex items-center font-bold ${coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {coin.price_change_percentage_24h >= 0 ? <FaArrowUp className="mr-1" /> : <FaArrowDown className="mr-1" />}
                  {coin.price_change_percentage_24h ? coin.price_change_percentage_24h.toFixed(2) : '0.00'}%
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  const coins = await getTopCoins();

  if (!coins || coins.length === 0) {
    // Fallback for API failure or rate limit
    return {
      props: {
        coins: [],
        error: "Failed to fetch data from CoinGecko (Rate Limit or Network Error).",
      },
    };
  }

  return {
    props: {
      coins,
      error: null,
    },
  };
}
