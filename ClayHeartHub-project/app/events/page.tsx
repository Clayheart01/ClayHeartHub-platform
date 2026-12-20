import { PageHero, SectionHeading, CtaBand } from "@/components/site/section";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { getEvents } from "@/lib/repo";

export const metadata = { title: "Events & Workshops", description: "Workshops, masterclasses and community events from ClayHeartHub." };

export default async function Events() {
  const events = await getEvents();
  return (
    <>
      <PageHero eyebrow="Events & workshops" title={<>Come together. <span className="text-clay">Create together.</span></>} lede="Workshops, masterclasses and community events for members and the wider community." image="eventAudience" />
      <section className="section-y">
        <div className="page-x">
          {events.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink/25 bg-white/50 p-8 md:p-12"><h2 className="t-section">The first events will be announced here</h2><p className="mt-4 max-w-prose text-ink-500">No events are scheduled yet. Register your interest below and we will tell you first when dates, locations and registration open.</p></div>
          ) : (
            <ul className="grid gap-5 md:grid-cols-2">{events.map((e) => (<li key={e.slug} className="rounded-2xl border border-ink/10 bg-white p-7"><p className="eyebrow text-clay-deep">{e.category} · {e.status}</p><h3 className="t-card mt-2">{e.title}</h3><p className="mt-1 text-sm text-ink-500"><time dateTime={e.startsAt}>{new Date(e.startsAt).toLocaleDateString("en-GB", { dateStyle: "long" })}</time> · {e.location}</p><p className="mt-3 text-ink-500">{e.summary}</p>{e.registrationHref && <a className="mt-4 inline-block font-semibold text-clay-deep underline underline-offset-4" href={e.registrationHref}>Register</a>}</li>))}</ul>)}
        </div>
      </section>
      <section id="interest" className="scroll-mt-24 bg-ivory-200"><div className="page-x section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><SectionHeading eyebrow="Stay informed" title="Register your interest." lede="Tell us which kinds of events you want to hear about." /><EnquiryForm kind="event" heading={false} /></div></section>
      <CtaBand title={<>Want to host or support an <span className="accent-serif text-clay">event?</span></>} primary={{ label: "Partner with us", href: "/partner" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </>);
}
