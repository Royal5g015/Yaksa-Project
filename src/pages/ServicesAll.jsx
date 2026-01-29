import React, { useState, useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';

const ServicesAll = () => {
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    const projects = [
        {
            category: 'content',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1765680320/Post-6_nfjpiv.jpg',
            title: 'សកម្មភាពពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ',
            description: 'អបអរសាទរពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិខ្មែរ ជាពិសេស បងប្អូនប្រជាពលរដ្ឋខ្មែរទូទាំងប្រទេស...',
            date: '17/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-Sankranta'
        },
        {
            category: 'brand',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1760262185/v63_1217_ue4u4k.png',
            title: 'តើធ្វើដូចម្ដេចដើម្បីបង្កើត Branding ?',
            description: 'ការបង្កើតអត្តសញ្ញាណក្រុមហ៊ុនឱ្យមានភាពទាក់ទាញ និងចំណាំបានងាយស្រួល...',
            date: '17/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-Sankranta'
        },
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
        },
        {
            category: 'photography',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1764497079/Post-1_y4ntwo.jpg',
            title: 'ការសិក្សាបញ្ចប់ ក្តីសង្ឃឹមចាប់ផ្តើម',
            description: 'ថ្ងៃទទួលសញ្ញាប័ត្រ គឺជាថ្ងៃដ៏មានន័យ ពោរពេញដោយក្តីសប្បាយ និងមោទនភាព ដែលនឹងក្លាយជាអនុស្សាវរីយ៍ដ៏មាន...',
            date: '15/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-pre_graduation'
        },
        {
            category: 'photography',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1766402139/Post-10_r2xyfu.jpg',
            title: 'សញ្ញាប័ត្រ ជាលទ្ធផលនៃការខិតខំប្រឹងប្រែង',
            description: 'ថ្ងៃទទួលសញ្ញាប័ត្រ គឺជាថ្ងៃដ៏មានន័យ និងសារៈសំខាន់បំផុតមួយ ក្នុងជីវិតរបស់សិស្សនិស្សិត...',
            date: '15/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-pre_graduation_acc'
        },
        {
            category: 'photography',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1764507942/Post-2_rbnszx.jpg',
            title: 'សម្រាកលំហែជាមួយធម្មជាតិ',
            description: 'ជាទូទៅ រីសតមិនត្រឹមតែជាកន្លែងកម្សាន្តប៉ុណ្ណោះទេ ប៉ុន្តែជាកន្លែងបង្កើតអនុស្សាវរីយ៍ដ៏ស្រស់ស្អាត និងបង្កើនសុខភាពផ្លូវចិត្ត...',
            date: '15/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-1'
        },
        {
            category: 'logo',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1766413005/Post-12_jqoosk.jpg',
            title: 'ការរចនាឡូហ្គោសម្រាប់អាជីវកម្មថ្មី',
            description: 'ឡូហ្គោគឺជាមុខមាត់ដំបូងបង្អស់ដែលអតិថិជនបានឃើញ និងចងចាំជានិច្ច...',
            date: '15/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-pre_graduation'
        },
        {
            category: 'design',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1766484104/Post-14_kgfycq.jpg',
            title: 'គន្លឹះរចនាក្រាហ្វិកឱ្យទាក់ទាញ',
            description: 'ការប្រើប្រាស់ពណ៌ និងរូបភាពឱ្យត្រូវតាមស្តង់ដារបច្ចេកទេស...',
            date: '15/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-pre_graduation'
        },
        {
            category: 'design',
            image: 'https://res.cloudinary.com/do0w1rzis/image/upload/v1766484104/Post-13_m46okd.jpg',
            title: 'គន្លឹះរចនាក្រាហ្វិកឱ្យទាក់ទាញ',
            description: 'ការប្រើប្រាស់ពណ៌ និងរូបភាពឱ្យត្រូវតាមស្តង់ដារបច្ចេកទេស...',
            date: '15/09/2024',
            author: 'YakSa Creative',
            link: '/blog-details-pre_graduation'
        }
    ];

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(project => project.category === filter);

    const categories = [
        { id: 'all', label: 'ទាំងអស់' },
        { id: 'photography', label: 'ថតរូប និង វីដេអូ' },
        { id: 'logo', label: 'និមិត្តសញ្ញា (ឡូហ្គោ)' },
        { id: 'content', label: 'មាតិកា' },
        { id: 'design', label: 'រចនាក្រាហ្វិក' },
        { id: 'brand', label: 'អត្តសញ្ញាណក្រុមហ៊ុន' }
    ];

    return (
        <>
            <PageHeader title="កញ្ចប់កាងារទូទៅ" breadcrumb="កញ្ចប់ការងារ" />

            <div className="tabs-container">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className={`tab-btn ${filter === cat.id ? 'active' : ''}`}
                        onClick={() => setFilter(cat.id)}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            <div className="cards-grid">
                {filteredProjects.map((project, index) => (
                    <ProjectCard key={index} {...project} delay={`${(index % 3) * 0.2 + 0.2}s`} />
                ))}
            </div>
        </>
    );
};

export default ServicesAll;
