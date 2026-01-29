import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';
import '../assets/js/jquery.magnific-popup.min.js';

const BlogCard = ({ image, author, date, comments, title, excerpt, link, type = "image", videoUrl = "", audioUrl = "", sliderImages = [], delay = "0.2s" }) => {
    const $ = window.$;
    useEffect(() => {
        if (type === 'slider') {
            new Swiper('.postbox__slider', {
                slidesPerView: 1,
                spaceBetween: 0,
                loop: true,
                rtl: false,
                navigation: {
                    nextEl: ".postbox-slider-button-next",
                    prevEl: ".postbox-slider-button-prev",
                },
                breakpoints: {
                    1200: { slidesPerView: 1 },
                    992: { slidesPerView: 1 },
                    768: { slidesPerView: 1 },
                    576: { slidesPerView: 1 },
                    0: { slidesPerView: 1 },
                },
            });
        }

        if (type === 'video') {
            $('.popup-video').magnificPopup({
                type: 'iframe'
            });
        }
    }, [type]);

    return (
        <article className={`postbox__item format-${type} mb-50 transition-3 wow fadeInUp`} data-wow-delay={delay}>
            {type === "image" && (
                <div className="postbox__thumb w-img">
                    <Link to={link} reloadDocument>
                        <img src={image} alt={title} />
                    </Link>
                </div>
            )}
            {type === "video" && (
                <div className="postbox__thumb postbox__video w-img p-relative">
                    <Link to={link} reloadDocument>
                        <img src={image} alt={title} />
                    </Link>
                    <a href={videoUrl} className="play-btn pulse-btn popup-video"><i className="fas fa-play"></i></a>
                </div>
            )}
            {type === "audio" && (
                <div className="postbox__thumb postbox__audio w-img p-relative">
                    <iframe allow="autoplay" src={audioUrl}></iframe>
                </div>
            )}
            {type === "slider" && (
                <div className="postbox__thumb postbox__slider swiper-container w-img p-relative">
                    <div className="swiper-wrapper">
                        {sliderImages.map((img, index) => (
                            <div key={index} className="postbox__slider-item swiper-slide">
                                <img src={img} alt={title} />
                            </div>
                        ))}
                    </div>
                    <div className="postbox__nav">
                        <button className="postbox-slider-button-next"><i className="fa-regular fa-angle-right"></i></button>
                        <button className="postbox-slider-button-prev"><i className="fa-regular fa-angle-left"></i></button>
                    </div>
                </div>
            )}

            <div className="postbox__content">
                <div className="postbox__meta">
                    <span>
                        <Link to="#" reloadDocument><i className="fa-light fa-user"></i>{author}</Link>
                    </span>
                    <span>
                        <Link to="#" reloadDocument><i className="fa-light fa-clock"></i>{date}</Link>
                    </span>
                    <span>
                        <Link to="#" reloadDocument><i className="fa-sharp fa-thin fa-comments"></i>{comments}</Link>
                    </span>
                </div>
                <h3 className="postbox__title">
                    <Link to={link} reloadDocument>{title}</Link>
                </h3>
                <div className="postbox__text">
                    <p>{excerpt}</p>
                </div>
                <div className="postbox__read-more">
                    <Link to={link} reloadDocument className="theme-btn">Read more</Link>
                </div>
            </div>
        </article>
    );
};

export default BlogCard;
