import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Badge from '../ui/Badge';

const CartIcon = () => {
    const { cartCount } = useCart();

    return (
        <Link
            to="/sepet"
            className="relative flex items-center text-gray-700 hover:text-ana-renk-600 transition-colors p-1"
            aria-label="Sepet"
        >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-2 h-5 min-w-[20px] flex items-center justify-center px-1 text-[11px]">
                    {cartCount}
                </Badge>
            )}
        </Link>
    );
};

export default CartIcon;
