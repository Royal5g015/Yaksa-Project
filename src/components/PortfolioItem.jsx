import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../assets/js/jquery.magnific-popup.min.js';

const PortfolioItem = ({ image, category, title, link = "#", isVideo = false, videoUrl = "", delay = "0.2s" }) => {
    const $ = window.$;
    useEffect(() => {
        $('.popup-youtube').magnificPopup({
            type: 'iframe'
        });
        $('.work-popup').magnificPopup({
            type: 'image',
            gallery: {
                enabled: true
            }
        });
    }, []);

    if (isVideo) {
        return (
            <div className="col-md-6 col-xl-6 portfolio-item wow fadeInUp" data-wow-delay={delay}>
                <a href={videoUrl} className="popup-youtube">
                    <div className="portfolio-box">
                        <img src={image} alt={title} data-rjs="2" />
                        <span className="portfolio-category">{category}</span>
                        <div className="portfolio-caption">
                            <h1>{title}</h1>
                        </div>
                    </div>
                </a>
            </div>
        );
    }

    return (
        <div className="col-md-6 col-xl-6 portfolio-item wow fadeInUp" data-wow-delay={delay}>
            <a href={image} className="work-popup">
                <div className="portfolio-box">
                    <img src={image} alt={title} data-rjs="2" />
                    <span className="portfolio-category">{category}</span>
                    <div className="portfolio-caption">
                        <h1>{title}</h1>
                    </div>
                </div>
            </a>
        </div>
    );
};

export default PortfolioItem;
