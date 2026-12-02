import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/layout/Layout';

import Home from './pages/Home';
import Menu from './pages/Menu';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import PastOrders from './pages/PastOrders';
import NotFound from './pages/NotFound';

function App() {
    return (
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <ToastProvider>
                <CartProvider>
                    <Routes>
                        <Route path="/" element={<Layout />}>
                            <Route index element={<Home />} />
                            <Route path="menu" element={<Menu />} />
                            <Route path="urun/:id" element={<ProductDetail />} />
                            <Route path="sepet" element={<Cart />} />
                            <Route path="siparis" element={<Checkout />} />
                            <Route path="siparis-onay" element={<OrderConfirmation />} />
                            <Route path="siparislerim" element={<PastOrders />} />
                            <Route path="*" element={<NotFound />} />
                        </Route>
                    </Routes>
                </CartProvider>
            </ToastProvider>
        </BrowserRouter>
    );
}

export default App;
