import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const [isSticky, setIsSticky] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 150) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    return (
        <>
            <header className={`main-header ${isSticky ? 'fixed-header' : ''}`}>
                <div className="header-upper">
                    <div className="container">
                        <div className="header-inner">
                            <div className="row align-items-center">
                                <div className="col-xl-2 col-lg-2 col-md-6 col-6 col-sm-3">
                                    <div className="logo-area">
                                        <div className="logo">
                                            <Link to="/" reloadDocument>
                                                <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262183/logo-yaksa2_pnbev1.png" alt="Logo" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-10 col-lg-10 col-md-6 col-6 col-sm-9">
                                    <div className="main-menu">
                                        <nav id="mobile-menu">
                                            <ul className="onepage">
                                                <li className="has-dropdown">
                                                    <Link to="/" reloadDocument className={`linkstyle ${location.pathname === '/' ? 'active' : ''}`}>ទំព័រដើម</Link>
                                                    <ul className="sub-menu">
                                                        <li><Link to="/services-all" reloadDocument className={location.pathname === '/services-all' ? 'active' : ''}>ការងាររបស់ខ្ញុំ</Link></li>
                                                        <li><Link to="/profile" reloadDocument className={location.pathname === '/profile' ? 'active' : ''}>ប្រវត្តិរូបខ្ញុំ</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <Link to="/services" reloadDocument className={`linkstyle ${location.pathname === '/services' ? 'active' : ''}`}>សេវាកម្ម</Link>
                                                </li>
                                                <li className="has-dropdown">
                                                    <Link to="/services-all" reloadDocument className={`linkstyle ${location.pathname.includes('/services-all') || location.pathname.includes('column') ? 'active' : ''}`}>កញ្ចប់ការងារ</Link>
                                                    <ul className="sub-menu">
                                                        <li><Link to="/two-column" reloadDocument className={location.pathname === '/two-column' ? 'active' : ''}>កម្មវិធីផ្សេងៗ</Link></li>
                                                        <li><Link to="/three-column" reloadDocument className={location.pathname === '/three-column' ? 'active' : ''}>ព័ត៏មានកីឡាជាតិ</Link></li>
                                                        <li><Link to="/single-project" reloadDocument className={location.pathname === '/single-project' ? 'active' : ''}>រចនា​រូបភាព</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <Link to="/about" reloadDocument className={`linkstyle ${location.pathname === '/about' ? 'active' : ''}`}>ប្រវត្តិរូប</Link>
                                                </li>
                                                <li>
                                                    <Link to="/contact" reloadDocument className={`linkstyle ${location.pathname === '/contact' ? 'active' : ''}`}>ទំនាក់ទំនង</Link>
                                                </li>
                                                <li className="has-dropdown">
                                                    <a href="#" className={`linkstyle ${location.pathname.includes('/blog') ? 'active' : ''}`}>កម្រងរួម</a>
                                                    <ul className="sub-menu">
                                                        <li><Link to="/blog" reloadDocument className={location.pathname === '/blog' ? 'active' : ''}>Blog</Link></li>
                                                        <li><Link to="/blog-details" reloadDocument className={location.pathname === '/blog-details' ? 'active' : ''}>Single Blog</Link></li>
                                                        <li><Link to="/terms" reloadDocument className={location.pathname === '/terms' ? 'active' : ''}>ក្រុមការងារ</Link></li>
                                                        <li><Link to="/privacy" reloadDocument className={location.pathname === '/privacy' ? 'active' : ''}>គោលការណ៍ក្រុមហ៊ុន</Link></li>
                                                        <li><Link to="/404" reloadDocument className={location.pathname === '/404' ? 'active' : ''}>404</Link></li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                    <div className="side-menu-icon d-lg-none text-end">
                                        <button onClick={toggleSidebar} className="info-toggle-btn f-right sidebar-toggle-btn">
                                            <i className="fal fa-bars"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Sidebar Area */}
            <div className={`sidebar__area ${isSidebarOpen ? 'sidebar-opened' : ''}`}>
                <div className="sidebar__wrapper">
                    <div className="sidebar__close">
                        <button className="sidebar__close-btn" onClick={closeSidebar}>
                            <i className="fal fa-times"></i>
                        </button>
                    </div>
                    <div className="sidebar__content mt-50 mb-20">
                        <div className="mobile-menu fix">
                            <ul>
                                <li><Link to="/" reloadDocument onClick={closeSidebar} className={location.pathname === '/' ? 'active' : ''}>ទំព័រដើម</Link></li>
                                <li><Link to="/services" reloadDocument onClick={closeSidebar} className={location.pathname === '/services' ? 'active' : ''}>សេវាកម្ម</Link></li>
                                <li><Link to="/services-all" reloadDocument onClick={closeSidebar} className={location.pathname === '/services-all' ? 'active' : ''}>កញ្ចប់ការងារ</Link></li>
                                <li><Link to="/about" reloadDocument onClick={closeSidebar} className={location.pathname === '/about' ? 'active' : ''}>ប្រវត្តិរូប</Link></li>
                                <li><Link to="/contact" reloadDocument onClick={closeSidebar} className={location.pathname === '/contact' ? 'active' : ''}>ទំនាក់ទំនង</Link></li>
                                <li><Link to="/blog" reloadDocument onClick={closeSidebar} className={location.pathname === '/blog' ? 'active' : ''}>Blog</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`body-overlay ${isSidebarOpen ? 'opened' : ''}`} onClick={closeSidebar}></div>
        </>
    );

};

export default Header;
