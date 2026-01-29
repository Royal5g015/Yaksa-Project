import React, { useEffect } from 'react';
import WOW from 'wowjs';

const ProjectSingle = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    const galleryImages = [
        "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262183/v62_1175_xlderj.png",
        "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262206/v63_1213_ak9s8d.png",
        "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262243/v63_1214_dty5at.png",
        "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262115/work4_b9j9jq.jpg"
    ];

    return (
        <>
            <section className="single-page-hero-area">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-12">
                            <h2>Branch with Flowers</h2>
                            <p>Fill out the form below to get in touch with me. I'm always excited to hear about new opportunities and I'll do my best to respond to your inquiry within 24 hours.</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="single-project-page-design">
                <div className="single-project-image">
                    <img src="https://res.cloudinary.com/do0w1rzis/image/upload/v1760262206/v63_1213_ak9s8d.png" alt="Featured" />
                </div>
                <div className="container pt-60 pb-40">
                    <div className="row">
                        <div className="col-lg-4">
                            <div className="single-project-page-left wow fadeInUp delay-0-2s">
                                <div className="single-info">
                                    <p>Year</p>
                                    <h3>2024</h3>
                                </div>
                                <div className="single-info">
                                    <p>Client</p>
                                    <h3>Bento Studio</h3>
                                </div>
                                <div className="single-info">
                                    <p>Services</p>
                                    <h3>Web Design</h3>
                                </div>
                                <div className="single-info">
                                    <p>Project</p>
                                    <h3>Creative</h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <div className="single-project-page-right wow fadeInUp delay-0-4s">
                                <h2>Description</h2>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit utsadi sfejdis aliquam, purus sit amet luctus venenatis, lectus magna sansit trandis fringilla urna, porttitor rhoncus dolor purus non enim dollors praesent tabasi elementum facilisis leo.</p>
                                <p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable sourc consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row pt-60">
                        {galleryImages.map((img, index) => (
                            <div key={index} className="col-lg-6">
                                <a href={img} className="work-popup">
                                    <div className={`single-image wow fadeInUp delay-0-${(index + 1) * 2}s`}>
                                        <img src={img} alt={`Gallery ${index}`} />
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProjectSingle;
