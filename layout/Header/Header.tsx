'use client'

import React from "react";
import { getSiteConfig } from "@/config/site-config";

export default function Header() {
    const site = getSiteConfig();

    return (
        <header className={`header-area `}>
            <div className="topbar-one">
                <div className="container">
                    <div className="topbar-one__left">
                        <a target="_blank" rel="noreferrer" href={site.topBar.issnUrl}>{site.topBar.issnLabel}</a>
                    </div>
                    <div className="topbar-one__right">
                        <a target="_blank" rel="noreferrer" href={site.topBar.submissionUrl}>{site.topBar.submissionLabel}</a>
                    </div>
                </div>
            </div>
        </header>
    )
};
