import { whatsappLink } from "@/lib/site";
import { IconWhatsApp } from "./Icons";

// Floating WhatsApp button, bottom right on every page.
export function WaFab() {
  return (
    <a className="wafab" href={whatsappLink()} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <IconWhatsApp size={30} />
      <span>Chat with us</span>
    </a>
  );
}
