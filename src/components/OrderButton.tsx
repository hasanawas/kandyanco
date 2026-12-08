import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function OrderButton({
  message,
  className = "",
  label = "Order on WhatsApp",
  tone = "ink",
}: {
  message?: string;
  className?: string;
  label?: string;
  tone?: "ink" | "light";
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener"
      className={`btn ${tone === "ink" ? "btn-ink" : "btn-light"} ${className}`}
    >
      <WhatsAppIcon className="size-[18px]" />
      <span>{label}</span>
    </a>
  );
}
