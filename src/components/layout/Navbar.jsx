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
        <nav className="sticky top-0 z-40 bg-white border-b-2 border-ana-renk-600 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-ana-renk-600">
                        <span className="p-1.5 rounded-lg bg-ana-renk-600 text-white">
                            <UtensilsCrossed size={20} />
                        </span>
                        <span>RumeliSepeti</span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={cn(
                                    'text-sm font-medium transition-colors px-3 py-1.5 rounded-lg',
                                    isActive(link.to)
                                        ? 'bg-ana-renk-600 text-white font-semibold'
                                        : 'text-gray-700 hover:text-ana-renk-600 hover:bg-ana-renk-50'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side: Cart & Mobile Menu Button */}
                    <div className="flex items-center gap-4">
                        <CartIcon />

                        <button
                            type="button"
                            className="md:hidden text-ana-renk-600 hover:bg-ana-renk-50 p-1.5 rounded-lg"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Menüyü Aç"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Hamburger Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-ana-renk-100">
                    <div className="px-4 py-3 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={cn(
                                    'block px-3 py-2 rounded-lg text-base font-medium',
                                    isActive(link.to)
                                        ? 'bg-ana-renk-600 text-white'
                                        : 'text-gray-700 hover:bg-ana-renk-50 hover:text-ana-renk-600'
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
