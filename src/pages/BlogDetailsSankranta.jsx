import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import BlogSidebar from '../components/BlogSidebar';

const BlogDetailsSankranta = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <>
            <PageHeader title="សកម្មភាពពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ" breadcrumb="Blog Details" />

            <section className="blog-details-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-8 col-lg-8">
                            <div className="postbox__wrapper">
                                <article className="postbox__item format-image mb-50 transition-3">
                                    <div className="postbox__thumb w-img">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1765680320/Post-6_nfjpiv.jpg" alt="Sankranta" />
                                    </div>
                                    <div className="postbox__content">
                                        <div className="postbox__meta">
                                            <span><i className="fa-light fa-user"></i>YakSa Creative</span>
                                            <span><i className="fa-light fa-clock"></i>17/09/2024</span>
                                        </div>
                                        <h3 className="postbox__title">អបអរសាទរពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ</h3>
                                        <div className="postbox__text">
                                            <p>អបអរសាទរពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ ជាពិសេស បងប្អូនប្រជាពលរដ្ឋចូលរួមកម្សាន្តសប្បាយ...</p>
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

export default BlogDetailsSankranta;
