'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getLogoSrc, getSiteConfig } from '@/config/site-config';

function NavOne() {
    const [sticky, setSticky] = useState(false);
    const site = getSiteConfig();
    const logoSrc = getLogoSrc();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 70) {
                setSticky(true);
            } else {
                setSticky(false);
            }
        };

        const mobileMenu = () => {
            const mainNavToggler = document.querySelector(".menu-toggler");
            const mainNav = document.querySelector(".main-navigation");

            if (mainNavToggler && mainNav) {
                mainNavToggler.addEventListener("click", () => {
                    mainNav.style.display = mainNav.style.display !== "block" ? "block" : "none";
                });
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll);
        mobileMenu(); // Call it after ensuring the elements exist in the DOM

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        const searchButton = () => {
            const searchToggle = document.querySelector(".search-toggle");
            const searchPopup = document.querySelector(".search-popup");
            const searchClose = document.querySelector(".cancel");
            const searchOverlay = document.querySelector(".search-overlay");

            if (searchToggle && searchPopup && searchClose && searchOverlay) {
                searchToggle.addEventListener("click", () => {
                    searchPopup.classList.add('active');
                });

                searchClose.addEventListener("click", () => {
                    searchPopup.classList.remove('active');
                });

                searchOverlay.addEventListener("click", () => {
                    searchPopup.classList.remove('active');
                });
            }
        };

        searchButton(); // Call it after ensuring the elements exist in the DOM
    }, []);

    return (
        <header className="site-header site-header__header-one ">
            <nav className={`navbar navbar-expand-lg navbar-light header-navigation stricky `}>
                <div className="container clearfix">
                    <div className="logo-box clearfix">
                        <Link href="/" className="navbar-brand">
                            <img src={logoSrc} className="main-logo" width={site.logo.width} alt={site.logo.alt} /> <h1>{site.brandName}</h1>
                        </Link>
                        <div className="header__social">
                            {site.headerSocialLinks.map((item) => (
                                <a key={item.href} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                                    <i className={item.icon}></i>
                                </a>
                            ))}
                        </div>
                        <button className="menu-toggler">
                            <span className="fas fa-bars"></span>
                        </button>
                    </div>
                    <div className="main-navigation">
                        <ul className=" navigation-box">
                            {site.navigation.map((item) => (
                                <li key={item.label}>
                                    {item.internal ? (
                                        <Link href={item.href}>{item.label}</Link>
                                    ) : (
                                        <a href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
            <div className="site-header__decor">
                <div className="site-header__decor-row">
                    <div className="site-header__decor-single">
                        <div className="site-header__decor-inner-1"></div>
                    </div>
                    <div className="site-header__decor-single">
                        <div className="site-header__decor-inner-2"></div>
                    </div>
                    <div className="site-header__decor-single">
                        <div className="site-header__decor-inner-3"></div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default NavOne;
