import React from 'react';
import { cn } from '../../utils/cn';

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory, variant = 'sidebar' }) => {
    if (variant === 'tabs') {
        return (
            <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        type="button"
                        onClick={() => onSelectCategory(cat.id)}
                        className={cn(
                            'px-3 py-1.5 rounded-full text-sm font-medium border transition-colors',
                            selectedCategory === cat.id
                                ? 'bg-ana-renk-600 text-white border-ana-renk-600'
                                : 'bg-white text-gray-700 border-red-200 hover:bg-ana-renk-50'
                        )}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-1.5">
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={cn(
                        'w-full text-left px-4 py-2.5 rounded-lg transition-colors font-medium text-sm',
                        selectedCategory === cat.id
                            ? 'bg-ana-renk-600 text-white font-semibold'
                            : 'text-gray-700 hover:bg-ana-renk-50 hover:text-ana-renk-700'
                    )}
                >
                    {cat.name}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;
