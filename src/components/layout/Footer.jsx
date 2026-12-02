import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-3 text-ana-renk-500">
                            RumeliSepeti
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Sıcak ve taze lezzetleri en hızlı şekilde kapınıza getiriyoruz.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-base font-semibold mb-4 text-white">Hızlı Erişim</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="text-gray-400 hover:text-ana-renk-500">Ana Sayfa</Link></li>
                            <li><Link to="/menu" className="text-gray-400 hover:text-ana-renk-500">Menü</Link></li>
                            <li><Link to="/sepet" className="text-gray-400 hover:text-ana-renk-500">Sepetim</Link></li>
                            <li><Link to="/siparislerim" className="text-gray-400 hover:text-ana-renk-500">Siparişlerim</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-base font-semibold mb-4 text-white">İletişim Bilgileri</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-center gap-2">
                                <MapPin size={16} className="text-ana-renk-500 flex-shrink-0" />
                                <span>Silivri, İstanbul</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={16} className="text-ana-renk-500 flex-shrink-0" />
                                <span>0212 555 00 00</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail size={16} className="text-ana-renk-500 flex-shrink-0" />
                                <span>info@rumelisepeti.com</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-base font-semibold mb-4 text-white">Sosyal Medya</h4>
                        <div className="flex gap-3">
                            <a href="#instagram" onClick={(e) => e.preventDefault()} className="p-2 bg-gray-800 rounded-full hover:bg-ana-renk-600 transition-colors" aria-label="Instagram">
                                <Instagram size={18} />
                            </a>
                            <a href="#twitter" onClick={(e) => e.preventDefault()} className="p-2 bg-gray-800 rounded-full hover:bg-ana-renk-600 transition-colors" aria-label="Twitter">
                                <Twitter size={18} />
                            </a>
                            <a href="#facebook" onClick={(e) => e.preventDefault()} className="p-2 bg-gray-800 rounded-full hover:bg-ana-renk-600 transition-colors" aria-label="Facebook">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} RumeliSepeti. Tüm hakları saklıdır.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
