import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

const MagicCursor = () => {
    const location = useLocation();

    useEffect(() => {
        const cursorBall = document.getElementById('ball');

        const moveCursor = (e) => {
            gsap.to(cursorBall, {
                duration: 0.3,
                x: e.clientX,
                y: e.clientY,
                opacity: 1,
                ease: 'power2.out'
            });
        };

        const handleMouseEnter = () => {
            gsap.to(cursorBall, {
                duration: 0.3,
                scale: 2,
                opacity: 0,
                ease: 0.1
            });
        };

        const handleMouseLeave = () => {
            gsap.to(cursorBall, {
                duration: 0.3,
                scale: 1,
                opacity: 1,
                ease: 'power2.out'
            });
        };

        document.addEventListener('mousemove', moveCursor);

        const hoverElements = document.querySelectorAll('a, button, .cursor-pointer');
        hoverElements.forEach((el) => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        return () => {
            document.removeEventListener('mousemove', moveCursor);
            hoverElements.forEach((el) => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, [location]);

    return (
        <div id="magic-cursor">
            <div id="ball"></div>
        </div>
    );
};

export default MagicCursor;
