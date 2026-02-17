import { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes, FaSearch } from 'react-icons/fa';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm shadow-md transition-all duration-300">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 text-2xl font-bold text-blue-600 dark:text-blue-400 group">
                        <img src="/logo.svg" alt="CryptoTracker Logo" className="w-8 h-8 rounded-lg shadow-sm group-hover:scale-110 transition-transform" />
                        CryptoTracker
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink href="/">Home</NavLink>
                        <NavLink href="/market">Market</NavLink>
                        <NavLink href="/exchanges">Exchanges</NavLink>
                        <NavLink href="/news">News</NavLink>
                    </div>

                    {/* Search Bar */}
                    <div className="hidden md:block relative">
                        <input
                            type="text"
                            placeholder="Search coins..."
                            className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 transition-all"
                        />
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-600 dark:text-gray-300 text-2xl focus:outline-none"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isOpen && (
                    <div className="md:hidden mt-4 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 p-4 absolute left-4 right-4 top-16 animate-fade-in-down">
                        <div className="flex flex-col space-y-4">
                            <MobileNavLink href="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
                            <MobileNavLink href="/market" onClick={() => setIsOpen(false)}>Market</MobileNavLink>
                            <MobileNavLink href="/exchanges" onClick={() => setIsOpen(false)}>Exchanges</MobileNavLink>
                            <MobileNavLink href="/news" onClick={() => setIsOpen(false)}>News</MobileNavLink>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search coins..."
                                    className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                                />
                                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}

function NavLink({ href, children }) {
    return (
        <Link href={href} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
            {children}
        </Link>
    );
}

function MobileNavLink({ href, onClick, children }) {
    return (
        <Link href={href} onClick={onClick} className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium text-lg border-b border-gray-100 dark:border-gray-700 pb-2">
            {children}
        </Link>
    );
}
