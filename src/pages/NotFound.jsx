import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound = () => {
    return (
        <div className="max-w-xl mx-auto px-4 py-20 text-center">
            <h1 className="text-6xl font-bold text-ana-renk-600 mb-4">404</h1>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Sayfa Bulunamadı</h2>
            <p className="text-gray-500 mb-8">
                Aradığınız sayfa mevcut değil veya taşınmış olabilir.
            </p>
            <div className="flex justify-center gap-4">
                <Link to="/">
                    <Button>Ana Sayfaya Dön</Button>
                </Link>
                <Link to="/menu">
                    <Button variant="outline">Menüye Git</Button>
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
