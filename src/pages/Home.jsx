import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Star, Clock, Truck, Flame, Tag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import products from '../data/products.json';
import ProductList from '../components/product/ProductList';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getProductPrice } from '../utils/price';

const categories = [
    { name: 'Ana Yemekler', image: '/images/products/hunkar-begendi.png' },
    { name: 'Burgerler', image: '/images/products/classic-cheeseburger.png' },
    { name: 'Pizzalar', image: '/images/products/pepperoni-pizza.png' },
    { name: 'Salatalar', image: '/images/products/ton-balikli-salata.png' },
    { name: 'İçecekler', image: '/images/products/limonata.png' },
    { name: 'Tatlılar', image: '/images/products/san-sebastian.png' },
];

const Home = () => {
    const { addToCart } = useCart();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const popularProducts = products.filter((p) => p.isPopular);
    const dealProduct = products.find((p) => p.discount > 0) || products[0];

    const handleSearch = (query) => {
        const trimmed = query.trim();
        if (trimmed) {
            navigate(`/menu?q=${encodeURIComponent(trimmed)}`);
        } else {
            navigate('/menu');
        }
    };

    const handleAdd = (product) => {
        addToCart(product);
        showToast(`${product.name} sepete eklendi!`);
    };

    return (
        <div className="space-y-12 pb-12">
            {/* Restoran Tanıtım Banner'ı ve Arama Çubuğu */}
            <section className="relative py-20 md:py-28 flex items-center justify-center bg-gray-900 overflow-hidden">
                <img
                    src="/images/products/hunkar-begendi.png"
                    alt="RumeliSepeti Banner"
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="relative z-10 text-center px-4 max-w-3xl mx-auto text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                        Rumeli Lezzetleri <span className="text-ana-renk-400">Kapınıza Gelsin</span>
                    </h1>
                    <p className="text-lg text-gray-200 mb-8">
                        Geleneksel ana yemekler, taze burgerler, taş fırın pizzalar ve tatlılar dakikalar içinde kapınızda.
                    </p>

                    {/* Arama Çubuğu */}
                    <div className="max-w-xl mx-auto mb-6">
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                            onSubmit={handleSearch}
                            placeholder="Ne yemek istersiniz? (Örn: Cheeseburger, Köfte, Pizza...)"
                            showButton={true}
                        />
                    </div>

                    <Link to="/menu">
                        <Button size="lg" className="rounded-full px-8">
                            Menüyü Keşfet <ArrowRight className="ml-2" size={18} />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Günün Fırsatı / Kampanya Alanı */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-r from-ana-renk-600 to-ana-renk-700 rounded-2xl p-6 md:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-3 max-w-xl">
                        <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                            <Flame size={14} />
                            <span>Günün Fırsatı &amp; Kampanya</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold">
                            İlk Siparişinize Özel %20 İndirim!
                        </h2>
                        <p className="text-ana-renk-100 text-sm md:text-base">
                            Sepetinizde{' '}
                            <span className="inline-flex items-center gap-1 bg-white text-ana-renk-700 font-bold px-2 py-0.5 rounded mx-1">
                                <Tag size={14} /> YENI20
                            </span>{' '}
                            kupon kodunu kullanın, anında %20 indirim kazanın.
                        </p>
                    </div>

                    {dealProduct && (
                        <div className="bg-white text-gray-900 rounded-xl p-4 flex items-center gap-4 w-full md:w-auto shadow-sm">
                            <img
                                src={dealProduct.image}
                                alt={dealProduct.name}
                                className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <span className="text-xs font-bold text-red-600">
                                    %{dealProduct.discount} İndirimli Fırsat
                                </span>
                                <h3 className="font-bold text-gray-900">{dealProduct.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-gray-400 line-through">₺{dealProduct.price}</span>
                                    <span className="font-bold text-ana-renk-600">₺{getProductPrice(dealProduct)}</span>
                                </div>
                            </div>
                            <Link to={`/urun/${dealProduct.id}`}>
                                <Button size="sm">İncele</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Kategorilere Hızlı Erişim Kartları */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Kategoriler</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {categories.map((cat) => (
                        <Link
                            key={cat.name}
                            to={`/menu?category=${encodeURIComponent(cat.name)}`}
                            className="group relative h-36 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all"
                        >
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/45 group-hover:bg-black/55 transition-colors" />
                            <div className="absolute inset-0 flex items-center justify-center p-2 text-center">
                                <span className="text-white text-base md:text-lg font-bold">{cat.name}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Öne Çıkan / Popüler Ürünler */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Öne Çıkan Lezzetler</h2>
                    <Link to="/menu" className="text-ana-renk-600 font-medium flex items-center hover:underline text-sm">
                        Tümünü Gör <ChevronRight size={18} />
                    </Link>
                </div>

                <ProductList products={popularProducts.slice(0, 6)} onAdd={handleAdd} />
            </section>

            {/* Neden RumeliSepeti? */}
            <section className="bg-white py-10 border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-ana-renk-50 text-ana-renk-600 rounded-full flex items-center justify-center mb-3">
                            <Star size={28} />
                        </div>
                        <h3 className="font-bold text-base mb-1">Taze Malzemeler</h3>
                        <p className="text-sm text-gray-500">Günlük hazırlanan taze ve kaliteli lezzetler.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-ana-renk-50 text-ana-renk-600 rounded-full flex items-center justify-center mb-3">
                            <Clock size={28} />
                        </div>
                        <h3 className="font-bold text-base mb-1">Hızlı Teslimat</h3>
                        <p className="text-sm text-gray-500">Ortalama 30-45 dakikada sıcak teslimat.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-ana-renk-50 text-ana-renk-600 rounded-full flex items-center justify-center mb-3">
                            <Truck size={28} />
                        </div>
                        <h3 className="font-bold text-base mb-1">Kolay Sipariş</h3>
                        <p className="text-sm text-gray-500">Kapıda nakit, kart veya online ödeme imkanı.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
