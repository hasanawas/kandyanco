import type { Metadata } from "next";
import { site, whatsappLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Order Kandyan on WhatsApp, call us, or find us in Mawanella, Sri Lanka.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const rows = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.phones[0].display, href: whatsappLink() },
    ...site.phones.map((p) => ({ icon: PhoneIcon, label: "Call", value: p.display, href: `tel:${p.tel}` })),
    { icon: InstagramIcon, label: "Instagram", value: site.instagram.handle, href: site.instagram.url },
    ...(site.facebook ? [{ icon: FacebookIcon, label: "Facebook", value: "Kandyan & Co", href: site.facebook }] : []),
    { icon: PinIcon, label: "Visit", value: `${site.locality}, ${site.country}`, href: "" },
  ];

  return (
    <section className="bg-milk pt-[140px] pb-28 sm:pt-[170px]">
      <div className="wrap grid gap-16 md:grid-cols-[1fr_1.1fr] md:gap-24">
        <div>
          <p className="label rise text-cocoa/60">Contact</p>
          <h1 className="display rise mt-6 text-[clamp(52px,7vw,104px)] font-light" style={{ "--d": "100ms" } as React.CSSProperties}>
            Let&apos;s <em className="font-normal">talk.</em>
          </h1>
          <p className="rise mt-6 max-w-sm text-cocoa/65" style={{ "--d": "200ms" } as React.CSSProperties}>
            {site.legalName}
            <br />
            {site.locality}, {site.country}
          </p>
        </div>

        <ul className="rise divide-y divide-cocoa/12 border-y border-cocoa/12" style={{ "--d": "250ms" } as React.CSSProperties}>
          {rows.map((r) => {
            const Icon = r.icon;
            const inner = (
              <>
                <span className="label flex w-32 shrink-0 items-center gap-3 text-cocoa/55">
                  <Icon className="size-[18px]" />
                  {r.label}
                </span>
                <span className="display text-2xl sm:text-3xl">{r.value}</span>
              </>
            );
            return (
              <li key={r.label + r.value}>
                {r.href ? (
                  <a
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener"
                    className="flex items-center gap-4 py-6 transition-colors hover:text-cocoa-2"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 py-6">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
