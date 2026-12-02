import React from 'react';
import { cn } from '../../utils/cn';
import Loader from './Loader';

const Button = ({
    className,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    children,
    disabled,
    ...props
}) => {
    const variants = {
        primary: 'bg-ana-renk-600 text-white hover:bg-ana-renk-700 focus:ring-ana-renk-500',
        secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-400',
        outline: 'border-2 border-ana-renk-600 text-ana-renk-600 hover:bg-ana-renk-50 focus:ring-ana-renk-500',
        ghost: 'text-ana-renk-600 hover:bg-ana-renk-50 focus:ring-ana-renk-500',
        danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    };

    const sizes = {
        sm: 'h-9 px-3 text-sm',
        md: 'h-10 px-4 py-2 text-sm',
        lg: 'h-12 px-6 text-base',
    };

    return (
        <button
            className={cn(
                'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
                variants[variant] || variants.primary,
                sizes[size] || sizes.md,
                className
            )}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading && <Loader size="sm" className="mr-2" />}
            {children}
        </button>
    );
};

export default Button;
