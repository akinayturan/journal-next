import {PageHeader} from '@/layout/Breadcrumb'
import Contact from "@/components/Contact";
import NavOne from "@/components/NavOne";
import ContactForm from "@/components/ContactForm";
import { getSiteConfig } from '@/config/site-config'

const site = getSiteConfig()
const metaTitle = site.contactPage.metaTitle

export const metadata = {
    title: `${metaTitle} | ${site.brandName}`,
    description: site.contactPage.metaDescription,
    openGraph: {
        title: `${metaTitle} | ${site.brandName}`,
        description: site.contactPage.metaDescription,
    }
}
export default function Page() {
    return <>
        <NavOne/>
        <PageHeader title={metaTitle}/>
        <Contact/>
        <ContactForm/>
    </>;
}
