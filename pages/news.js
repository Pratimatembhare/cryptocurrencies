import Layout from '@/components/Layout';

export default function News() {
    return (
        <Layout title="Crypto News">
            <div className="text-center py-20">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Latest News</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    Breaking cryptocurrency news and updates coming soon.
                </p>
            </div>
        </Layout>
    );
}
