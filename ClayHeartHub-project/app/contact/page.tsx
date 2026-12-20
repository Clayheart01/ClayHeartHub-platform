import { PageHero, SectionHeading, Faq } from "@/components/site/section";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { FAQS, SITE } from "@/lib/site";
import { SERVICE_AREA_TEXT } from "@/lib/company";

export const metadata = { title: "Contact & FAQ", description: "Contact ClayHeartHub and read answers to common questions." };

export default function Contact() {
  const { email, whatsapp } = SITE.contact;
  return (
    <>
      <PageHero eyebrow="Contact & FAQ" title={<>Let&rsquo;s <span className="text-clay">talk.</span></>} lede="Questions about membership, workshops, creative direction or events? Email us and we will reply." image="designTeam" />
      <section className="section-y"><div className="page-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div><SectionHeading eyebrow="Get in touch" title="Send us a message." lede={`We serve members in ${SERVICE_AREA_TEXT}.`} />
          {(email || whatsapp) && <ul className="mt-8 space-y-2 text-ink-500">{email && <li><a className="font-semibold text-clay-deep underline underline-offset-4" href={`mailto:${email}`}>{email}</a></li>}{whatsapp && <li><a className="font-semibold text-clay-deep underline underline-offset-4" href={whatsapp} rel="noopener noreferrer" target="_blank">Message on WhatsApp</a></li>}</ul>}</div>
        <EnquiryForm kind="contact" heading={false} /></div></section>
      <section className="bg-ivory-200"><div className="page-x section-y">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions." />
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          {([["Membership", FAQS.membership], ["Partners & sponsors", FAQS.partners], ["General", FAQS.general]] as const).map(([h, items]) => (<div key={h}><h3 className="t-card mb-4">{h}</h3><Faq items={[...items]} /></div>))}
        </div></div></section>
    </>);
}
