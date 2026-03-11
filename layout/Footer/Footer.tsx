"use client";

import React from 'react';
import Link from "next/link";
import { getSiteConfig } from "@/config/site-config";

export default function Footer() {
    const site = getSiteConfig();

    const scrollTop = () => {
        window.scrollTo(0, 0);
    };

    return (

        <div>
            <footer className="site-footer">
                <div className="site-footer__upper">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-4 col-lg-6 col-sm-12">
                                <div className="footer-widget footer-widget__contact">
                                    <ul className="list-unstyled footer-widget__course-list">
                                        {site.footer.stats.map((item) => (
                                            <li key={item.label}>
                                                <h2>{item.label}</h2>
                                                <p>{item.value}</p>
                                            </li>
                                        ))}
                                        <li>
                                            <a href={site.footer.primaryButton.href} target="_blank" rel="noreferrer" className="thm-btn">
                                                {site.footer.primaryButton.label}
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-6 col-sm-12">
                                <div className="footer-widget footer-widget__contact">
                                    <ul className="list-unstyled footer-widget__course-list">
                                        {site.footer.info.map((item) => (
                                            <li key={item.label}>
                                                <h2>{item.label}</h2>
                                                <p>{item.value}</p>
                                            </li>
                                        ))}
                                        <li>
                                            <a href={site.footer.secondaryButton.href} target="_blank" rel="noreferrer" className="thm-btn">
                                                {site.footer.secondaryButton.label}
                                            </a>
                                        </li>
                                    </ul>

                                </div>
                            </div>

                            <div className="col-xl-4 col-lg-6 col-sm-12">
                                <div className="footer-widget footer-widget__about">
                                    <h2 className="footer-widget__title">{site.footer.aboutTitle}</h2>
                                    <p className="footer-widget__text">{site.footer.aboutText}</p>
                                    <div className="footer-widget__btn-block">
                                        {site.footer.actionButtons.map((item) => item.internal ? (
                                            <Link key={item.label} href={item.href} className="thm-btn">{item.label}</Link>
                                        ) : (
                                            <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="thm-btn">
                                                {item.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="site-footer__bottom">
                    <div className="container">
                        <p className="site-footer__copy">&copy; Copyright {new Date().getFullYear()} by <a target="_blank" href="https://sub.fyi/">Sub.fyi</a></p>
                        <div className="site-footer__social">
                            <div onClick={scrollTop} className="scroll-to-target site-footer__scroll-top"><i
                                className="fas fa-arrow-up"></i></div>
                            {site.footer.socialLinks.map((item) => (
                                <a key={item.href} target="_blank" rel="noreferrer" href={item.href} aria-label={item.label}>
                                    <i className={item.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>

            <div className="search-popup">
                <div className="search-popup__overlay custom-cursor__overlay search-overlay"></div>
                <div className="search-popup__inner">
                    <form action="#" className="search-popup__form">
                        <input type="text" name="search" placeholder="Type here to Search...." />
                        <button type="submit"><i className="kipso-icon-magnifying-glass"></i></button>
                        <div className="cancel"><i className="fas fa-times-circle"></i></div>
                    </form>
                </div>
            </div>
        </div>
    );
}
