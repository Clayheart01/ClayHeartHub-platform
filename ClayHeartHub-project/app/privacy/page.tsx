import { PageHero } from "@/components/site/section";
import { COMPANY } from "@/lib/company";
export const metadata = { title: "Privacy notice", description: "How ClayHeartHub handles information you send us." };
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy notice" lede="A short summary of how information you send us is handled." image="designTeam" />
      <section className="section-y"><div className="page-x max-w-3xl space-y-6 text-ink-500">
        <p>This website is operated by {COMPANY.legalName}. It does not use advertising trackers.</p>
        <p>If you email us, we use your message and address only to reply to you. When online forms open at launch, the details you enter will be used to respond to your enquiry or review your application, and for updates only if you opt in.</p>
        <p>To ask what we hold about you, or to have it corrected or deleted, email <a className="font-semibold text-clay-deep underline underline-offset-4" href={`mailto:${COMPANY.emails.general}`}>{COMPANY.emails.general}</a>. A full privacy policy will be published at launch.</p>
      </div></section>
    </>);
}
