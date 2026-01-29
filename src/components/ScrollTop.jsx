import React, { useState, useEffect } from 'react';

const ScrollTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [dashOffset, setDashOffset] = useState(307.919); // pathLength

    useEffect(() => {
        const progressPath = document.querySelector('.progress-wrap path');
        const pathLength = progressPath ? progressPath.getTotalLength() : 307.919;

        const updateProgress = () => {
            const scroll = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = pathLength - (scroll * pathLength / height);
            setDashOffset(progress);

            if (scroll > 150) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', updateProgress);
        updateProgress();

        return () => window.removeEventListener('scroll', updateProgress);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div
            className={`progress-wrap cursor-pointer ${isVisible ? 'active-progress' : ''}`}
            onClick={scrollToTop}
        >
            <i className="ri-arrow-up-s-line"></i>
            <svg
                className="progress-circle svg-content"
                width="100%"
                height="100%"
                viewBox="-1 -1 102 102"
            >
                <path
                    d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
                    style={{
                        strokeDasharray: '307.919, 307.919',
                        strokeDashoffset: dashOffset,
                        transition: 'stroke-dashoffset 10ms linear'
                    }}
                />
            </svg>
        </div>
    );
};

export default ScrollTop;
