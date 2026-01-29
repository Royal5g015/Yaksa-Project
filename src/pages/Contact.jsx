import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';

const Contact = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <>
            <PageHeader title="សម្រាប់ ព័ត៏មានបន្ថែម" breadcrumb="ទំនាក់ទំនង" />

            {/* START CONTACT DESIGN AREA */}
            <section id="contact" className="contact-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-content-part wow fadeInUp delay-0-2s">
                                <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760765417/photo_002_fddau3.jpg" alt="" />
                                <p> តើលោកអ្នកចាប់អារម្មណ៍នឹងសេវាកម្ម��ើងខ្ញុំមែនទេ?</p>
                                <h2> រចនា​រូបភាព ថតរូប កីឡា និងកាត់តវីដេអូ</h2>
                                <p>សួស្ដី! នាងខ្ញុំ សារ៉ាត់ ជាក្រុមការងាររបស់ Yaksa Create ប្រសិនបើបងប្អូនចាប់អារម្មណ៍ សេវាកម្មរបស់យើង អាចទំនាក់ទំនងតាម សារនេះបាន។ សូមអរគុណ!</p>
                                {/* START CONTACT SINGLEDESIGN AREA */}
                                <div className="single-contact wow fadeInUp" data-wow-delay=".6s">
                                    <div className="about-social">
                                        <ul>
                                            <li><a href=""><i className="ri-facebook-circle-fill"></i></a></li>
                                            <li><a href=""><i className="ri-twitter-x-line"></i></a></li>
                                            <li><a href=""><i className="ri-linkedin-fill"></i></a></li>
                                            <li><a href=""><i className="ri-github-line"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                                {/* / END CONTACT SINGLEDESIGN AREA */}
                            </div>
                        </div>
                        {/* START CONTACT FORM DESIGN AREA */}
                        <div className="col-lg-6">
                            <div className="contact-form contact-form-area wow fadeInUp delay-0-4s">
                                <form id="contactForm" className="contact-form" action="#" method="post" onSubmit={(e) => e.preventDefault()}>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="name">Full Name</label>
                                                <input type="text" id="name" className="form-control" defaultValue="" placeholder="Steve Milner" required="" data-error="Please enter your Name" />
                                                <label htmlFor="name" className="for-icon"><i className="far fa-user"></i></label>
                                                <div className="help-block with-errors"></div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="email">Email Address</label>
                                                <input type="email" id="email" className="form-control" defaultValue="" placeholder="yaksacreative.com" required="" data-error="Please enter your Email" />
                                                <label htmlFor="email" className="for-icon"><i className="far fa-envelope"></i></label>
                                                <div className="help-block with-errors"></div>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor="subject">Subject</label>
                                                <input type="text" id="subject" className="form-control" defaultValue="" placeholder="Your Subject" required="" data-error="Please enter your Name" />
                                                <label htmlFor="subject" className="for-icon"><i className="far fa-user"></i></label>
                                                <div className="help-block with-errors"></div>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor="message">Your Message</label>
                                                <textarea name="message" id="message" className="form-control" rows="4" placeholder="Write Your message" required="" data-error="Please Write your Message"></textarea>
                                                <div className="help-block with-errors"></div>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group mb-0">
                                                <button type="submit" className="theme-btn">
                                                    ផ្ញើរសារ មកកាន់ខ្ញុំ <i className="ri-mail-line"></i>
                                                </button>
                                                <div id="msgSubmit" className="hidden"></div>
                                            </div>
                                        </div>
                                        <div className="col-md-12 text-center">
                                            <p className="input-success" style={{ display: 'none' }}>We have received your mail, We will get back to you soon!</p>
                                            <p className="input-error" style={{ display: 'none' }}>Sorry, Message could not send! Please try again.</p>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        {/* / END CONTACT FORM DESIGN AREA */}
                    </div>
                </div>
            </section>
            {/* / END CONTACT DESIGN AREA */}
        </>
    );
};

export default Contact;
