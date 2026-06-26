import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-success text-success-foreground grid place-items-center shadow-[0_10px_30px_-8px_rgba(46,204,113,0.55)] animate-pulse-ring hover:scale-110 transition-transform"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
