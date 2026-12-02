import React, { useState } from 'react';
import { Tag, X } from 'lucide-react';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const CouponInput = () => {
    const { appliedCoupon, applyCoupon, removeCoupon } = useCart();
    const { showToast } = useToast();
    const [code, setCode] = useState('');
    const [feedback, setFeedback] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = applyCoupon(code);
        setFeedback(result);
        if (result.success) {
            showToast(result.message, 'success');
            setCode('');
        }
    };

    return (
        <div className="mb-5 pb-5 border-b border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
                Kupon / İndirim Kodu
            </label>

            {appliedCoupon ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 text-green-800 px-3 py-2 rounded-lg text-sm">
                    <div className="flex items-center gap-2 font-medium">
                        <Tag size={16} />
                        <span>
                            {appliedCoupon.code} (
                            {appliedCoupon.discountType === 'percentage'
                                ? `%${appliedCoupon.discountValue}`
                                : `₺${appliedCoupon.discountValue}`}{' '}
                            indirim)
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            removeCoupon();
                            setFeedback(null);
                        }}
                        className="text-green-700 hover:text-green-900"
                        aria-label="Kuponu kaldır"
                    >
                        <X size={16} />
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Örn: YENI20"
                        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-ana-renk-500 focus:border-transparent outline-none uppercase"
                    />
                    <Button type="submit" variant="secondary" size="md">
                        Uygula
                    </Button>
                </form>
            )}

            {feedback && !feedback.success && (
                <p className="text-xs text-red-600 mt-1.5">{feedback.message}</p>
            )}
        </div>
    );
};

export default CouponInput;
