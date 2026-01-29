import React from 'react';

const TeamMember = ({ text, name, role, image, delay }) => {
    return (
        <div className={`testimonial-item wow fadeInUp ${delay}`}>
            <div className="text">
                {text}
            </div>
            <div className="author">
                <img src={image} alt={name} />
            </div>
            <div className="testi-des">
                <h5>{name}</h5>
                <span>{role}</span>
            </div>
        </div>
    );
};

export default TeamMember;
