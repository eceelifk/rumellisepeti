import React from 'react';
import { Clock, Calendar } from 'lucide-react';
import AddressForm from './AddressForm';
import PaymentOptions from './PaymentOptions';
import CreditCardForm from './CreditCardForm';
import Button from '../ui/Button';
import { cn } from '../../utils/cn';

const CheckoutForm = ({
    address,
    setAddress,
    deliveryTimeType,
    setDeliveryTimeType,
    scheduledTime,
    setScheduledTime,
    paymentMethod,
    setPaymentMethod,
    cardDetails,
    setCardDetails,
    orderNote,
    setOrderNote,
    errors,
    loading,
    onSubmit,
}) => {
    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <AddressForm address={address} setAddress={setAddress} errors={errors} />
            </section>

            {/* Teslimat Zamanı Seçimi */}
            <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Teslimat Zamanı</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                        type="button"
                        onClick={() => setDeliveryTimeType('Hemen')}
                        className={cn(
                            'flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all',
                            deliveryTimeType === 'Hemen'
                                ? 'border-ana-renk-600 bg-ana-renk-50 text-ana-renk-700'
                                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                        )}
                    >
                        <Clock size={20} />
                        <div>
                            <div className="font-medium text-sm">Hemen</div>
                            <div className="text-xs opacity-75">Tahmini 30-45 dakika</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => setDeliveryTimeType('İleri Tarih/Saat')}
                        className={cn(
                            'flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all',
                            deliveryTimeType === 'İleri Tarih/Saat'
                                ? 'border-ana-renk-600 bg-ana-renk-50 text-ana-renk-700'
                                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                        )}
                    >
                        <Calendar size={20} />
                        <div>
                            <div className="font-medium text-sm">İleri Tarih / Saat</div>
                            <div className="text-xs opacity-75">İstediğiniz saati seçin</div>
                        </div>
                    </button>
                </div>

                {deliveryTimeType === 'İleri Tarih/Saat' && (
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Teslimat Tarihi ve Saati *
                        </label>
                        <input
                            type="datetime-local"
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className={cn(
                                'w-full sm:w-auto px-4 py-2 border rounded-lg focus:ring-2 focus:ring-ana-renk-500 outline-none',
                                errors.scheduledTime ? 'border-red-500 bg-red-50' : 'border-gray-300'
                            )}
                        />
                        {errors.scheduledTime && (
                            <span className="text-sm text-red-500 mt-1 block">{errors.scheduledTime}</span>
                        )}
                    </div>
                )}
            </section>

            {/* Ödeme Yöntemi */}
            <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <PaymentOptions method={paymentMethod} setMethod={setPaymentMethod} />

                {paymentMethod === 'Online Ödeme' && (
                    <CreditCardForm
                        cardDetails={cardDetails}
                        setCardDetails={setCardDetails}
                        errors={errors}
                    />
                )}
            </section>

            {/* Sipariş Notu */}
            <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <label className="block text-lg font-semibold text-gray-900 mb-2">
                    Sipariş Notu
                </label>
                <textarea
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Zile basmayın, kapıya bırakın vb..."
                    rows="2"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ana-renk-500 focus:border-transparent outline-none"
                />
            </section>

            <Button type="submit" size="lg" isLoading={loading} className="w-full lg:hidden">
                Siparişi Onayla
            </Button>
        </form>
    );
};

export default CheckoutForm;
