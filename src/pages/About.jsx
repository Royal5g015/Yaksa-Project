import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import Counter from '../components/Counter';

const About = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <>
            <PageHeader title="ហង់ សុភារ៉ា" breadcrumb="ប្រវត្តិរូបខ្ញុំ" />

            <section id="about" className="about-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="section-title section-white-title wow fadeInUp" data-wow-delay="0.2s">
                                <h2>ប្រវត្តិរូបខ្ញុំ</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-sm-12 about-image">
                            <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262116/me3_tb5hms.png" alt="Profile" />
                        </div>
                        <div className="col-lg-8 col-sm-12">
                            <div className="about-content-part wow fadeInUp" data-wow-delay="0.2s">
                                <p>ខ្ញុំបាទ សុភារ៉ា ជាបុគ្គលម្នាក់ដែលមាន ភាពរួសរាយរាក់ទាក់ មានទំនាក់ទំនងល្អ ជាពិសេសឧស្សាហ៍ព្យាយាម ក្នុងការសម្រេចកិច្ចការងារ។ លើសពីនេះទៀតខ្ញុំមាន បទពិសោធន៍ផ្នែករចនាក្រាហ្វិក និងកាត់តវីដេអូ រយៈពេល៤ឆ្នាំមកហើយ និងធ្លាប់ធ្វើជាជំនួយការផ្នែកថែទាំកុំព្យូទ័រ នៅសាកលវិទ្យាល័យស្វាយរៀង ព្រមទាំងចូលរួម ជាអ្នកថតរូប បាល់ទាត់ក្នុងលីគកំពូលកម្ពុជា។</p>
                            </div>
                            <div className="hero-counter-area d-flex justify-content-between wow fadeInUp" data-wow-delay="0.4s">
                                <div className="counter-item counter-text-wrap">
                                    <Counter className="count-text plus" speed="3000" stop="4" />
                                    <span className="counter-title">បទពិសោធន៍ជាអ្នករចនាក្រាហ្វិក</span>
                                </div>
                                <div className="counter-item counter-text-wrap">
                                    <Counter className="count-text k-plus" speed="3000" stop="1" />
                                    <span className="counter-title">បញ្ចប់ការងារ</span>
                                </div>
                                <div className="counter-item counter-text-wrap">
                                    <Counter className="count-text percent" speed="3000" stop="90" />
                                    <span className="counter-title">ការវាយតម្លៃ ការងារ</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="resume-area" id="resume">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6 col-md-6">
                            <div className="resume-wrapper wow fadeInUp" data-wow-delay="0.2s">
                                <div className="resume-box">
                                    <span className="resume-date">២០២១ - ២០២៤</span>
                                    <h2>គម្រោងភូមិមរតក</h2>
                                    <span>@ Phum Morodok</span>
                                    <p>ខ្ញុំបានចូលបម្រើការនៅក្រុមហ៊ុន ដោយធ្វើទទួលខុសត្រូវទៅលើ អ្នករចនារូបភាព​, បង្ហោះដ្រូន, និងកាត់តវីដេអូ, ការថត, រចនា​វីដេអូមានចលនាផងដែរ។</p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">២០២១ - ២០២៤</span>
                                    <h2>សាកលវិទ្យាល័យស្វាយរៀង</h2>
                                    <span>@ Svay Ring University</span>
                                    <p>ខ្ញុំបានសិក្សាជំនាញផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ នៅសាកលវិទ្យាល័យស្វាយរៀងរយពេល ៤ឆ្នាំ ទាក់ទងនឹងបច្ចេកវិទ្យា។</p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">២០០៨ - ២០២០</span>
                                    <h2>វិទ្យាល័យពោធិ៍ធំ</h2>
                                    <span>@ porthom high School</span>
                                    <p>ខ្ខ្ញុំបានសិក្សានៅវិទ្យាល័យ ចាប់ផ្ដើមពីថ្នាក់ទី៧ ដល់ទី១២ ហើយបន្តទៅសិក្សានៅសាកលវិទ្យាល័យ</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6 col-md-6">
                            <div className="resume-wrapper wow fadeInUp" data-wow-delay="0.4s">
                                <div className="resume-box">
                                    <span className="resume-date">២០ builder - Present</span>
                                    <h2>ខេមបូឌានព្រីមៀរលីគ (Freelancer)</h2>
                                    <span>@ cambidianpremierleague</span>
                                    <p>ខ្ញុំបានចូលទៅរៀនថតកីឡាបាត់ទាត់ ទាំងព្រីមៀរលីគ និងបាល់ទាត់អន្តរជាតិ(AFC) </p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">២០២៥ - Present</span>
                                    <h2>រ៉ូយ៉ាល់ ៥ជី</h2>
                                    <span>@ royal5grealty</span>
                                    <p>ញុំបានចូលបម្រើការនៅក្រុមហ៊ុន ដោយធ្វើទទួលខុសត្រូវទៅលើ អ្នករចនារូបភាព​ កែរូបភាព, បង្ហោះដ្រូន, និងកាត់តវីដេអូ, ការថត Event, កាន់ផេក រចនា​វីដេអូមានចលនា, ព្រមទាំងរៀបមាតិការ នៅក្នុងក្រុមហ៊ុន។</p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">២០២៤ - ២០២៥</span>
                                    <h2>Website, Animation And Video </h2>
                                    <span>@ Short course</span>
                                    <p>ខ្ញុំបានចូលសិក្សាមេរៀនបន្ថែម ទាំងចលនាក្រាហ្វិច បង្កើត Website និងការតវីដេអូផងដែរ។</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default About;
