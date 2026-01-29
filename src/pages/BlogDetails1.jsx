import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import BlogSidebar from '../components/BlogSidebar';

const BlogDetails1 = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <>
            <PageHeader title="ទេសភាពមាត់ព្រែកជុំវិញរីសត" breadcrumb="Blog Details" />

            <section className="blog-details-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-8 col-lg-8">
                            <div className="postbox__wrapper">
                                <article className="postbox__item format-image mb-50 transition-3">
                                    <div className="postbox__thumb w-img">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1764507942/Post-2_rbnszx.jpg" alt="Resort" />
                                    </div>
                                    <div className="postbox__content">
                                        <div className="postbox__meta">
                                            <span><i className="fa-light fa-user"></i>YakSa Creative</span>
                                            <span><i className="fa-light fa-clock"></i>15/05/2023</span>
                                        </div>
                                        <h3 className="postbox__title">សម្រាកលំហែជាមួយធម្មជាតិ</h3>
                                        <div className="postbox__text">
                                            <p>ជាទូទៅ រីសតមិនត្រឹមតែជាកន្លែងកម្សាន្តប៉ុណ្ណោះទេ ប៉ុន្តែជាកន្លែងបង្កើតអនុស្សាវរីយ៍ដ៏ស្រស់ស្អាត...</p>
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

export default BlogDetails1;
