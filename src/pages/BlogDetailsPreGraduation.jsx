import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import BlogSidebar from '../components/BlogSidebar';

const BlogDetailsPreGraduation = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <>
            <PageHeader title="ការសិក្សាបញ្ចប់ ក្តីសង្ឃឹមចាប់ផ្តើម" breadcrumb="Blog Details" />

            <section className="blog-details-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-8 col-lg-8">
                            <div className="postbox__wrapper">
                                <article className="postbox__item format-image mb-50 transition-3">
                                    <div className="postbox__thumb w-img">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1764497079/Post-1_y4ntwo.jpg" alt="Graduation" />
                                    </div>
                                    <div className="postbox__content">
                                        <div className="postbox__meta">
                                            <span><i className="fa-light fa-user"></i>YakSa Creative</span>
                                            <span><i className="fa-light fa-clock"></i>15/09/2024</span>
                                        </div>
                                        <h3 className="postbox__title">ថ្ងៃទទួលសញ្ញាប័ត្រ គឺជាថ្ងៃដ៏មានន័យ</h3>
                                        <div className="postbox__text">
                                            <p>ថ្ងៃទទួលសញ្ញាប័ត្រ គឺជាថ្ងៃដ៏មានន័យ ពោរពេញដោយក្តីសប្បាយ និងមោទនភាព...</p>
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

export default BlogDetailsPreGraduation;
