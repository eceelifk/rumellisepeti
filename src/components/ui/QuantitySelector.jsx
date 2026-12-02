import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../utils/cn';

const QuantitySelector = ({ quantity, onIncrease, onDecrease, className }) => {
    return (
        <div className={cn("flex items-center space-x-3", className)}>
            <button
                onClick={onDecrease}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors disabled:opacity-50"
                disabled={quantity <= 1}
            >
                <Minus size={16} />
            </button>
            <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
            <button
                onClick={onIncrease}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
            >
                <Plus size={16} />
            </button>
        </div>
    );
};

export default QuantitySelector;
