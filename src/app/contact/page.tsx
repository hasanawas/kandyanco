import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections";
import { ContactForm } from "@/components/ContactForm";
import { site, whatsappLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.legalName}, Mawanella, Sri Lanka. Call ${site.phones[0].display} or message us on WhatsApp for orders and bulk enquiries.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title={
          <>
            Let&apos;s talk <em className="text-gilt">milk.</em>
          </>
        }
        lede="Orders, bulk supply, distribution or just a question about a flavour. We reply fastest on WhatsApp."
      />

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <a href={whatsappLink("Hello Kandyan,")} target="_blank" rel="noopener" className="flex items-center gap-5 rounded-[28px] bg-[#1f9d55] p-7 text-white transition hover:-translate-y-0.5">
              <WhatsAppIcon className="size-10 shrink-0" />
              <div>
                <p className="text-sm font-semibold opacity-80">WhatsApp</p>
                <p className="display text-2xl">Chat with us now</p>
              </div>
            </a>

            <div className="rounded-[28px] border border-cocoa/10 bg-white/70 p-7">
              <div className="flex items-start gap-4">
                <PhoneIcon className="mt-1 size-6 shrink-0 text-gilt" />
                <div>
                  <p className="text-sm font-semibold text-cocoa/60">Call for bulk orders</p>
                  {site.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="display block text-2xl hover:text-gilt sm:text-3xl">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="mt-7 flex items-start gap-4 border-t border-cocoa/10 pt-7">
                <PinIcon className="mt-1 size-6 shrink-0 text-gilt" />
                <div>
                  <p className="text-sm font-semibold text-cocoa/60">Address</p>
                  <p className="display text-2xl">
                    {site.address.line}
                    <br />
                    {site.address.locality}, {site.address.country}
                  </p>
                </div>
              </div>
              <div className="mt-7 flex flex-wrap gap-3 border-t border-cocoa/10 pt-7">
                <a href={site.social.instagram.url} target="_blank" rel="noopener" className="btn btn-ghost">
                  <InstagramIcon className="size-5" /> {site.social.instagram.handle}
                </a>
                {site.social.facebook.url && (
                  <a href={site.social.facebook.url} target="_blank" rel="noopener" className="btn btn-ghost">
                    <FacebookIcon className="size-5" /> {site.social.facebook.handle}
                  </a>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px]">
              <Image
                src="/images/photos/poster.jpg"
                alt="Kandyan contact poster with bottles and phone numbers"
                width={1280}
                height={1190}
                sizes="(max-width: 1024px) 100vw, 520px"
                className="w-full"
              />
            </div>
          </div>

          <div className="rounded-[32px] bg-milk-2 p-7 sm:p-10">
            <p className="eyebrow text-gilt">Send a message</p>
            <h2 className="display mt-3 text-4xl">How can we help?</h2>
            <p className="mt-3 text-cocoa/70">Fill this in and it opens WhatsApp with your message ready to send.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section aria-label="Map" className="pb-24">
        <div className="wrap">
          <div className="overflow-hidden rounded-[32px] border border-cocoa/10">
            <iframe
              title="Mawanella, Sri Lanka on Google Maps"
              src="https://www.google.com/maps?q=Mawanella,+Sri+Lanka&output=embed"
              className="h-[380px] w-full grayscale-[40%] sepia-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
