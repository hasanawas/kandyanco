import type { Product } from "@/lib/products";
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
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressCountry: site.address.countryCode,
    },
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "sales",
      areaServed: "LK",
    })),
    sameAs: [site.social.instagram.url, site.social.facebook.url].filter(Boolean),
  };
}

export function productLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Kandyan ${p.name}`,
    alternateName: p.local,
    description: p.description,
    image: `${site.url}${p.photo}`,
    brand: { "@type": "Brand", name: "Kandyan" },
    manufacturer: { "@type": "Organization", name: site.legalName },
    size: site.bottleSize,
    url: `${site.url}/products/${p.slug}`,
  };
}
