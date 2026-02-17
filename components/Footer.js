import Link from 'next/link';
import { FaTwitter, FaGithub, FaDiscord, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Branding Section */}
                    <div>
                        <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4 block">
                            CryptoTracker
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Real-time cryptocurrency data, market trends, and analysis designed for modern investors.
                        </p>
                        <div className="flex space-x-4">
                            <SocialLink href="https://twitter.com" icon={<FaTwitter />} label="Twitter" />
                            <SocialLink href="https://github.com" icon={<FaGithub />} label="GitHub" />
                            <SocialLink href="https://discord.com" icon={<FaDiscord />} label="Discord" />
                            <SocialLink href="https://linkedin.com" icon={<FaLinkedin />} label="LinkedIn" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                        <ul className="space-y-3">
                            <FooterLink href="/" label="Home" />
                            <FooterLink href="/market" label="Market" />
                            <FooterLink href="/exchanges" label="Exchanges" />
                            <FooterLink href="/news" label="Crypto News" />
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Resources</h3>
                        <ul className="space-y-3">
                            <FooterLink href="/about" label="About Us" />
                            <FooterLink href="/api-docs" label="API Documentation" />
                            <FooterLink href="/privacy" label="Privacy Policy" />
                            <FooterLink href="/terms" label="Terms of Service" />
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Stay Updated</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                            Subscribe to our newsletter for the latest crypto updates and market insights.
                        </p>
                        <form className="flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} CryptoTracker. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon, label }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
            aria-label={label}
        >
            {icon}
        </a>
    );
}

function FooterLink({ href, label }) {
    return (
        <li>
            <Link href={href} className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                {label}
            </Link>
        </li>
    );
}
