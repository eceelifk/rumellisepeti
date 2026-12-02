import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import products from '../data/products.json';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import QuantitySelector from '../components/ui/QuantitySelector';
import ExtraOptions from '../components/product/ExtraOptions';
import { cn } from '../utils/cn';
import { getProductPrice, calculateItemUnitPrice } from '../utils/price';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { showToast } = useToast();

    const product = products.find((p) => p.id === id);

    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedExtras, setSelectedExtras] = useState([]);
    const [note, setNote] = useState('');

    useEffect(() => {
        if (product) {
            setSelectedSize(product.sizes && product.sizes.length > 0 ? product.sizes[0] : null);
            setSelectedExtras([]);
            setQuantity(1);
            setNote('');
        }
    }, [product]);

    if (!product) {
        return (
            <div className="max-w-3xl mx-auto py-16 text-center px-4">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Ürün bulunamadı</h2>
                <Button onClick={() => navigate('/menu')}>Menüye Dön</Button>
            </div>
        );
    }

    const handleExtraToggle = (extra) => {
        const exists = selectedExtras.some((e) => e.name === extra.name);
        if (exists) {
            setSelectedExtras((prev) => prev.filter((e) => e.name !== extra.name));
        } else {
            setSelectedExtras((prev) => [...prev, extra]);
        }
    };

    const unitPrice = calculateItemUnitPrice(product, selectedSize, selectedExtras);
    const totalPrice = unitPrice * quantity;
    const baseDiscountedPrice = getProductPrice(product);

    const handleAddToCart = () => {
        addToCart(product, quantity, selectedSize, selectedExtras, note);
        showToast(`${quantity}x ${product.name} sepete eklendi!`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-600 hover:text-gray-900 mb-6 font-medium"
            >
                <ArrowLeft size={20} className="mr-2" />
                Geri Dön
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {/* Sol Taraf: Görsel ve Besin Değerleri */}
                <div className="space-y-6">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-gray-100">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/600x400?text=Resim+Yok';
                            }}
                        />
                    </div>

                    {product.nutrition && (
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="font-semibold mb-4 flex items-center text-gray-900">
                                <Info size={18} className="mr-2 text-ana-renk-600" />
                                Besin Değerleri (1 Porsiyon)
                            </h3>
                            <div className="grid grid-cols-4 gap-3 text-center">
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="text-xs text-gray-500 mb-1">Kalori</div>
                                    <div className="font-bold text-gray-900">{product.nutrition.calories} kcal</div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="text-xs text-gray-500 mb-1">Protein</div>
                                    <div className="font-bold text-gray-900">{product.nutrition.protein}g</div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="text-xs text-gray-500 mb-1">Karb</div>
                                    <div className="font-bold text-gray-900">{product.nutrition.carbs}g</div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="text-xs text-gray-500 mb-1">Yağ</div>
                                    <div className="font-bold text-gray-900">{product.nutrition.fat}g</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sağ Taraf: Bilgiler ve Seçenekler */}
                <div className="flex flex-col">
                    <div className="mb-6 pb-6 border-b border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{product.category}</Badge>
                            {product.discount > 0 && (
                                <Badge variant="danger">%{product.discount} İndirim</Badge>
                            )}
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                        <p className="text-gray-600 leading-relaxed mb-4">{product.description}</p>
                        <div className="flex items-baseline gap-2">
                            {product.discount > 0 && (
                                <span className="text-lg text-gray-400 line-through">₺{product.price}</span>
                            )}
                            <span className="text-2xl font-bold text-ana-renk-600">₺{baseDiscountedPrice}</span>
                        </div>
                    </div>

                    <div className="space-y-6 mb-8 flex-1">
                        {/* Porsiyon Seçimi */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3">Porsiyon Seçimi</h3>
                                <div className="flex flex-wrap gap-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size.name}
                                            type="button"
                                            onClick={() => setSelectedSize(size)}
                                            className={cn(
                                                'px-4 py-2 rounded-lg border-2 font-medium transition-colors',
                                                selectedSize?.name === size.name
                                                    ? 'border-ana-renk-600 bg-ana-renk-50 text-ana-renk-700'
                                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            )}
                                        >
                                            {size.name}
                                            {size.price > 0 && ` (+₺${size.price})`}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Ekstra Malzemeler */}
                        <ExtraOptions
                            extras={product.extras}
                            selectedExtras={selectedExtras}
                            onToggle={handleExtraToggle}
                        />

                        {/* Sipariş Notu */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Sipariş Notu</h3>
                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Örn: Acısız olsun, soğan olmasın..."
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ana-renk-500 outline-none h-24 resize-none"
                            />
                        </div>
                    </div>

                    {/* Adet ve Sepete Ekle */}
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center">
                        <QuantitySelector
                            quantity={quantity}
                            onIncrease={() => setQuantity((q) => q + 1)}
                            onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                        />
                        <Button
                            size="lg"
                            className="flex-1 flex justify-between items-center"
                            onClick={handleAddToCart}
                        >
                            <span>Sepete Ekle</span>
                            <span className="bg-white/20 px-2.5 py-0.5 rounded text-sm">
                                ₺{totalPrice}
                            </span>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
