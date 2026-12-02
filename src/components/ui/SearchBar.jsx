import React from 'react';
import { Search } from 'lucide-react';
import { cn } from '../../utils/cn';

const SearchBar = ({
    value,
    onChange,
    onSubmit,
    placeholder = 'Yemek veya ürün ara...',
    className,
    showButton = false,
}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) onSubmit(value);
    };

    return (
        <form onSubmit={handleSubmit} className={cn('flex items-center gap-2', className)}>
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ana-renk-500 focus:border-transparent outline-none"
                />
            </div>
            {showButton && (
                <button
                    type="submit"
                    className="px-5 py-2.5 bg-ana-renk-600 text-white font-medium rounded-lg hover:bg-ana-renk-700 transition-colors"
                >
                    Ara
                </button>
            )}
        </form>
    );
};

export default SearchBar;
