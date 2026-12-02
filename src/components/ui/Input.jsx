import React from 'react';
import { cn } from '../../utils/cn';

const Input = React.forwardRef(({ className, label, error, ...props }, ref) => {
    return (
        <div className="w-full mb-4">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={cn(
                    "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ana-renk-500 focus:border-transparent outline-none transition-all",
                    error && "border-red-500 focus:ring-red-500",
                    className
                )}
                {...props}
            />
            {error && (
                <span className="text-sm text-red-500 mt-1 block">{error}</span>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
