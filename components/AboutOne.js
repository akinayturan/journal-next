import React from 'react';
import circle from '../assets/images/circle-stripe.png';
import Image from "next/image";
import { getSiteConfig } from '@/config/site-config';

function AboutOne() {
    const site = getSiteConfig();

    return (
        <section className="about-one ">
            <Image src={circle} className="about-one__circle" alt="" />
                <div className="container text-center">
                    <div className="block-title text-center">
                        <a target="_blank" rel="noreferrer" className="block-title__title" href={site.home.titleUrl}>
                            <h2 className="block-title__title">{site.displayName}</h2>
                        </a>
                    </div>

                    <p className="about-one__text">
                        {site.home.introText[0]}
                        <br />
                        {site.home.introText[1]}
                    </p>
                    <a href={site.home.cta.href} target="_blank" rel="noreferrer" className="thm-btn about-one__btn">{site.home.cta.label}</a>
                </div>
        </section>
    );
}

export default AboutOne;
