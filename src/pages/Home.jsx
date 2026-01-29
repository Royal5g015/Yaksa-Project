import React, { useEffect } from 'react';
import WOW from 'wowjs';
import '../assets/js/jquery.magnific-popup.min.js';

const Home = () => {
    const $ = window.$;
    useEffect(() => {
        const wow = new WOW.WOW({
            live: false
        });
        wow.init();

        // Magnific Popup initializations
        $('.popup-youtube').magnificPopup({
            type: 'iframe'
        });
        $('.work-popup').magnificPopup({
            type: 'image',
            gallery: {
                enabled: true
            }
        });

        // Scroller animation logic
        const scrollers = document.querySelectorAll(".scroller");
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            scrollers.forEach((scroller) => {
                scroller.setAttribute("data-animated", true);
                const scrollerInner = scroller.querySelector(".scroller__inner");
                const scrollerContent = Array.from(scrollerInner.children);

                scrollerContent.forEach((item) => {
                    const duplicatedItem = item.cloneNode(true);
                    duplicatedItem.setAttribute("aria-hidden", true);
                    scrollerInner.appendChild(duplicatedItem);
                });
            });
        }
    }, []);

    return (
        <>
            {/* START HEADER DESIGN AREA */}
            <section id="home" className="main-hero-area main-hero-image-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            {/* START HERO DESIGN AREA */}
                            <div className="hero-content wow fadeInUp text-center" data-wow-delay="0.2s">
                                <div className="yaksa">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262176/Yaksa-logo-02_bkvgqf.png" alt="" />
                                </div>
                                <h2>Yaksa Creative <br /></h2>
                                <p>
                                    ត្រូវបានបង្កើតឡើងដោយក្រុមអ្នករចនាដ៏ប៉ិនប្រសប់ ដែលឧទ្ទិសដល់ការបង្ហាញវប្បធម៌ និងប្រពៃណីដ៏សម្បូរបែបរបស់កម្ពុជា។ ក្រុមដែលមានមូលដ្ឋាននៅក្នុងស្រុករបស់យើងប្រកួតប្រជែងដោយមិនខ្លាចញញើតជាមួយសមភាគីអន្តរជាតិ ខណៈពេលដែលរក្សាបាននូវគំនិត និងទស្សនៈរបស់កម្ពុជា។ យើងប្តេជ្ញាក្នុងការផ្តល់ជូនការរចនាគំនិត បែបជាតិនិយម ដែលមានគុណភាពខ្ពស់ ស្ថាបត្យកម្ម និងសេវាកម្មថតរូបដល់អតិថិជនរបស់យើង។ យើងធានាការពេញចិត្តរបស់អតិថិជនដោយការបកប្រែគំនិត និងតម្រូវការរបស់ពួកគេទៅជាផលិតផលដែលមានឥទ្ធិពល។
                                </p>
                                <a className="theme-btn" href="#contact">ទំនាក់ទំនង ឥឡូវនេះ</a>
                            </div>
                            {/* / END HERO DESIGN AREA */}
                            <div className="company-list">
                                <div className="scroller" data-direction="left" data-speed="slow">
                                    <div className="scroller__inner">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262139/ra-1_qaxqrh.jpg" alt="Company" />
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262150/ra-2_uh1akb.jpg" alt="Company" />
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262155/ra-3_vwlvnu.jpg" alt="Company" />
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262155/ra-4_ad0c2w.jpg" alt="Company" />
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262155/ra-5_orobch.jpg" alt="Company" />
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262155/ra-6_vcioen.jpg" alt="Company" />
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262156/ra-7_erhpfe.jpg" alt="Company" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* / END HEADER DESIGN AREA */}

            {/* START SERVICE DESIGN AREA */}
            <section id="services" className="services-area multipage-service-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="section-title section-black-title wow fadeInUp delay-0-2s">
                                <h2>សេវាកម្មរបស់ខ្ញុំ</h2>
                                <p>ខ្ញុំផ្តល់ជូននូវសេវាកម្មរចនាដែលមានគុណភាពខ្ពស់ដើម្បីជួយអាជីវកម្មរបស់អ្នកឱ្យរីកចម្រើននៅក្នុងពិភពឌីជីថល។</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-8 col-md-7">
                            <div className="service-item wow fadeInUp" data-wow-delay="0.2s">
                                <i className="ri-arrow-right-up-line"></i>
                                <h5>០១</h5>
                                <h4>ប្រព័ន្ធផ្សព្វផ្សាយសង្គម</h4>
                                <p>សេវាកម្ម រចនា​កាត់តវីដេអូ និងការធ្វើការរចនាទៅលើផលិតផល ព្រមទាំងមានការរៀបមាតិការថ្មីៗ</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-5">
                            <div className="service-item wow fadeInUp" data-wow-delay="0.4s">
                                <i className="ri-arrow-right-up-line"></i>
                                <h5>០២</h5>
                                <h4>ថតរូប និងវីដេអូ</h4>
                                <p>ទទួលថត និងកាត់តវីដេអូ គ្រប់កម្មវិធី</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-5">
                            <div className="service-item wow fadeInUp" data-wow-delay="0.6s">
                                <i className="ri-arrow-right-up-line"></i>
                                <h5>០៣</h5>
                                <h4>បង្កើត ឡូហ្គោ</h4>
                                <p>រចនា ឡូហ្គោថ្មីៗ ដល់អ្នកអាជីវកម្មផ្សេងៗ</p>
                            </div>
                        </div>
                        <div className="col-lg-8 col-md-7">
                            <div className="service-item wow fadeInUp" data-wow-delay="0.8s">
                                <i className="ri-arrow-right-up-line"></i>
                                <h5>០៤</h5>
                                <h4>ការរចនាម៉ាកយីហោ</h4>
                                <p>ម៉ាកយីហោផ្ដល់ឱ្យអាជីវកម្មរបស់អ្នកនូវ អត្តសញ្ញាណមួយ វាផ្ដល់ឱ្យ អ្នកប្រើប្រាស់នូវអ្វីមួយដើម្បីទាក់ទាញនិងភ្ជាប់ជាមួយលើសពីផលិតផលឬសេវាកម្មដែលពួកគេកំពុងទិញពិតប្រាកដ។</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* / END SERVICE DESIGN AREA */}

            {/* START PORTFOLIO DESIGN AREA */}
            <div className="projects-area" id="projects">
                <div className="row">
                    <div className="col-xl-12 col-lg-12">
                        <div className="section-title section-white-title wow fadeInUp text-center" data-wow-delay="0.2s">
                            <h2>ការងាររបស់ខ្ញុំ</h2>
                        </div>
                    </div>
                </div>
                <div className="container-fluid">
                    <div className="row g-4 portfolio-grid">
                        {/* Row 1 */}
                        <div className="col-md-6 col-xl-6 portfolio-item category-1">
                            <a href="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262183/v62_1175_xlderj.png" className="work-popup">
                                <div className="portfolio-box">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262183/v62_1175_xlderj.png" alt="" data-rjs="2" />
                                    <span className="portfolio-category">Branding</span>
                                    <div className="portfolio-caption">
                                        <h1>ក្របសៀវភៅ</h1>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-md-6 col-xl-6 portfolio-item category-2">
                            <a href="/single-project">
                                <div className="portfolio-box">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262206/v63_1213_ak9s8d.png" alt="" data-rjs="2" />
                                    <span className="portfolio-category">Mockup</span>
                                    <div className="portfolio-caption">
                                        <h1>ប្រអប់ដាក់សម្ភារ</h1>
                                    </div>
                                </div>
                            </a>
                        </div>
                        {/* Row 2 */}
                        <div className="col-md-6 col-xl-6 portfolio-item category-2">
                            <a href="https://www.youtube.com/watch?v=qZEPs3vmYB4" className="popup-youtube">
                                <div className="portfolio-box">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262198/v63_1214_ivrzcg.png" alt="" data-rjs="2" />
                                    <span className="portfolio-category">ID Card</span>
                                    <div className="portfolio-caption">
                                        <h1>ខ្សែកាត ក្រុមហ៊ុន</h1>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-md-6 col-xl-6 portfolio-item category-1">
                            <a href="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262186/v63_1215_dukogr.png" className="work-popup">
                                <div className="portfolio-box">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262186/v63_1215_dukogr.png" alt="" data-rjs="2" />
                                    <span className="portfolio-category">ID Card</span>
                                    <div className="portfolio-caption">
                                        <h1>ខ្សែកាត ក្រុមហ៊ុន</h1>
                                    </div>
                                </div>
                            </a>
                        </div>
                        {/* More items */}
                        <div className="col-md-6 col-xl-6 portfolio-item category-2">
                            <a href="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262200/v63_1277_dtutcz.png" className="work-popup">
                                <div className="portfolio-box">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262200/v63_1277_dtutcz.png" alt="" data-rjs="2" />
                                    <span className="portfolio-category">រចនា​រូបភាព</span>
                                    <div className="portfolio-caption">
                                        <h1>ពិធីបុណ្យច្រត់ព្រះនង្គ័ល</h1>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="col-md-6 col-xl-6 portfolio-item category-2">
                            <a href="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262191/v63_1279_nplur5.png" className="work-popup">
                                <div className="portfolio-box">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262191/v63_1279_nplur5.png" alt="" data-rjs="2" />
                                    <span className="portfolio-category">រចនា​រូ��ភាព</span>
                                    <div className="portfolio-caption">
                                        <h1>បុណ្យវិសាខបូជា</h1>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            {/* / END PORTFOLIO DESIGN AREA */}

            {/* TEAM AREA */}
            <section className="testimonials-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="section-title section-black-title wow fadeInUp delay-0-2s">
                                <h2>ក្រុមការងារ</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 col-md-6">
                            <div className="testimonial-item wow fadeInUp" data-wow-delay="0.2s">
                                <div className="text">
                                    I'm known for my positive outlook and cheerful personality, I'm always eager to learn about new places and meet new people. I believe that travel is the best way to learn about the world and expand your horizons.
                                </div>
                                <div className="author">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262115/Seyha_c7quaq.jpg" alt="Author" />
                                </div>
                                <div className="testi-des">
                                    <h5>Sok Seyha</h5>
                                    <span>Senior Graphic Designer</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="testimonial-item wow fadeInUp" data-wow-delay="0.4s">
                                <div className="text">
                                    As a graphic designer, I believe that effective problem-solving is essential. By combining my troubleshoot and my design skill, I aim to bring their visions to life together.
                                </div>
                                <div className="author">
                                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262116/me3_tb5hms.png" alt="Author" />
                                </div>
                                <div className="testi-des">
                                    <h5>Hong Sopheara</h5>
                                    <span>Graphic Designer</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* VLOG / BLOG AREA */}
            <section id="blog" className="blog-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="section-title section-white-title wow fadeInUp text-center" data-wow-delay="0.2s">
                                <h2>កម្រងការងារ</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {/* Blog Box 1 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="blog-post-box">
                                <div className="blog-post-img">
                                    <a href="/blog-details">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262129/Morodok_1_alscmj.jpg" alt="" />
                                    </a>
                                    <div className="blog-post-category">
                                        <a href="#">លំអិត</a>
                                    </div>
                                </div>
                                <div className="blog-post-caption">
                                    <h3>Posted on feb 2021</h3>
                                    <h2><a className="link-decoration" href="/blog-details">កម្មវិធីសម្ភោធ បើកគម្រោងភូមិមរតក</a></h2>
                                    <a className="theme-btn" href="/blog-details">អានបន្ថែម <i className="ri-arrow-right-line"></i></a>
                                </div>
                            </div>
                        </div>
                        {/* Blog Box 2 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="blog-post-box">
                                <div className="blog-post-img">
                                    <a href="/blog-details-1">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262125/Good_Time_2_gbjdrg.jpg" alt="" />
                                    </a>
                                    <div className="blog-post-category">
                                        <a href="#">លំអិត</a>
                                    </div>
                                </div>
                                <div className="blog-post-caption">
                                    <h3>Posted on July 2023</h3>
                                    <h2><a className="link-decoration" href="/blog-details-1">រីករាយជាមួយនឹងទេសភាពមាត់ព្រែកជុំវិញរីសត</a></h2>
                                    <a className="theme-btn" href="/blog-details-1">អានបន្ថែម <i className="ri-arrow-right-line"></i></a>
                                </div>
                            </div>
                        </div>
                        {/* Blog Box 3 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="blog-post-box">
                                <div className="blog-post-img">
                                    <a href="/blog-details-Sankranta">
                                        <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1765680671/blog-up-_Sankranta_sxfl3f.png" alt="" />
                                    </a>
                                    <div className="blog-post-category">
                                        <a href="#">លំអិត</a>
                                    </div>
                                </div>
                                <div className="blog-post-caption">
                                    <h3>Posted on Mar 23</h3>
                                    <h2><a className="link-decoration" href="/blog-details-Sankranta">អបអរសាទរពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ​</a></h2>
                                    <a className="theme-btn" href="/blog-details-Sankranta">អានបន្ថែម <i className="ri-arrow-right-line"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT AREA */}
            <section id="contact" className="contact-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="section-title section-black-title wow fadeInUp text-center" data-wow-delay="0.2s">
                                <h2>ទំនាក់ទំនងបន្ថែម</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-content-part wow fadeInUp" data-wow-delay="0.2s">
                                <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760765417/photo_002_fddau3.jpg" alt="" />
                                <p>តើលោកអ្នកចាប់អារម្មណ៍នឹងសេវាកម្មយើងខ្ញុំមែនទេ?</p>
                                <h2>រចនា​រូបភាព ថតរូប កីឡា និងកាត់តវីដេអូ</h2>
                                <p>សួស្ដី! នាងខ្ញុំ សារ៉ាត់ ជាក្រុមការងាររបស់ Yaksa Create ប្រសិនបើបងប្អូនចាប់អារម្មណ៍ សេវាកម្មរបស់យើង អាចទំនាក់ទំនងតាម សារនេះបាន។ សូមអរគុណ!</p>
                                {/* Social Links */}
                                <div className="single-contact wow fadeInUp" data-wow-delay=".6s">
                                    <div className="about-social">
                                        <ul>
                                            <li><a href="https://web.facebook.com/profile.php?id=61564761265677"><i className="ri-facebook-circle-fill"></i></a></li>
                                            <li><a href="https://t.me/yaksa_creative"><i class="fa-brands fa-telegram"></i></a></li>
                                            <li><a href=""><i className="ri-linkedin-fill"></i></a></li>
                                            <li><a href=""><i className="ri-github-line"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="contact-form contact-form-area wow fadeInUp" data-wow-delay="0.4s">
                                <form id="contactForm" className="contact-form" action="#" method="post">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="name">Full Name</label>
                                                <input type="text" id="name" className="form-control" placeholder="YakSa Creative" required />
                                                <label htmlFor="name" class="for-icon"><i class="far fa-user"></i></label>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="email">Email Address</label>
                                                <input type="email" id="email" className="form-control" placeholder="yakscreative.com" required />
                                                <label htmlFor="email" class="for-icon"><i class="far fa-envelope"></i></label>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor="subject">Subject</label>
                                                <input type="text" id="subject" className="form-control" placeholder="Your Subject" required />
                                                <label htmlFor="subject" class="for-icon"><i class="far fa-user"></i></label>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor="message">Your Message</label>
                                                <textarea name="message" id="message" className="form-control" rows="4" placeholder="Write Your message" required></textarea>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group mb-0">
                                                <button type="submit" className="theme-btn">Send Me Message <i className="ri-mail-line"></i></button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
