import React from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { getProductPrice } from '../../utils/price';

const ProductCard = ({ product, onAdd }) => {
    const { id, name, description, image, price, discount, isNew } = product;
    const finalPrice = getProductPrice(product);

    return (
        <div className="bg-white rounded-xl overflow-hidden border border-red-100 shadow-sm hover:shadow-md hover:border-ana-renk-300 transition-all flex flex-col">
            <Link to={`/urun/${id}`} className="block relative aspect-[4/3] overflow-hidden bg-red-50">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/600x400?text=Resim+Yok';
                    }}
                />
                <div className="absolute top-3 left-3 flex gap-2">
                    {discount > 0 && (
                        <Badge variant="danger">%{discount} İndirim</Badge>
                    )}
                    {isNew && (
                        <Badge className="bg-white text-ana-renk-600 border border-ana-renk-200">Yeni</Badge>
                    )}
                </div>
            </Link>

            <div className="p-4 flex flex-col flex-1">
                <div className="flex justify-between items-start gap-2 mb-2">
                    <Link
                        to={`/urun/${id}`}
                        className="text-gray-900 hover:text-ana-renk-600 transition-colors font-bold text-lg leading-tight line-clamp-1"
                    >
                        {name}
                    </Link>
                    <div className="text-right whitespace-nowrap">
                        {discount > 0 && (
                            <span className="text-xs text-gray-400 line-through mr-1.5">₺{price}</span>
                        )}
                        <span className="font-bold text-ana-renk-600 text-lg">₺{finalPrice}</span>
                    </div>
                </div>

                <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
                    {description}
                </p>

                <Button
                    variant="outline"
                    className="w-full hover:bg-ana-renk-600 hover:text-white"
                    onClick={() => onAdd(product)}
                >
                    <Plus size={18} className="mr-1.5" />
                    Sepete Ekle
                </Button>
            </div>
        </div>
    );
};

export default ProductCard;
