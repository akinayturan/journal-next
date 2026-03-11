import React from "react";
import {PageHeader} from "@/layout/Breadcrumb";
import NavOne from "@/components/NavOne";
import { getSiteConfig } from "@/config/site-config";

export default function NotFoundPage() {
    const site = getSiteConfig();

    return <>
        <NavOne/>
        <PageHeader title={"404"}/>
        <div className='container my-5'>
            <div className='row service-wrap my-5'>
                <div className='col my-5'>
                    <p className='my-5'>
                        {site.notFound.message}
                    </p>
                </div>
            </div>
        </div>
    </>
}
