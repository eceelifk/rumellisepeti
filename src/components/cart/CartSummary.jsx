import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';

const CartSummary = ({ onCheckout, hideCheckoutButton = false, children }) => {
    const { subtotal, tax, discountAmount, total, appliedCoupon } = useCart();

    return (
        <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm h-fit">
            <h2 className="text-lg font-bold mb-4 text-gray-900">Sipariş Özeti</h2>

            <div className="space-y-2.5 mb-4 pb-4 border-b border-red-100 text-sm">
                <div className="flex justify-between text-gray-600">
                    <span>Ara Toplam</span>
                    <span>₺{subtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                    <div className="flex justify-between text-ana-renk-600 font-medium">
                        <span>İndirim ({appliedCoupon?.code})</span>
                        <span>-₺{discountAmount.toFixed(2)}</span>
                    </div>
                )}

                <div className="flex justify-between text-gray-600">
                    <span>KDV (%10)</span>
                    <span>₺{tax.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                <span>Toplam Tutar</span>
                <span className="text-ana-renk-600">₺{total.toFixed(2)}</span>
            </div>

            {children}

            {!hideCheckoutButton && (
                onCheckout ? (
                    <Button onClick={onCheckout} size="lg" className="w-full">
                        Siparişi Tamamla
                    </Button>
                ) : (
                    <Link to="/siparis" className="block">
                        <Button size="lg" className="w-full">
                            Siparişi Tamamla
                        </Button>
                    </Link>
                )
            )}
        </div>
    );
};

export default CartSummary;
