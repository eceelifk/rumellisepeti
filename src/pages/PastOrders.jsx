import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Package, Eye, RotateCcw } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getStoredOrders, getOrderItemProduct } from '../utils/orders';

const PastOrders = () => {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const { addToCart } = useCart();
    const { showToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        setOrders(getStoredOrders());
    }, []);

    const getStatusVariant = (status) => {
        switch (status) {
            case 'Teslim Edildi':
                return 'success';
            case 'Hazırlanıyor':
                return 'warning';
            case 'Yolda':
                return 'info';
            default:
                return 'secondary';
        }
    };

    const handleReorder = (order) => {
        let addedCount = 0;
        order.items.forEach((item) => {
            const product = getOrderItemProduct(item);
            if (!product) return;

            const sizeObj =
                item.size && product.sizes
                    ? product.sizes.find((s) => s.name === item.size) || null
                    : null;

            const extraObjs =
                item.extras && product.extras
                    ? product.extras.filter((ex) => item.extras.includes(ex.name))
                    : [];

            addToCart(product, item.quantity || 1, sizeObj, extraObjs, item.note || '');
            addedCount++;
        });

        if (addedCount > 0) {
            showToast('Sipariş ürünleri sepete eklendi!');
            navigate('/sepet');
        } else {
            showToast('Ürünler sepete eklenemedi.', 'error');
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Siparişlerim</h1>

            {orders.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                    <Package size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500 mb-6">Henüz hiç sipariş vermediniz.</p>
                    <Link to="/menu">
                        <Button>Menüye Göz At</Button>
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
                        >
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-4 pb-4 border-b border-gray-100">
                                <div>
                                    <div className="text-lg font-bold text-gray-900">
                                        Sipariş No: {order.orderNumber || `#${order.id}`}
                                    </div>
                                    <div className="text-gray-500 text-sm">
                                        {new Date(order.date).toLocaleDateString('tr-TR', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </div>
                                </div>
                                <Badge variant={getStatusVariant(order.status)}>
                                    {order.status}
                                </Badge>
                            </div>

                            <div className="space-y-2 mb-4">
                                {order.items.map((item, index) => {
                                    const product = getOrderItemProduct(item);
                                    const name = item.productName || product?.name || 'Ürün';
                                    return (
                                        <div key={index} className="flex justify-between text-sm">
                                            <span className="text-gray-700">
                                                {item.quantity}x {name}
                                                {item.size ? ` (${item.size})` : ''}
                                            </span>
                                            <span className="font-medium text-gray-900">
                                                ₺{(item.price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-gray-100">
                                <div className="text-lg font-bold text-ana-renk-600">
                                    Toplam: ₺{Number(order.total).toFixed(2)}
                                </div>

                                <div className="flex gap-3">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setSelectedOrder(order)}
                                    >
                                        <Eye size={16} className="mr-1.5" />
                                        Sipariş Detayı
                                    </Button>
                                    <Button
                                        size="sm"
                                        onClick={() => handleReorder(order)}
                                    >
                                        <RotateCcw size={16} className="mr-1.5" />
                                        Tekrar Sipariş Ver
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Sipariş Detay Modalı */}
            <Modal
                isOpen={!!selectedOrder}
                onClose={() => setSelectedOrder(null)}
                title={`Sipariş Detayı - ${selectedOrder?.orderNumber || ''}`}
            >
                {selectedOrder && (
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500">Durum:</span>
                            <Badge variant={getStatusVariant(selectedOrder.status)}>
                                {selectedOrder.status}
                            </Badge>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Tarih:</span>
                            <span className="font-medium text-gray-900">
                                {new Date(selectedOrder.date).toLocaleString('tr-TR')}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Ödeme Yöntemi:</span>
                            <span className="font-medium text-gray-900">{selectedOrder.paymentMethod}</span>
                        </div>

                        {selectedOrder.address && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <div className="font-semibold text-gray-900 mb-1">Teslimat Adresi</div>
                                <div className="text-gray-600">
                                    {selectedOrder.address.firstName} {selectedOrder.address.lastName} (
                                    {selectedOrder.address.phone})
                                </div>
                                <div className="text-gray-600">
                                    {selectedOrder.address.neighborhood}, {selectedOrder.address.fullAddress},{' '}
                                    {selectedOrder.address.district}/{selectedOrder.address.city}
                                </div>
                            </div>
                        )}

                        <div className="border-t border-gray-100 pt-3">
                            <div className="font-semibold text-gray-900 mb-2">Ürünler</div>
                            <div className="space-y-2">
                                {selectedOrder.items.map((item, i) => {
                                    const product = getOrderItemProduct(item);
                                    const name = item.productName || product?.name || 'Ürün';
                                    return (
                                        <div key={i} className="flex justify-between">
                                            <div>
                                                <div className="font-medium text-gray-800">
                                                    {item.quantity}x {name}
                                                </div>
                                                {item.size && (
                                                    <div className="text-xs text-gray-500">Porsiyon: {item.size}</div>
                                                )}
                                                {item.extras?.length > 0 && (
                                                    <div className="text-xs text-gray-500">
                                                        Ekstra: {item.extras.join(', ')}
                                                    </div>
                                                )}
                                                {item.note && (
                                                    <div className="text-xs text-gray-400 italic">Not: {item.note}</div>
                                                )}
                                            </div>
                                            <span className="font-semibold">
                                                ₺{(item.price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-3 space-y-1">
                            <div className="flex justify-between text-gray-600">
                                <span>Ara Toplam</span>
                                <span>₺{Number(selectedOrder.subtotal).toFixed(2)}</span>
                            </div>
                            {selectedOrder.discount > 0 && (
                                <div className="flex justify-between text-green-600">
                                    <span>İndirim</span>
                                    <span>-₺{Number(selectedOrder.discount).toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-gray-600">
                                <span>KDV</span>
                                <span>₺{Number(selectedOrder.tax).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-base text-gray-900 pt-2 border-t border-gray-100">
                                <span>Toplam</span>
                                <span className="text-ana-renk-600">
                                    ₺{Number(selectedOrder.total).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default PastOrders;
