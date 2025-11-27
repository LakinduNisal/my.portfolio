import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

const Layout = ({ children }) => {
    return (
        <div className="app">
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ScrollToTop />
        </div>
    );
};

export default Layout;
