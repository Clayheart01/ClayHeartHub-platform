import type { ImageKey } from "./images";
import { COMPANY, SERVICE_AREA_TEXT } from "./company";

export const SITE = {
  name: "ClayHeartHub",
  tagline: "Your All-Access Pass to Create, Innovate, and Compete.",
  description: `ClayHeartHub is a membership community for performing artists, STEM innovators, athletes and creative professionals across ${SERVICE_AREA_TEXT}. Workshops and masterclasses, artistic production and creative direction, and community events.`,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  legalName: COMPANY.legalName,
  // Public email is the confirmed general address; WhatsApp is shown only once the client supplies a number.
  contact: { email: COMPANY.emails.general, whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || undefined, socials: [] as { label: string; href: string }[] },
};

export const NAV = [
  { label: "Membership", href: "/membership" }, { label: "Network", href: "/directory" }, { label: "Services", href: "/services" },
  { label: "Events", href: "/events" }, { label: "About", href: "/about" }, { label: "Partner with us", href: "/partner" },
] as const;

export const AUDIENCES: { key: string; title: string; blurb: string; image: ImageKey; href: string }[] = [
  { key: "arts", title: "Performing artists", blurb: "Dancers, musicians, actors and spoken-word artists building skills and community through workshops and events.", image: "danceTroupe", href: "/membership#who" },
  { key: "stem", title: "STEM innovators", blurb: "Engineers, developers, researchers and makers who want to learn, collaborate and be seen.", image: "makerTable", href: "/membership#who" },
  { key: "sport", title: "Athletes", blurb: "Competitors and trainers looking for a community and opportunities to grow beyond their sport.", image: "battleRopes", href: "/membership#who" },
  { key: "creative", title: "Creative professionals", blurb: "Artists, photographers, designers and creators developing their craft and their brand.", image: "muralPainter", href: "/membership#who" },
];
export const STEPS = [
  { n: "01", title: "Apply — it's free", body: "Submit a membership application at no cost. Tell us about your discipline and goals." },
  { n: "02", title: "We review", body: "The ClayHeartHub team reviews every application and replies by email." },
  { n: "03", title: "Pay & activate", body: "Approved applicants receive an onboarding link to pay and activate their membership. Plans and prices are coming soon." },
];
export const BENEFITS: { title: string; body: string; soon?: boolean }[] = [
  { title: "Workshops & masterclasses", body: "Build skills through hands-on workshops and masterclasses." },
  { title: "Artistic production & creative direction", body: "Creative direction and artistic production from the ClayHeartHub team." },
  { title: "Community events", body: "Meet and collaborate with other artists, innovators and athletes." },
  { title: "Partner directory & discounts", body: "A directory of partner organisations with member discounts is being built.", soon: true },
  { title: "A community across continents", body: `Join a network serving ${SERVICE_AREA_TEXT}.` },
];
/** The three services available at launch (client-confirmed). Longer copy lives in lib/content.ts → SERVICE_DETAILS. */
export const SERVICES: { id: string; title: string; image: ImageKey; summary: string; who: string; why: string; cta: { label: string; href: string } }[] = [
  { id: "workshops", title: "Workshops & masterclasses", image: "paintingWorkshop", summary: "Hands-on workshops and masterclasses across performing arts, STEM, athletics and creative work.", who: "Members and aspiring members at any stage who want to build or sharpen skills.", why: "Skills grow faster when you learn alongside peers and practitioners.", cta: { label: "Register your interest", href: "/events#interest" } },
  { id: "production", title: "Artistic production & creative direction", image: "studioPortrait", summary: "Creative direction and artistic production, led by the ClayHeartHub team.", who: "Artists, creators and organisations with a project to develop.", why: "A clear creative vision and careful production turn ideas into finished work.", cta: { label: "Discuss a project", href: "/contact" } },
  { id: "community", title: "Community events", image: "socialDance", summary: "Events that bring members and the wider community together.", who: "Members, partners and anyone curious about the network.", why: "Connection and visibility turn practice into opportunity.", cta: { label: "See events", href: "/events" } },
];
export const COMING_SOON = [
  { title: "Membership plans & prices", body: "Plans and prices will be announced soon. Applications are free to submit in the meantime." },
  { title: "Partner directory & member discounts", body: "The ClayHeartHub team is building the directory. Partners and discounts are listed only once confirmed." },
];
export const CATEGORIES: { key: string; title: string; image: ImageKey; blurb: string }[] = [
  { key: "performing-arts", title: "Performing Arts", image: "recordingStudio", blurb: "Rehearsal, recording and performance partners." },
  { key: "stem", title: "STEM & Innovation", image: "makerTable", blurb: "Labs, makerspaces and technical partners." },
  { key: "athletics", title: "Athletics & Wellness", image: "gymTraining", blurb: "Training, conditioning and recovery partners." },
  { key: "creative", title: "Creative Services", image: "filmStudio", blurb: "Production, photography and design partners." },
];
export const FAQS = {
  membership: [
    { q: "When does ClayHeartHub launch?", a: "ClayHeartHub launches on January 21, 2027. Membership applications open at launch." },
    { q: "What is ClayHeartHub?", a: `ClayHeartHub is a membership community for performing artists, STEM innovators, athletes and creative professionals across ${SERVICE_AREA_TEXT}. It is operated by ${COMPANY.legalName}.` },
    { q: "Is it free to apply?", a: "Yes. Applications are free to submit. If your application is approved, we email you an onboarding link to pay and activate your membership." },
    { q: "How much does membership cost?", a: "Membership plans and prices are coming soon. Nothing is charged when you apply." },
    { q: "What can members do at launch?", a: "Take part in workshops and masterclasses, work with the team on artistic production and creative direction, and join community events." },
    { q: "When will the partner directory and discounts be available?", a: "They are coming soon. Partners and discounts will be listed only once confirmed." },
    { q: "Where do you operate?", a: `We serve members in ${SERVICE_AREA_TEXT}.` },
  ],
  partners: [
    { q: "How do organisations partner with ClayHeartHub?", a: "Send a partnership enquiry. The ClayHeartHub team reviews it and replies by email. Partner listings are managed by our team — there is no partner login." },
    { q: "Can an organisation sponsor or support members?", a: "Yes, you can send a sponsorship enquiry and tell us what you have in mind. We will reply to discuss options." },
  ],
  general: [
    { q: "How do I get in touch?", a: `Use the contact form on this page or email ${COMPANY.emails.general}.` },
    { q: "What happens to my information?", a: "We only collect what is needed to respond to your enquiry or application. See our privacy notice for details." },
  ],
};
