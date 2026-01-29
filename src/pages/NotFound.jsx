import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import WOW from 'wowjs';

const NotFound = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <section className="error-area mt-100 mb-100 text-center">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="error-content wow fadeInUp" data-wow-delay=".2s">
                            <h1 style={{ fontSize: '150px', fontWeight: 'bold' }}>404</h1>
                            <h2>មិនមែនរកឃើញទំព័រនេះទេ</h2>
                            <p>សុំទោស ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមានឡើយ។</p>
                            <Link to="/" reloadDocument className="theme-btn mt-30">ត្រឡប់ទៅទំព័រដើម</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NotFound;
