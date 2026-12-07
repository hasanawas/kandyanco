import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Hello Kandyan, I'd like to place an order.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Kandyan on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#1f9d55] p-3.5 text-white shadow-[0_12px_30px_-10px_rgb(31_157_85/0.7)] transition hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden pr-2 text-sm font-bold sm:inline">Order on WhatsApp</span>
    </a>
  );
}
