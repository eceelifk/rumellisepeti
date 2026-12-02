import React from 'react';
import { CreditCard, Banknote, Globe } from 'lucide-react';
import { cn } from '../../utils/cn';

const PaymentOptions = ({ method, setMethod }) => {
    const options = [
        { id: 'Kapıda Nakit', name: 'Kapıda Nakit', icon: Banknote },
        { id: 'Kapıda Kredi Kartı', name: 'Kapıda Kart', icon: CreditCard },
        { id: 'Online Ödeme', name: 'Online', icon: Globe },
    ];

    return (
        <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ödeme Yöntemi</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {options.map((option) => (
                    <button
                        key={option.id}
                        type="button"
                        onClick={() => setMethod(option.id)}
                        className={cn(
                            'flex items-center sm:flex-col justify-center p-4 rounded-xl border-2 transition-all gap-2',
                            method === option.id
                                ? 'border-ana-renk-600 bg-ana-renk-50 text-ana-renk-700'
                                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                        )}
                    >
                        <option.icon size={22} />
                        <span className="text-sm font-medium">{option.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PaymentOptions;
