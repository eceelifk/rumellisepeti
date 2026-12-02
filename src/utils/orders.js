import initialOrders from '../data/orders.json';
import products from '../data/products.json';

const ORDERS_STORAGE_KEY = 'rumeli_orders';

export const getStoredOrders = () => {
    try {
        const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(initialOrders));
        return initialOrders;
    } catch {
        return initialOrders;
    }
};

export const saveNewOrder = (order) => {
    const existing = getStoredOrders();
    const updated = [order, ...existing];
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
};

export const getOrderItemProduct = (item) => {
    if (item.product) return item.product;
    return products.find((p) => p.id === item.productId) || null;
};
