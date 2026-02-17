import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTopCoins } from '../lib/api';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

export default function TopCoinsWidget() {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCoins = async () => {
            try {
                const data = await getTopCoins();
                // Take top 5 coins
                setCoins(data.slice(0, 5));
            } catch (error) {
                console.error("Failed to load top coins for widget", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCoins();
    }, []);

    if (loading) return null; // Or a skeleton loader
    if (!coins.length) return null;

    return (
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                    Market Leaders
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {coins.map((coin) => (
                        <Link href={`/coin/${coin.id}`} key={coin.id} className="block group">
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center">
                                <img src={coin.image} alt={coin.name} className="w-10 h-10 mb-3" />
                                <h3 className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-500 transition">
                                    {coin.name}
                                </h3>
                                <p className="text-sm text-gray-500 uppercase font-semibold mb-2">{coin.symbol}</p>

                                <div className="mt-auto">
                                    <p className="font-bold text-gray-900 dark:text-gray-100">
                                        ${coin.current_price.toLocaleString()}
                                    </p>
                                    <div className={`text-xs font-bold flex items-center justify-center mt-1 ${coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                        {coin.price_change_percentage_24h >= 0 ? <FaArrowUp className="mr-1" /> : <FaArrowDown className="mr-1" />}
                                        {coin.price_change_percentage_24h ? coin.price_change_percentage_24h.toFixed(2) : '0.00'}%
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
