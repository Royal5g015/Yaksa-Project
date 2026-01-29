import React, { useEffect } from 'react';
import WOW from 'wowjs';
import Swiper from 'swiper';
import 'swiper/css';
import PageHeader from '../components/PageHeader';
import BlogCard from '../components/BlogCard';
import BlogSidebar from '../components/BlogSidebar';

const Blog = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();

        new Swiper('.postbox__slider', {
            slidesPerView: 1,
            navigation: {
                nextEl: '.postbox-slider-button-next',
                prevEl: '.postbox-slider-button-prev',
            },
        });
    }, []);

    const blogs = [
        {
            type: "image",
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262145/blog1_x4u4u4.jpg",
            author: "Yaksa Creative",
            date: "January 22, 2024",
            comments: "35",
            title: "Create a Landing Page That Performs Great",
            excerpt: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
            link: "/blog-details"
        },
        {
            type: "video",
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262145/blog2_y5v5v5.jpg",
            videoUrl: "https://youtu.be/-WRZI63emjs",
            author: "Yaksa Creative",
            date: "January 22, 2024",
            comments: "35",
            title: "Starting and Growing a Career in Web Design",
            excerpt: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
            link: "/blog-details"
        },
        {
            type: "audio",
            audioUrl: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/316547873&color=%23ff5500&auto_play=false",
            author: "Yaksa Creative",
            date: "January 22, 2024",
            comments: "35",
            title: "How Can Designers Prepare for the Future?",
            excerpt: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
            link: "/blog-details"
        }
    ];

    return (
        <>
            <PageHeader title="Blogs" breadcrumb="Blog" />

            <section className="blog-page-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-8 col-lg-8">
                            <div className="postbox__wrapper">
                                {blogs.map((blog, index) => (
                                    <BlogCard key={index} {...blog} />
                                ))}

                                <div className="tp-pagination mt-20">
                                    <nav>
                                        <ul>
                                            <li><a href="#" className="tp-pagination-prev prev page-numbers">Prev</a></li>
                                            <li><a href="#">1</a></li>
                                            <li><span className="current">2</span></li>
                                            <li><a href="#">3</a></li>
                                            <li><a href="#" className="next page-numbers">Next</a></li>
                                        </ul>
                                    </nav>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 col-lg-4">
                            <BlogSidebar />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Blog;
