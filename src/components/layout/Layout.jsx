import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Toast from '../ui/Toast';

const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />
            <main className="flex-grow bg-red-50/25">
                <Outlet />
            </main>
            <Footer />
            <Toast />
        </div>
    );
};

export default Layout;
