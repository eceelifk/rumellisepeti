import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import products from '../data/products.json';
import ProductList from '../components/product/ProductList';
import CategoryFilter from '../components/product/CategoryFilter';
import SearchBar from '../components/ui/SearchBar';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getProductPrice } from '../utils/price';

const categories = [
    { id: 'all', name: 'Tümü' },
    { id: 'Ana Yemekler', name: 'Ana Yemekler' },
    { id: 'Burgerler', name: 'Burgerler' },
    { id: 'Pizzalar', name: 'Pizzalar' },
    { id: 'Salatalar', name: 'Salatalar' },
    { id: 'İçecekler', name: 'İçecekler' },
    { id: 'Tatlılar', name: 'Tatlılar' },
];

const Menu = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { addToCart } = useCart();
    const { showToast } = useToast();

    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [sortBy, setSortBy] = useState('default');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    useEffect(() => {
        setSelectedCategory(searchParams.get('category') || 'all');
        setSearchQuery(searchParams.get('q') || '');
    }, [searchParams]);

    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
        const nextParams = {};
        if (categoryId !== 'all') nextParams.category = categoryId;
        if (searchQuery.trim()) nextParams.q = searchQuery.trim();
        setSearchParams(nextParams);
        setIsMobileFiltersOpen(false);
    };

    const filteredProducts = products
        .filter((product) => {
            const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
            const query = searchQuery.trim().toLocaleLowerCase('tr-TR');
            const nameMatch = product.name.toLocaleLowerCase('tr-TR').includes(query);
            const descMatch = product.description.toLocaleLowerCase('tr-TR').includes(query);
            return categoryMatch && (!query || nameMatch || descMatch);
        })
        .sort((a, b) => {
            if (sortBy === 'price-asc') {
                return getProductPrice(a) - getProductPrice(b);
            }
            if (sortBy === 'price-desc') {
                return getProductPrice(b) - getProductPrice(a);
            }
            return 0;
        });

    const handleAdd = (product) => {
        addToCart(product);
        showToast(`${product.name} sepete eklendi!`);
    };

    const clearFilters = () => {
        setSelectedCategory('all');
        setSearchQuery('');
        setSortBy('default');
        setSearchParams({});
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Masaüstü Kategori Sidebar */}
                <aside className="hidden md:block w-60 flex-shrink-0">
                    <div className="sticky top-24 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-base font-bold text-gray-900 mb-3 px-2">Kategoriler</h3>
                        <CategoryFilter
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onSelectCategory={handleCategoryChange}
                            variant="sidebar"
                        />
                    </div>
                </aside>

                {/* Sağ İçerik: Arama, Sıralama ve Ürün Listesi */}
                <div className="flex-1">
                    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 mb-6">
                        <h1 className="text-3xl font-bold text-gray-900">Menü</h1>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <SearchBar
                                value={searchQuery}
                                onChange={setSearchQuery}
                                placeholder="Ürün ara..."
                                className="sm:w-64"
                            />

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-3 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-ana-renk-500 outline-none"
                                aria-label="Fiyata göre sırala"
                            >
                                <option value="default">Sıralama: Varsayılan</option>
                                <option value="price-asc">Fiyat: Artan (Düşükten Yükseğe)</option>
                                <option value="price-desc">Fiyat: Azalan (Yüksekten Düşüğe)</option>
                            </select>

                            <Button
                                variant="outline"
                                className="md:hidden"
                                onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                            >
                                <Filter size={18} className="mr-1.5" />
                                Kategoriler
                            </Button>
                        </div>
                    </div>

                    {/* Mobil Kategori Filtresi */}
                    {isMobileFiltersOpen && (
                        <div className="md:hidden mb-6 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="font-bold text-gray-900">Kategoriler</h3>
                                <button type="button" onClick={() => setIsMobileFiltersOpen(false)}>
                                    <X size={18} />
                                </button>
                            </div>
                            <CategoryFilter
                                categories={categories}
                                selectedCategory={selectedCategory}
                                onSelectCategory={handleCategoryChange}
                                variant="tabs"
                            />
                        </div>
                    )}

                    {/* Ürün Grid Listesi */}
                    {filteredProducts.length > 0 ? (
                        <ProductList products={filteredProducts} onAdd={handleAdd} />
                    ) : (
                        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
                            <p className="text-gray-500 text-lg mb-4">
                                Aradığınız kriterlere uygun ürün bulunamadı.
                            </p>
                            <Button variant="outline" onClick={clearFilters}>
                                Filtreleri Temizle
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Menu;
