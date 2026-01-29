import React, { useEffect } from 'react';
import WOW from 'wowjs';
import Isotope from 'isotope-layout';
import imagesLoaded from 'imagesloaded';
import PageHeader from '../components/PageHeader';
import PortfolioItem from '../components/PortfolioItem';

const Projects = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();

        const grid = document.querySelector('.portfolio-grid');
        if (grid) {
            imagesLoaded(grid, function () {
                new Isotope(grid, {
                    itemSelector: '.portfolio-item',
                    layoutMode: 'masonry',
                    percentPosition: true,
                });
            });
        }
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
        },
        {
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262115/work4_b9j9jq.jpg",
            category: "Branding",
            title: "Green Plant on a Desk"
        },
        {
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262115/work5_on2p2f.jpg",
            category: "Mockup",
            title: "Orange Rose Flower"
        },
        {
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262115/work6_ovq7uj.jpg",
            category: "logo",
            title: "Rose Flower"
        }
    ];

    return (
        <>
            <PageHeader title="ការងាររបស់ខ្ញុំ" breadcrumb="កញ្ចប់ការងារ" />

            <div className="projects-area" id="projects">
                <div className="container-fluid">
                    <div className="row g-4 portfolio-grid">
                        {portfolioData.map((item, index) => (
                            <PortfolioItem key={index} {...item} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Projects;
