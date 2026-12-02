import React, { createContext, useContext, useState, useEffect } from 'react';
import couponsData from '../data/coupons.json';
import { calculateItemUnitPrice } from '../utils/price';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

const KDV_RATE = 0.10;

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('rumeli_cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    const [appliedCoupon, setAppliedCoupon] = useState(() => {
        try {
            const savedCoupon = localStorage.getItem('rumeli_coupon');
            return savedCoupon ? JSON.parse(savedCoupon) : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        localStorage.setItem('rumeli_cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        if (appliedCoupon) {
            localStorage.setItem('rumeli_coupon', JSON.stringify(appliedCoupon));
        } else {
            localStorage.removeItem('rumeli_coupon');
        }
    }, [appliedCoupon]);

    const addToCart = (product, quantity = 1, size = null, extras = [], note = '') => {
        const defaultSize = size || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : null);
        const unitPrice = calculateItemUnitPrice(product, defaultSize, extras);

        const newItem = {
            id: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            product,
            quantity,
            size: defaultSize,
            extras: extras || [],
            note: note || '',
            price: unitPrice,
        };

        setCart((prev) => [...prev, newItem]);
    };

    const removeFromCart = (cartItemId) => {
        setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    };

    const updateQuantity = (cartItemId, quantity) => {
        if (quantity < 1) return;
        setCart((prev) =>
            prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
        );
    };

    const clearCart = () => {
        setCart([]);
        setAppliedCoupon(null);
    };

    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const applyCoupon = (code) => {
        const cleanCode = code.trim().toUpperCase();
        if (!cleanCode) {
            return { success: false, message: 'Lütfen bir kupon kodu giriniz.' };
        }

        const coupon = couponsData.find((c) => c.code === cleanCode && c.isActive);
        if (!coupon) {
            return { success: false, message: 'Geçersiz veya süresi dolmuş kupon kodu.' };
        }

        if (subtotal < coupon.minOrderAmount) {
            return {
                success: false,
                message: `Bu kupon için minimum sepet tutarı ₺${coupon.minOrderAmount} olmalıdır.`,
            };
        }

        setAppliedCoupon(coupon);
        return { success: true, message: `${coupon.code} kuponu uygulandı!` };
    };

    const removeCoupon = () => {
        setAppliedCoupon(null);
    };

    let discountAmount = 0;
    if (appliedCoupon && subtotal >= appliedCoupon.minOrderAmount) {
        if (appliedCoupon.discountType === 'percentage') {
            discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
        } else {
            discountAmount = appliedCoupon.discountValue;
        }
    }
    if (discountAmount > subtotal) {
        discountAmount = subtotal;
    }

    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const tax = Math.round(discountedSubtotal * KDV_RATE * 100) / 100;
    const total = Math.round((discountedSubtotal + tax) * 100) / 100;

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                appliedCoupon,
                applyCoupon,
                removeCoupon,
                subtotal,
                tax,
                discountAmount,
                total,
                cartCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
