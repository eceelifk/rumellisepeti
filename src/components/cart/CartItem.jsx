import React from 'react';
import { Trash2 } from 'lucide-react';
import QuantitySelector from '../ui/QuantitySelector';
import { useCart } from '../../context/CartContext';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();
    const { id, product, quantity, size, extras, note, price } = item;

    return (
        <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
            <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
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

            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start gap-2">
                        <div>
                            <h3 className="font-semibold text-gray-900 text-lg">{product.name}</h3>
                            <p className="text-xs text-gray-500">Birim Fiyat: ₺{price}</p>
                        </div>
                        <span className="font-bold text-gray-900 text-lg">₺{price * quantity}</span>
                    </div>

                    <div className="mt-1.5 text-sm text-gray-600 space-y-0.5">
                        {size && <span className="block">Porsiyon: {size.name}</span>}
                        {extras?.length > 0 && (
                            <span className="block text-xs text-gray-500">
                                Ekstra: {extras.map((e) => e.name).join(', ')}
                            </span>
                        )}
                    </div>

                    {note && (
                        <p className="mt-1.5 text-xs text-gray-500 italic">Not: {note}</p>
                    )}
                </div>

                <div className="flex items-center justify-between mt-4">
                    <QuantitySelector
                        quantity={quantity}
                        onIncrease={() => updateQuantity(id, quantity + 1)}
                        onDecrease={() => updateQuantity(id, quantity - 1)}
                    />

                    <button
                        type="button"
                        onClick={() => removeFromCart(id)}
                        className="text-red-500 hover:text-red-600 text-sm font-medium flex items-center px-2 py-1 rounded hover:bg-red-50 transition-colors"
                    >
                        <Trash2 size={16} className="mr-1" />
                        Sil
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartItem;
