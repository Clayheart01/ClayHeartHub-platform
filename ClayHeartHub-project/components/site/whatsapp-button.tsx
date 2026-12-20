import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

/** Floating WhatsApp contact. Renders only when NEXT_PUBLIC_WHATSAPP_URL is set (client has not yet supplied a number). */
export function WhatsAppButton() {
  const href = SITE.contact.whatsapp;
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with ClayHeartHub on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-clay text-ink shadow-xl transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory md:bottom-8 md:right-8">
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>);
}
