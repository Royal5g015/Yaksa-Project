import React from 'react';
import { Link } from 'react-router-dom';

const BlogSidebar = () => {
    return (
        <div className="blog_sidebar__wrapper pl-40">
            <div className="sidebar__widget mb-20">
                <div className="sidebar__widget-content">
                    <div className="sidebar__search">
                        <form action="#">
                            <div className="sidebar__search-input">
                                <input type="text" placeholder="Enter your keywords..." />
                                <button type="submit">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.55 18.1C14.272 18.1 18.1 14.272 18.1 9.55C18.1 4.82797 14.272 1 9.55 1C4.82797 1 1 4.82797 1 9.55C1 14.272 4.82797 18.1 9.55 18.1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M19.0002 19.0002L17.2002 17.2002" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="sidebar__widget mb-45">
                <div className="sidebar__widget-content">
                    <div className="sidebar__author">
                        <div className="sidebar__author-thumb">
                            <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262111/author_m7r9p8.jpg" alt="Author" />
                        </div>
                        <div className="sidebar__author-content">
                            <h3 className="sidebar__author-title">Colene Landin</h3>
                            <p>Lorem ipsum dolor ametare elit consectetur adipiscing Aenean pellentesque.</p>
                            <div className="sidebar__author-social d-flex align-items-center justify-content-center">
                                <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                                <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="sidebar__widget mb-45">
                <h3 className="sidebar__widget-title">Recent Post</h3>
                <div className="sidebar__widget-content">
                    <div className="sidebar__post">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="rc__post d-flex align-items-center">
                                <div className="rc__post-thumb">
                                    <Link to="/blog-details" reloadDocument><img src={`https://res.cloudinary.com/do0w1rzis/image/upload/v1760262095/blog-sm-${i}_z2j2n4.jpg`} alt="" /></Link>
                                </div>
                                <div className="rc__post-content">
                                    <h3 className="rc__post-title">
                                        <Link to="/blog-details" reloadDocument>Business meeting 2021 in San Francisco</Link>
                                    </h3>
                                    <div className="rc__meta">
                                        <span>
                                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M7.5 14C11.0899 14 14 11.0899 14 7.5C14 3.91015 11.0899 1 7.5 1C3.91015 1 1 3.91015 1 7.5C1 11.0899 3.91015 14 7.5 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M7.5 3.59961V7.49961L10.1 8.79961" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>July 21, 2022
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="sidebar__widget mb-45">
                <h3 className="sidebar__widget-title">Category</h3>
                <div className="sidebar__widget-content">
                    <ul>
                        <li><Link to="/blog" reloadDocument>Design Media <span>10</span></Link></li>
                        <li><Link to="/blog" reloadDocument>Figma Design <span>08</span></Link></li>
                        <li><Link to="/blog" reloadDocument>Web Design <span>24</span></Link></li>
                    </ul>
                </div>
            </div>

            <div className="sidebar__widget mb-40">
                <h3 className="sidebar__widget-title">Tags</h3>
                <div className="sidebar__widget-content">
                    <div className="tagcloud">
                        <a href="#">Creative</a>
                        <a href="#">Design</a>
                        <a href="#">Branding</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogSidebar;
