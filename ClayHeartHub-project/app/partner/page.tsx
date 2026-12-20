import { PageHero, SectionHeading, CtaBand, Faq } from "@/components/site/section";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { FAQS } from "@/lib/site";

export const metadata = { title: "Partner With Us", description: "Facility owners and organisations: join the ClayHeartHub network or sponsor emerging talent." };

export default function Partner() {
  return (
    <>
      <PageHero eyebrow="Partner with us" title={<>Work with us. <span className="text-clay">Back the next generation.</span></>} lede="Two ways to start a conversation: a partnership enquiry for facilities and organisations, or a sponsorship enquiry. Our team reviews every enquiry and manages all partner listings." image="filmStudio" />
      <section id="facilities" className="section-y scroll-mt-24"><div className="page-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionHeading eyebrow="Facilities & organisations" title="Partnership enquiry." lede="Tell us about your facility or organisation. Our team reviews every enquiry; partners and any member discounts are listed only once agreed. There is no partner login — the ClayHeartHub team manages listings." />
        <EnquiryForm kind="facility" heading={false} /></div></section>
      <section id="sponsors" className="scroll-mt-24 bg-ivory-200"><div className="page-x section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionHeading eyebrow="Sponsors & supporters" title="Sponsorship enquiry." lede="Interested in supporting members or events? Tell us what you have in mind and we will reply by email." />
        <EnquiryForm kind="sponsor" heading={false} /></div></section>
      <section className="section-y"><div className="page-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><SectionHeading eyebrow="FAQ" title="Partnership questions." /><Faq items={FAQS.partners} /></div></section>
      <CtaBand title={<>Let&rsquo;s build this <span className="accent-serif text-clay">together.</span></>} primary={{ label: "Contact us", href: "/contact" }} secondary={{ label: "See membership", href: "/membership" }} />
    </>);
}
