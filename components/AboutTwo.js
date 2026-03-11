import React from 'react';
import { getSiteConfig } from '@/config/site-config';

export default function AboutTwo() {
    const site = getSiteConfig();

    return (
        <section className="about-two">
            <div className="container">
                <div className="row">
                    <div className="col-xl-12">
                        <div className="about-one__about-page">
                            <div className="about-one__text">
                                {site.home.features.map((feature, index) => (
                                    <React.Fragment key={feature.title}>
                                        <div className="about-two__single">
                                            <div className="about-two__single-icon">
                                                <i className={feature.icon}></i>
                                            </div>
                                            <div className="about-two__single-content">
                                                <p className="about-two__single-text">{feature.title}</p>
                                                <p>{feature.text}</p>
                                            </div>
                                        </div>
                                        {index < site.home.features.length - 1 ? <br /> : null}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
