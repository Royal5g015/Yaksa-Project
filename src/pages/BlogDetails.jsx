import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import BlogSidebar from '../components/BlogSidebar';

const BlogDetails = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <>
            <PageHeader title="Blog Details" breadcrumb="Blog Details" />

            <section className="blog-details-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-8 col-lg-8">
                            <div className="postbox__wrapper">
                                <article className="postbox__item format-image mb-50 transition-3">
                                    <div className="postbox__thumb w-img">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262145/blog1_x4u4u4.jpg" alt="Blog" />
                                    </div>
                                    <div className="postbox__content">
                                        <div className="postbox__meta">
                                            <span><i className="fa-light fa-user"></i>Tanvir Hossain</span>
                                            <span><i className="fa-light fa-clock"></i>January 22, 2024</span>
                                        </div>
                                        <h3 className="postbox__title">Create a Landing Page That Performs Great</h3>
                                        <div className="postbox__text">
                                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                                            <blockquote>
                                                <p>“The health of our employees is our top priority. We are closely monitoring the situation and follow the recommendations of the health authorities.”</p>
                                            </blockquote>
                                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                                        </div>
                                    </div>
                                </article>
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

export default BlogDetails;
