import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import PortfolioItem from '../components/PortfolioItem';

const ProjectsTwoColumn = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    const portfolioData = [
        {
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262183/v62_1175_xlderj.png",
            category: "Branding",
            title: "Glasses of Cocktail",
            isVideo: true,
            videoUrl: "https://www.youtube.com/watch?v=qZEPs3vmYB4"
        },
        {
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262206/v63_1213_ak9s8d.png",
            category: "Mockup",
            title: "A Branch with Flowers",
            link: "/single-project"
        }
    ];

    return (
        <>
            <PageHeader title="កញ្ចប់កាងារទូទៅ" breadcrumb="កញ្ចប់ការងារ" />

            <div className="projects-area" id="projects">
                <div className="container-fluid">
                    <div className="row g-4 portfolio-grid">
                        {portfolioData.map((item, index) => (
                            <div key={index} className="col-md-6">
                                <PortfolioItem {...item} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProjectsTwoColumn;
