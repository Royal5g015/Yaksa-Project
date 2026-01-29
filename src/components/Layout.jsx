import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Header from './Header';
import Footer from './Footer';
import Preloader from './Preloader';
import ScrollTop from './ScrollTop';
import MagicCursor from './MagicCursor';

const Layout = ({ children }) => {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <>
            <Preloader />
            <ScrollTop />
            <MagicCursor />
            <Header />
            {children}
            <Footer />
        </>
    );
};

export default Layout;
