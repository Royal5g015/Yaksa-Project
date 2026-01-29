import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ image, title, description, date, author, link, category, delay = "0.2s" }) => {
    return (
        <div className={`card filter-item ${category} wow fadeInUp`} data-wow-delay={delay}>
            <ul>
                <li>
                    <Link to={link} reloadDocument>
                        <img src={image} className="card-image" alt={title} />
                        <div className="card-content">
                            <h3 className="card-title">{title}</h3>
                            <p className="card-desc">{description}</p>
                            <div className="card-footer">
                                <span><i className="far fa-calendar-alt"></i> {date}</span>
                                <span><i className="fas fa-user"></i> {author}</span>
                            </div>
                        </div>
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default ProjectCard;
