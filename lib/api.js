import axios from 'axios';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

// Simple in-memory cache
const cache = {
    topCoins: {
        data: null,
        timestamp: 0,
    },
    coinData: {}, // Map of coinId -> { data, timestamp }
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const getTopCoins = async () => {
    const now = Date.now();
    if (cache.topCoins.data && now - cache.topCoins.timestamp < CACHE_DURATION) {
        console.log('Serving top coins from cache');
        return cache.topCoins.data;
    }

    try {
        const response = await axios.get(`${COINGECKO_API}/coins/markets`, {
            params: {
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 20,
                page: 1,
                sparkline: false,
            },
        });

        cache.topCoins = {
            data: response.data,
            timestamp: now,
        };
        return response.data;
    } catch (error) {
        console.error('Error fetching top coins:', error);
        // Return cached data if available (even if expired) on error
        if (cache.topCoins.data) {
            console.warn('Returning expired cache due to API error');
            return cache.topCoins.data;
        }
        return [];
    }
};

export const getCoinData = async (id) => {
    const now = Date.now();
    if (cache.coinData[id] && now - cache.coinData[id].timestamp < CACHE_DURATION) {
        console.log(`Serving coin data for ${id} from cache`);
        return cache.coinData[id].data;
    }

    try {
        const response = await axios.get(`${COINGECKO_API}/coins/${id}`, {
            params: {
                localization: false,
                tickers: false,
                market_data: true,
                community_data: false,
                developer_data: false,
                sparkline: false,
            },
        });

        cache.coinData[id] = {
            data: response.data,
            timestamp: now,
        };
        return response.data;
    } catch (error) {
        console.error(`Error fetching data for coin ${id}:`, error);
        if (cache.coinData[id]) {
            console.warn(`Returning expired cache for coin ${id} due to API error`);
            return cache.coinData[id].data;
        }
        return null;
    }
};
