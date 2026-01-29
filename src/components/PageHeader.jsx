import React from 'react';
import { Link } from 'react-router-dom';

const PageHeader = ({ title, breadcrumb }) => {
    return (
        <section className="single-page-hero-area">
            <div className="container">
                <div className="row align-items-center text-center">
                    <div className="col-lg-12">
                        <h2>{title}</h2>
                        <div className="breadcrumb__list">
                            <span><Link to="/" reloadDocument>ទំព័រដើម</Link></span>
                            <span className="dvdr"><i className="fa-regular fa-angle-right"></i></span>
                            <span>{breadcrumb}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PageHeader;
