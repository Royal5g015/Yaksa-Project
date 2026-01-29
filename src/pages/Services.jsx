import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import ServiceItem from '../components/ServiceItem';

const Services = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    const servicesData = [
        {
            number: "០១",
            title: "ប្រព័ន្ធផ្សព្វផ្សាយសង្គម",
            description: "សេវាកម្ម រចនា​កាត់តវីដេអូ និងការធ្វើការរចនាទៅលើផលិតផល ព្រមទាំងមានការរៀបមាតិការថ្មីៗ",
            delay: "0.2s"
        },
        {
            number: "០២",
            title: "ថតរូប និងវីដេអូ",
            description: "ទទួលថត និងកាត់តវីដេអូ គ្រប់កម្មវិធី",
            delay: "0.4s"
        },
        {
            number: "០៣",
            title: "បង្កើត ឡូហ្គោ",
            description: "រចនា ឡូហ្គោថ្មីៗ ដល់អ្នកអាជីវកម្មផ្សេងៗ",
            delay: "0.6s"
        },
        {
            number: "០៤",
            title: "ការរចនាម៉ាកយីហោ",
            description: "ម៉ាកយីហោផ្ដល់ឱ្យអាជីវកម្មរបស់អ្នកនូវ អត្តសញ្ញាណមួយ វាផ្ដល់ឱ្យ អ្នកប្រើប្រាស់នូវអ្វីមួយដើម្បីទាក់ទាញនិងភ្ជាប់ជាមួយលើសពីផលិតផលឬសេវាកម្មដែលពួកគេកំពុងទិញពិតប្រាកដ។",
            delay: "0.8s"
        }
    ];

    return (
        <>
            <PageHeader title="សេវាកម្ម" breadcrumb="សេវាកម្មរបស់ខ្ញុំ" />

            <section id="services" className="services-area">
                <div className="container">
                    <div className="row">
                        {servicesData.map((service, index) => (
                            <div key={index} className={(index === 0 || index === 3 || index === 4 || index === 7) ? "col-lg-8 col-md-7" : "col-lg-4 col-md-5"}>
                                <ServiceItem
                                    number={service.number}
                                    title={service.title}
                                    description={service.description}
                                    delay={service.delay}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Services;
