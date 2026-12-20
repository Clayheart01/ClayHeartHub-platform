import { PageHero, SectionHeading, CtaBand, Faq, ImageCard } from "@/components/site/section";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal } from "@/components/ui/reveal";
import { AUDIENCES, BENEFITS, FAQS, STEPS } from "@/lib/site";

export const metadata = { title: "Membership & Perks", description: "Apply free for ClayHeartHub membership. Approved applicants receive an onboarding link to pay and activate. Plans and prices coming soon." };

export default function Membership() {
  return (
    <>
      <PageHero eyebrow="Membership" title={<>One membership. <span className="text-clay">Many doors.</span></>} lede="Membership opens January 21, 2027. Applications are free; if you are approved, we send you an onboarding link to pay and activate." image="recordingStudio" />
      <section id="who" className="section-y scroll-mt-24">
        <div className="page-x">
          <SectionHeading eyebrow="Who it's for" title="Made for makers, movers and builders." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a, i) => <ImageCard key={a.key} image={a.image} title={a.title} blurb={a.blurb} delay={i * 90} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" ratio="aspect-[4/3] sm:aspect-[4/5] lg:aspect-[3/4]" />)}
          </div>
        </div>
      </section>
      <section className="bg-ivory-200">
        <div className="page-x section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading eyebrow="Perks" title="What membership gives you." lede="Launch services are listed first. Partner discounts are coming soon and will be listed only once confirmed." />
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {BENEFITS.map((b, i) => (<Reveal as="li" key={b.title} delay={i * 70} className="grid grid-cols-[3rem_1fr] gap-4 py-7"><span className="font-display text-sm font-bold text-clay-deep">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-card">{b.title}{b.soon && <span className="eyebrow ml-3 rounded-full bg-clay/15 px-2.5 py-1 align-middle text-[0.62rem] text-clay-deep">Coming soon</span>}</h3><p className="mt-2 text-ink-500">{b.body}</p></div></Reveal>))}
          </ul>
        </div>
      </section>
      <section className="on-ink bg-ink text-ivory">
        <div className="page-x section-y">
          <SectionHeading dark eyebrow="How it works" title="Three steps." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
            {STEPS.map((s, i) => (<Reveal as="li" key={s.n} delay={i * 100} className="bg-ink p-8 md:p-10"><span className="font-display text-6xl font-bold tracking-tighter text-clay">{s.n}</span><h3 className="t-card mt-8">{s.title}</h3><p className="mt-3 text-white/70">{s.body}</p></Reveal>))}
          </ol>
        </div>
      </section>
      <section className="section-y">
        <div className="page-x">
          <div className="rounded-2xl border border-clay-deep/30 bg-clay/10 p-6 md:p-8"><h2 className="t-card">Membership plans &amp; prices — coming soon</h2><p className="mt-2 max-w-prose text-ink-500">Plans and prices will be announced soon. Applications open on January 21, 2027. Applications are free to submit and nothing is charged when you apply. Approved applicants receive an onboarding link by email to pay and activate their membership.</p></div>
        </div>
      </section>
      <section id="apply" className="scroll-mt-24 bg-ivory-200">
        <div className="page-x section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading eyebrow="Apply" title="Apply for membership." lede="It's free to apply. Tell us about your discipline and goals — we review every application and reply by email." />
          <EnquiryForm kind="membership" heading={false} />
        </div>
      </section>
      <section className="section-y"><div className="page-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><SectionHeading eyebrow="FAQ" title="Questions about membership." /><Faq items={FAQS.membership} /></div></section>
      <CtaBand title={<>Ready to <span className="accent-serif text-clay">join?</span></>} primary={{ label: "Apply now — it's free", href: "#apply" }} secondary={{ label: "Ask a question", href: "/contact" }} />
    </>);
}
