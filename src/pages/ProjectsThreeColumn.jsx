import React, { useEffect } from 'react';
import WOW from 'wowjs';
import PageHeader from '../components/PageHeader';
import PortfolioItem from '../components/PortfolioItem';

const ProjectsThreeColumn = () => {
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
        },
        {
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262243/v63_1214_dty5at.png",
            category: "Video",
            title: "Orange Rose Flower",
            isVideo: true,
            videoUrl: "https://www.youtube.com/watch?v=qZEPs3vmYB4"
        }
        // Add more items to fill 3 columns if needed
    ];

    return (
        <>
            <PageHeader title="ព័ត៏មានកីឡាជាតិ" breadcrumb="កញ្ចប់ការងារ" />

            <div className="projects-area" id="projects">
                <div className="container-fluid">
                    <div className="row g-4 portfolio-grid">
                        {portfolioData.map((item, index) => (
                            <div key={index} className="col-md-6 col-xl-4">
                                <PortfolioItem {...item} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProjectsThreeColumn;
