import React, { useEffect } from 'react';
import WOW from 'wowjs';
import TeamMember from '../components/TeamMember';

const Terms = () => {
    useEffect(() => {
        const wow = new WOW.WOW({ live: false });
        wow.init();
    }, []);

    const teamMembers = [
        {
            name: "Sok Seyha",
            role: "Senior Graphic Designer",
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262115/Seyha_c7quaq.jpg",
            text: "I'm known for my positive outlook and cheerful personality, I'm always eager to learn about new places and meet new people. I believe that travel is the best way to learn about the world and expand your horizons.",
            delay: "delay-0-2s",
            col: "col-lg-6 col-md-6"
        },
        {
            name: "Hong Sopheara",
            role: "Graphic Designer",
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760262116/me3_tb5hms.png",
            text: "As a graphic designer, I believe that effective problem-solving is essential. By combining my troubleshoot and my design skill, I aim to bring their visions to life together.",
            delay: "delay-0-4s",
            col: "col-lg-6 col-md-6"
        },
        {
            name: "Mom Sarath",
            role: "General Manager",
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1760765417/photo_002_fddau3.jpg",
            text: "Hello planners help people to knowledge in about how to invest and in save their moneye the most efficient way eve plan ners help people tioniio know ledige in about how.",
            delay: "delay-0-6s",
            col: "col-lg-4 col-md-6"
        },
        {
            name: "Kim Chinda",
            role: "Backend Developer",
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1763276505/da_ztxjqp.jpg",
            text: "Junior Backend Engineer (Java, Spring Boot), Scalable API Architect, Helping Businesses Build Robust Systems.",
            delay: "delay-0-8s",
            col: "col-lg-4 col-md-6"
        },
        {
            name: "Preap NY",
            role: "Full Stack Developer",
            image: "https://res.cloudinary.com/do0w1rzis/image/upload/v1763277994/ny_a1zm1u.jpg",
            text: "Back-End Developer with expertise in C#(ASP.NET) and Java (Spring), with database(SQL) to be responsible for building robust, scalable web applications and API with front-end.",
            delay: "delay-0-9s",
            col: "col-lg-4 col-md-6"
        }
    ];

    return (
        <section className="testimonials-area mt-100 mb-100">
            <div className="container">
                <div className="row">
                    <div className="col-xl-12 col-lg-12">
                        <div className="section-title section-black-title wow fadeInUp delay-0-2s">
                            <h2>ក្រុមការងារ</h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {teamMembers.map((member, index) => (
                        <div key={index} className={member.col}>
                            <TeamMember {...member} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Terms;
