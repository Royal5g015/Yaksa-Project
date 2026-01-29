import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';

const ServicePhotography = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    const photographyProjects = [
        {
            category: 'photography',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1765680320/Post-6_nfjpiv.jpg',
            title: 'សកម្មភាពពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ',
            description: 'អបអរសាទរពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ ជាពិសេស បងប្អូនប្រជាពលរដ្ឋខ្មែរទូទាំងប្រទេស...',
            date: '17/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-Sankranta'
        },
        {
            category: 'photography',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1766377611/ra-18_au7blm.jpg',
            title: 'តើការថតបាល់ទាត់មានសារៈសំខាន់និង បង្កើតឱកាសអ្វីខ្លះសម្រាប់យុវជន?',
            description: 'ការថតបាល់ទាត់គឺជាកីឡាដែលមានសារៈសំខាន់យ៉ាងខ្លាំង...',
            date: '17/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-Sankranta'
        }
    ];

    return (
        <>
            <PageHeader title="ថតរូប និង វីដេអូ" breadcrumb="កញ្ចប់ការងារ" />

            <section className="blog-container">
                {photographyProjects.map((project, index) => (
                    <article key={index} className="blog-card">
                        <ProjectCard {...project} />
                    </article>
                ))}
            </section>
        </>
    );
};

export default ServicePhotography;
