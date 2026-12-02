import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const Loader = ({ size = 'md', text = '', className }) => {
    const sizes = {
        sm: 16,
        md: 24,
        lg: 40,
    };

    return (
        <div className={cn('inline-flex items-center justify-center gap-2', className)}>
            <Loader2 size={sizes[size] || 24} className="animate-spin text-current" />
            {text && <span className="text-sm text-gray-600">{text}</span>}
        </div>
    );
};

export default Loader;
