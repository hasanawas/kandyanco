import { site } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be inlined; content is our own static data.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    alternateName: "Kandyan",
    url: site.url,
    logo: `${site.url}/images/brand/kandyan-logo.png`,
    address: { "@type": "PostalAddress", addressLocality: site.locality, addressCountry: site.countryCode },
    contactPoint: site.phones.map((p) => ({ "@type": "ContactPoint", telephone: p.tel, contactType: "sales", areaServed: "LK" })),
    brand: [{ "@type": "Brand", name: "Kandyan Milk Collection" }, { "@type": "Brand", name: "Seedra by Kandyan" }],
    sameAs: [site.instagram.url, site.facebook].filter(Boolean),
  };
}
