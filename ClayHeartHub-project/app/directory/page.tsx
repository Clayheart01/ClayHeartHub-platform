import { PageHero, SectionHeading, ImageCard, CtaBand } from "@/components/site/section";
import { DirectoryBrowser } from "@/components/site/directory-browser";
import { CATEGORIES } from "@/lib/site";
import { VETTING_PROCESS } from "@/lib/content";
import { getPartners } from "@/lib/repo";
import { Reveal } from "@/components/ui/reveal";

export const metadata = { title: "Partner Directory", description: "The ClayHeartHub partner directory and member discounts are coming soon." };

export default async function Directory() {
  const partners = await getPartners();
  return (
    <>
      <PageHero eyebrow="Partner directory — coming soon" title={<>The <span className="text-clay">network</span> is being built.</>} lede="Partners and member discounts will be listed here once confirmed. The ClayHeartHub team manages every listing." image="warehouseSet" />
      <section className="section-y"><div className="page-x"><DirectoryBrowser partners={partners} /></div></section>
      {VETTING_PROCESS && (
      <section id="vetting" className="scroll-mt-24 bg-ivory-200">
        <div className="page-x section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading eyebrow="Partner vetting" title="How partners are chosen." />
          <Reveal>
              <div>{VETTING_PROCESS.intro && <p className="lede mb-8">{VETTING_PROCESS.intro}</p>}
                <ol className="divide-y divide-ink/15 border-y border-ink/15">{VETTING_PROCESS.steps.map((st, i) => (
                  <li key={st.title} className="grid grid-cols-[3rem_1fr] gap-4 py-6"><span className="font-display text-sm font-bold text-clay-deep">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-card">{st.title}</h3>{st.body && <p className="mt-2 text-ink-500">{st.body}</p>}</div></li>))}</ol></div>
          </Reveal>
        </div>
      </section>
      )}
      <section className="section-y">
        <div className="page-x">
          <SectionHeading eyebrow="Planned categories" title="What the directory will cover." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{CATEGORIES.map((c, i) => <ImageCard key={c.key} image={c.image} title={c.title} blurb={c.blurb} tag="Coming soon" delay={i * 80} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" ratio="aspect-[4/3] lg:aspect-[3/4]" />)}</div>
        </div>
      </section>
      <CtaBand title={<>Interested in partnering with <span className="accent-serif text-clay">us?</span></>} body="Send a partnership enquiry and our team will reply by email." primary={{ label: "Partnership enquiry", href: "/partner#facilities" }} secondary={{ label: "Become a member", href: "/membership#apply" }} />
    </>);
}
