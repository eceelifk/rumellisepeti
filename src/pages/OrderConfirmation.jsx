import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, MapPin, CreditCard } from 'lucide-react';
import confetti from 'canvas-confetti';
import Button from '../components/ui/Button';

const OrderConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { order } = location.state || {};

    useEffect(() => {
        if (order) {
            confetti({
                particleCount: 80,
                spread: 65,
                origin: { y: 0.6 },
            });
        } else {
            navigate('/');
        }
    }, [order, navigate]);

    if (!order) return null;

    const estimatedDelivery =
        order.deliveryTimeType === 'İleri Tarih/Saat' && order.scheduledTime
            ? new Date(order.scheduledTime).toLocaleString('tr-TR')
            : '30 - 45 Dakika';

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6 animate-bounce">
                    <CheckCircle size={48} />
                </div>

                <h1 className="text-3xl font-bold mb-2 text-gray-900">
                    Siparişiniz Başarıyla Alındı!
                </h1>
                <p className="text-gray-600 mb-6">
                    Sipariş Numaranız:{' '}
                    <span className="font-bold text-gray-900">{order.orderNumber}</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left bg-gray-50 p-4 rounded-xl mb-6 text-sm">
                    <div className="flex items-start gap-2.5">
                        <Clock size={18} className="text-ana-renk-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <div className="font-semibold text-gray-900">Tahmini Teslimat</div>
                            <div className="text-gray-600">{estimatedDelivery}</div>
                        </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                        <CreditCard size={18} className="text-ana-renk-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <div className="font-semibold text-gray-900">Ödeme Yöntemi</div>
                            <div className="text-gray-600">{order.paymentMethod}</div>
                        </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                        <MapPin size={18} className="text-ana-renk-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <div className="font-semibold text-gray-900">Teslimat Adresi</div>
                            <div className="text-gray-600 line-clamp-2">
                                {order.address?.neighborhood}, {order.address?.district}/{order.address?.city}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sipariş Özeti */}
                <div className="text-left border border-gray-200 rounded-xl p-5 mb-8">
                    <h2 className="font-bold text-gray-900 mb-3">Sipariş Özeti</h2>
                    <div className="space-y-2 mb-4 pb-4 border-b border-gray-100 text-sm">
                        {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-gray-700">
                                <span>
                                    {item.quantity}x {item.productName || item.product?.name}
                                    {item.size ? ` (${item.size})` : ''}
                                </span>
                                <span className="font-medium">₺{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-1.5 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Ara Toplam</span>
                            <span>₺{Number(order.subtotal).toFixed(2)}</span>
                        </div>
                        {order.discount > 0 && (
                            <div className="flex justify-between text-green-600">
                                <span>İndirim</span>
                                <span>-₺{Number(order.discount).toFixed(2)}</span>
                            </div>
                        )}
                        <div className="flex justify-between text-gray-600">
                            <span>KDV (%10)</span>
                            <span>₺{Number(order.tax).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-100">
                            <span>Toplam Tutar</span>
                            <span className="text-ana-renk-600">₺{Number(order.total).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    <Link to="/siparislerim">
                        <Button variant="outline" size="lg">Siparişlerimi Görüntüle</Button>
                    </Link>
                    <Link to="/">
                        <Button size="lg">Ana Sayfa</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmation;
