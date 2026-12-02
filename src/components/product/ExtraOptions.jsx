import React from 'react';
import { cn } from '../../utils/cn';

const ExtraOptions = ({ extras, selectedExtras, onToggle }) => {
    if (!extras || extras.length === 0) return null;

    return (
        <div>
            <h3 className="font-semibold text-gray-900 mb-3">Ekstra Malzemeler</h3>
            <div className="space-y-2">
                {extras.map((extra) => {
                    const isChecked = selectedExtras.some((e) => e.name === extra.name);
                    return (
                        <label
                            key={extra.name}
                            className={cn(
                                'flex justify-between items-center p-3 rounded-lg border cursor-pointer transition-colors',
                                isChecked
                                    ? 'border-ana-renk-600 bg-ana-renk-50'
                                    : 'border-gray-200 bg-white hover:bg-gray-50'
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => onToggle(extra)}
                                    className="w-4 h-4 accent-ana-renk-600 rounded"
                                />
                                <span className="font-medium text-gray-700">{extra.name}</span>
                            </div>
                            <span className="text-sm text-gray-600">
                                {extra.price > 0 ? `+₺${extra.price}` : 'Ücretsiz'}
                            </span>
                        </label>
                    );
                })}
            </div>
        </div>
    );
};

export default ExtraOptions;
