import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';

const AboutProfile = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    return (
        <>
            <PageHeader title="សុខ សីហា" breadcrumb="ប្រវត្តិរូបខ្ញុំ" />

            <section id="about" className="about-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="section-title section-white-title wow fadeInUp delay-0-2s">
                                <h2>ប្រវត្តិរូបខ្ញុំ</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-sm-12 about-image">
                            <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262115/Seyha_c7quaq.jpg" alt="Profile" />
                        </div>
                        <div className="col-lg-8 col-sm-12">
                            <div className="about-content-part wow fadeInUp delay-0-2s">
                                <p>ខ្ញុំបាទ សីហា ឆ្នាំ២០១៧ បញ្ចប់ការសិក្សានៅសកលវិទ្យាល័យ Norton ផ្នែក IT ចាប់ផ្ដើមធ្វើការផ្នែកនាក់រចនារូបភាព នៅឆ្នាំ២០១៦ ពោលកំពុងរៀនឆ្នាំទី៣ នៅឆ្នាំ២០១៨ បានចូលធ្វើការក្នុងក្លឹបបាល់ទាល់មួយក្នុងស្រុក ផ្នែករចនារូបភាព នៅឆ្នាំ២០១៩ បានចាប់ផ្ដើមថតរូប ផ្នែកកីឡា នៅឆ្នាំ២០២០ ក៏បានបន្តការការងារជានាក់រចនានិង ថតរូបរហូតមកដល់បច្ចុប្បន្ននេះ</p>
                            </div>
                            <div className="hero-counter-area d-flex justify-content-between wow fadeInUp delay-0-4s">
                                <div className="counter-item counter-text-wrap">
                                    <span className="count-text plus" data-speed="3000" data-stop="10">10</span>
                                    <span className="counter-title">បទពិសោធន៍ជាអ្នករចនាក្រាហ្វិក</span>
                                </div>
                                <div className="counter-item counter-text-wrap">
                                    <span className="count-text k-plus" data-speed="3000" data-stop="4">4</span>
                                    <span className="counter-title">បញ្ចប់ការងារ</span>
                                </div>
                                <div className="counter-item counter-text-wrap">
                                    <span className="count-text percent" data-speed="3000" data-stop="90">90</span>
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
                            <div className="resume-wrapper wow fadeInUp delay-0-2s">
                                <div className="resume-box">
                                    <span className="resume-date">នៅឆ្នាំ២០១៩</span>
                                    <h2>វិស័យថតរូប</h2>
                                    <span>@ photography</span>
                                    <p>ស្របពេលជាមួយគ្នានោះ ខ្ញុំបានចាប់ផ្តើមពង្រឹងជំនាញបន្ថែមដោយផ្តោតលើការថតរូបផ្នែកកីឡា។ ការវិវត្តនេះបានអនុញ្ញាតឱ្យខ្ញុំបញ្ចូលគ្នានូវភាពច្នៃប្រឌិត និងភាពប៉ិនប្រសប់ក្នុងការចាប់យកព្រឹត្តិការណ៍រស់រវើក។</p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">នៅឆ្នាំ២០១៧</span>
                                    <h2>សាកលវិទ្យាល័យ Norton</h2>
                                    <span>@ Norton University</span>
                                    <p>ខ្ញុំបានបញ្ចប់ការសិក្សានៅខែសីហា ឆ្នាំ២០១៧។ ទោះបីជាយ៉ាងនេះក្តី ខ្ញុំបានចាប់ផ្តោមកសាងបទពិសោធន៍វិជ្ជាជីវៈមុនពេលបញ្ចប់ការសិក្សាផងដែរ។</p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">នៅឆ្នាំ ២០១៦</span>
                                    <h2>វិស័យរចនារូបភាព</h2>
                                    <span>@ wearefootball</span>
                                    <p>នៅក្នុងឆ្នាំ២០១៦ (អំឡុងពេលសិក្សាឆ្នាំទី ៣)ខ្ញុំបានចាប់ផ្តើមអាជីពជាផ្លូវការនៅក្នុងវិស័យ រចនារូបភាព ដែលជាការចាប់ផ្តើមដ៏សំខាន់ក្នុងការអនុវត្តចំណេះដឹងផ្នែកបច្ចេកទេសទៅក្នុងវិស័យច្នៃប្រឌិត។</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6 col-md-6">
                            <div className="resume-wrapper wow fadeInUp delay-0-4s">
                                <div className="resume-box">
                                    <span className="resume-date">ឆ្នាំ២០២០​ - បច្ចុប្បន្ន</span>
                                    <h2>ក្រាហ្វិច និងថតរូប</h2>
                                    <span>@ Graphicandphotography</span>
                                    <p>ខ្ញុំបានបន្តពង្រឹងអាជីពរបស់ខ្ញុំដោយទទួលបន្ទុកទាំងតួនាទីជា អ្នករចនាក្រាហ្វិក និង អ្នកថតរូប។ ខ្ញុំនៅតែបន្តធ្វើការងាររួមបញ្ចូលគ្នានៃជំនាញ ទាំងពីរនេះរហូតមកដល់ពេលបច្ចុប្បន្ន ដែលបង្ហាញពីភាពបត់បែន និងបទពិសោធន៍ទូលំទូលាយក្នុងវិស័យ Media និង Creative。</p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">នៅចន្លោះឆ្នាំ២០២០​</span>
                                    <h2>Kbeung Creative Studio</h2>
                                    <span>@ Kbeungcreative</span>
                                    <p>ខ្ញុំបានបន្តពង្រឹងជំនាញរបស់ខ្ញុំតាមរយៈបទពិសោធន៍ការងារ។ តួនាទីចម្បងរបស់ខ្ញុំគឺជាអ្នករចនាក្រាហ្វិក ដែលខ្ញុំទទួលបន្ទុកលើការផលិតនូវមាតិការូបភាពច្នៃប្រឌិត និងការរចនាឌីជីថលផ្សេងៗ。</p>
                                </div>
                                <div className="resume-box">
                                    <span className="resume-date">២០២១ - បច្ចុប្បន្ន</span>
                                    <h2>ភូមិមរតក</h2>
                                    <span>@ Phum Morodok</span>
                                    <p>ខ្ញុំក៏បានចូលរួមធ្វើការជា Freelancer នៅក្នុងគម្រោងភូមិមរតក។ ការចូលរួមនេះបានផ្តល់ឱកាសឱ្យខ្ញុំប្រើប្រាស់ជំនាញច្នៃប្រឌិតរបស់ខ្ញុំក្នុងការងារអភិរក្ស នូវវប្បធម៌。</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AboutProfile;
