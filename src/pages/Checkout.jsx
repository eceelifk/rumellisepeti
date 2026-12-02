import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import CheckoutForm from '../components/form/CheckoutForm';
import CartSummary from '../components/cart/CartSummary';
import Button from '../components/ui/Button';
import { saveNewOrder } from '../utils/orders';

const Checkout = () => {
    const { cart, subtotal, tax, discountAmount, total, clearCart } = useCart();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [address, setAddress] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        city: '',
        district: '',
        neighborhood: '',
        fullAddress: '',
    });
    const [deliveryTimeType, setDeliveryTimeType] = useState('Hemen');
    const [scheduledTime, setScheduledTime] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Kapıda Nakit');
    const [cardDetails, setCardDetails] = useState({
        cardName: '',
        cardNumber: '',
        expiryDate: '',
        cvc: '',
    });
    const [orderNote, setOrderNote] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (cart.length === 0) {
            navigate('/sepet');
        }
    }, [cart.length, navigate]);

    if (cart.length === 0) return null;

    const validate = () => {
        const newErrors = {};
        const phoneDigits = address.phone.replace(/\D/g, '');

        if (!address.firstName.trim()) newErrors.firstName = 'Ad alanı zorunludur.';
        if (!address.lastName.trim()) newErrors.lastName = 'Soyad alanı zorunludur.';
        if (!phoneDigits) {
            newErrors.phone = 'Telefon numarası zorunludur.';
        } else if (!/^(0?5\d{9})$/.test(phoneDigits)) {
            newErrors.phone = 'Geçerli bir telefon numarası giriniz (Örn: 0555 123 45 67).';
        }
        if (!address.city.trim()) newErrors.city = 'İl alanı zorunludur.';
        if (!address.district.trim()) newErrors.district = 'İlçe alanı zorunludur.';
        if (!address.neighborhood.trim()) newErrors.neighborhood = 'Mahalle alanı zorunludur.';
        if (!address.fullAddress.trim()) newErrors.fullAddress = 'Açık adres alanı zorunludur.';

        if (deliveryTimeType === 'İleri Tarih/Saat' && !scheduledTime) {
            newErrors.scheduledTime = 'Lütfen teslimat tarihi ve saati seçiniz.';
        }

        if (paymentMethod === 'Online Ödeme') {
            if (!cardDetails.cardName.trim()) newErrors.cardName = 'Kart üzerindeki isim zorunludur.';
            if (!cardDetails.cardNumber || cardDetails.cardNumber.replace(/\s/g, '').length < 16) {
                newErrors.cardNumber = '16 haneli kart numarasını giriniz.';
            }
            if (!cardDetails.expiryDate || cardDetails.expiryDate.length < 5) {
                newErrors.expiryDate = 'Son kullanma tarihi giriniz (AA/YY).';
            }
            if (!cardDetails.cvc || cardDetails.cvc.length < 3) {
                newErrors.cvc = '3 haneli CVC kodunu giriniz.';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleOrderSubmit = (e) => {
        e.preventDefault();
        if (!validate()) {
            showToast('Lütfen zorunlu alanları kontrol ediniz.', 'error');
            return;
        }

        setLoading(true);

        setTimeout(() => {
            const orderNum = `RS-${Math.floor(100000 + Math.random() * 900000)}`;
            const newOrder = {
                id: `ord-${Date.now()}`,
                orderNumber: orderNum,
                date: new Date().toISOString(),
                status: 'Hazırlanıyor',
                items: cart.map((item) => ({
                    productId: item.product.id,
                    productName: item.product.name,
                    productImage: item.product.image,
                    quantity: item.quantity,
                    size: item.size ? item.size.name : null,
                    extras: item.extras ? item.extras.map((ex) => ex.name) : [],
                    note: item.note || '',
                    price: item.price,
                    product: item.product,
                })),
                address,
                deliveryTimeType,
                scheduledTime: deliveryTimeType === 'İleri Tarih/Saat' ? scheduledTime : null,
                paymentMethod,
                orderNote,
                subtotal,
                tax,
                discount: discountAmount,
                total,
            };

            saveNewOrder(newOrder);
            clearCart();
            setLoading(false);
            navigate('/siparis-onay', { state: { order: newOrder } });
        }, 800);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Sipariş Formu</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2">
                    <CheckoutForm
                        address={address}
                        setAddress={setAddress}
                        deliveryTimeType={deliveryTimeType}
                        setDeliveryTimeType={setDeliveryTimeType}
                        scheduledTime={scheduledTime}
                        setScheduledTime={setScheduledTime}
                        paymentMethod={paymentMethod}
                        setPaymentMethod={setPaymentMethod}
                        cardDetails={cardDetails}
                        setCardDetails={setCardDetails}
                        orderNote={orderNote}
                        setOrderNote={setOrderNote}
                        errors={errors}
                        loading={loading}
                        onSubmit={handleOrderSubmit}
                    />
                </div>

                {/* Sağ Panel: Sepet İçeriği ve Özet */}
                <div className="sticky top-24 space-y-4">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="text-base font-bold text-gray-900 mb-3">Sepet İçeriği</h3>
                        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                            {cart.map((item) => (
                                <div key={item.id} className="flex justify-between text-sm border-b border-gray-50 pb-2 last:border-0">
                                    <div>
                                        <span className="font-medium text-gray-800">
                                            {item.quantity}x {item.product.name}
                                        </span>
                                        {item.size && (
                                            <span className="block text-xs text-gray-500">{item.size.name}</span>
                                        )}
                                    </div>
                                    <span className="font-semibold text-gray-900 whitespace-nowrap ml-2">
                                        ₺{item.price * item.quantity}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <CartSummary hideCheckoutButton={true}>
                        <Button
                            type="button"
                            size="lg"
                            isLoading={loading}
                            onClick={handleOrderSubmit}
                            className="w-full hidden lg:inline-flex"
                        >
                            Siparişi Onayla
                        </Button>
                    </CartSummary>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
