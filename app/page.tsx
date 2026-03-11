import NavOne from "@/components/NavOne";
import AboutOne from "@/components/AboutOne";
import AboutTwo from "@/components/AboutTwo";
import React from "react";
import { getSiteConfig } from "@/config/site-config";

const site = getSiteConfig()

export const metadata = {
    title: site.metadata.title,
    description: site.metadata.description,
    alternates: {
        canonical: site.domain
    },
    openGraph: {
        title: site.metadata.title,
        description: site.metadata.description,
        url: site.domain
    }
}

export default function HomePage() {
    return (
        <>
                <NavOne />
                <AboutOne />
                <AboutTwo />
        </>
    )
}
