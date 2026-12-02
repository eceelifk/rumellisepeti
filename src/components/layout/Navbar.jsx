import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, X, UtensilsCrossed } from 'lucide-react';
import { cn } from '../../utils/cn';
import CartIcon from '../cart/CartIcon';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { to: '/', label: 'Ana Sayfa' },
        { to: '/menu', label: 'Menü' },
        { to: '/siparislerim', label: 'Siparişlerim' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-ana-renk-600">
                        <UtensilsCrossed size={24} />
                        <span>RumeliSepeti</span>
                    </Link>

                    {/* Masaüstü Menü Linkleri */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={cn(
                                    'text-sm font-medium transition-colors hover:text-ana-renk-600',
                                    isActive(link.to) ? 'text-ana-renk-600 font-semibold' : 'text-gray-600'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Sağ Alan: Sepet ve Mobil Menü Butonu */}
                    <div className="flex items-center gap-4">
                        <CartIcon />

                        <button
                            type="button"
                            className="md:hidden text-gray-600 hover:text-gray-900 p-1"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Menüyü Aç"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobil Hamburger Menü */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-4 py-3 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={cn(
                                    'block px-3 py-2 rounded-lg text-base font-medium',
                                    isActive(link.to)
                                        ? 'bg-ana-renk-50 text-ana-renk-600'
                                        : 'text-gray-700 hover:bg-gray-50'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
