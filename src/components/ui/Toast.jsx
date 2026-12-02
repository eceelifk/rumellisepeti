import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const Toast = () => {
    const { toast, hideToast } = useToast();

    if (!toast) return null;

    const isError = toast.type === 'error';

    return (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border bg-white text-gray-900 max-w-sm">
            {isError ? (
                <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
            ) : (
                <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
            <button
                type="button"
                onClick={hideToast}
                className="text-gray-400 hover:text-gray-600 ml-2"
            >
                <X size={16} />
            </button>
        </div>
    );
};

export default Toast;
