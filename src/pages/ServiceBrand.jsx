import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';

const ServiceBrand = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    const brandingProjects = [
        {
            category: 'brand',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1760262185/v63_1217_ue4u4k.png',
            title: 'តើធ្វើដូចម្ដេចដើម្បីបង្កើត Branding ?',
            description: 'ការបង្កើតអត្តសញ្ញាណក្រុមហ៊ុនឱ្យមានភាពទាក់ទាញ និងចំណាំបានងាយស្រួល...',
            date: '17/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-Sankranta'
        }
        // Add more branding projects as needed
    ];

    return (
        <>
            <PageHeader title="អត្តសញ្ញាណក្រុមហ៊ុន" breadcrumb="កញ្ចប់ការងារ" />

            <section className="blog-container">
                {brandingProjects.map((project, index) => (
                    <article key={index} className="blog-card">
                        <ProjectCard {...project} />
                    </article>
                ))}
            </section>
        </>
    );
};

export default ServiceBrand;
