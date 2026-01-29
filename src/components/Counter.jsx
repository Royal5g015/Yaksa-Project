import React, { useState, useEffect } from 'react';

const Counter = ({ stop, speed, className, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        const element = document.getElementById(`counter-${stop}`);
        if (element) observer.observe(element);

        return () => {
            if (element) observer.unobserve(element);
        };
    }, [stop]);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const end = parseInt(stop);
        const duration = parseInt(speed) || 2000;
        const increment = end / (duration / 16); // 60fps

        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isVisible, stop, speed]);

    return (
        <span id={`counter-${stop}`} className={className}>
            {count}{suffix}
        </span>
    );
};

export default Counter;
