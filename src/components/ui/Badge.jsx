import React from 'react';
import { cn } from '../../utils/cn';

const Badge = ({ className, variant = 'primary', children, ...props }) => {
    const variants = {
        primary: 'bg-ana-renk-600 text-white',
        secondary: 'bg-gray-100 text-gray-800',
        success: 'bg-green-100 text-green-700',
        warning: 'bg-yellow-100 text-yellow-700',
        info: 'bg-blue-100 text-blue-700',
        danger: 'bg-red-600 text-white',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                variants[variant] || variants.primary,
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
};

export default Badge;
