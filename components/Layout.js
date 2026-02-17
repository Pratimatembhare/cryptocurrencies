import Head from 'next/head';
import Link from 'next/link';
import Footer from './Footer';
import TopCoinsWidget from './TopCoinsWidget';
import Navbar from './Navbar';

export default function Layout({ children, title = 'Crypto Tracker - SEO Optimized' }) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <Head>
                <title>{title}</title>
                <meta name="description" content="Track top cryptocurrencies with real-time data" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-8">
                {children}
            </main>

            <TopCoinsWidget />
            <Footer />
        </div>
    );
}
