import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import CouponInput from '../components/form/CouponInput';
import Button from '../components/ui/Button';

const Cart = () => {
    const { cart, cartCount, clearCart } = useCart();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleClearCart = () => {
        clearCart();
        showToast('Sepet temizlendi.', 'success');
    };

    if (cart.length === 0) {
        return (
            <div className="max-w-3xl mx-auto py-16 px-4 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-6">
                    <ShoppingBag size={44} className="text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2 text-gray-900">Sepetiniz Boş</h2>
                <p className="text-gray-500 mb-8">
                    Henüz sepetinize ürün eklemediniz. Lezzetli yemeklerimizi keşfetmek için menüye göz atın.
                </p>
                <Link to="/menu">
                    <Button size="lg">Menüye Git</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Sepetim ({cartCount} Ürün)</h1>
                <Button variant="outline" size="sm" onClick={handleClearCart} className="text-red-600 border-red-200 hover:bg-red-50">
                    <Trash2 size={16} className="mr-1.5" />
                    Sepeti Temizle
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                {/* Sepet Ürün Listesi */}
                <div className="md:col-span-7 lg:col-span-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    {cart.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}

                    <div className="mt-6 pt-4 border-t border-gray-100">
                        <Link
                            to="/menu"
                            className="inline-flex items-center text-ana-renk-600 font-medium hover:underline text-sm"
                        >
                            <ArrowLeft size={16} className="mr-1.5" />
                            Alışverişe Devam Et
                        </Link>
                    </div>
                </div>

                {/* Sağ Panel: Kupon ve Özet */}
                <div className="md:col-span-5 lg:col-span-4 sticky top-24">
                    <CartSummary onCheckout={() => navigate('/siparis')}>
                        <CouponInput />
                    </CartSummary>
                </div>
            </div>
        </div>
    );
};

export default Cart;
