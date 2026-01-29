import React from 'react';

const ServiceItem = ({ number, title, description, iconClass = "ri-arrow-right-up-line", delay = "0.2s" }) => {
    return (
        <div className="service-item wow fadeInUp" data-wow-delay={delay}>
            <i className={iconClass}></i>
            <h5>{number}</h5>
            <h4>{title}</h4>
            <p>{description}</p>
        </div>
    );
};

export default ServiceItem;
