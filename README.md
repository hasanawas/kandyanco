# Kandyan website

Website for Kandyan & Co (Pvt) Ltd: the Kandyan Milk Collection (Golden Almond, Royal Falooda, Velvet Pistachio) and Seedra by Kandyan. Made in Sri Lanka.

Built with Next.js, React, TypeScript and GSAP, exported as a static site and hosted on GitHub Pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Pages

- `/`: landing page (fanned photo hero, flavour cards, about band, wholesale carton).
- `/products/`: each flavour with its catalogue copy and an order button, Seedra, and wholesale.

## Where things live

- `src/lib/site.ts`: phone numbers, WhatsApp number, Instagram and Facebook links. Edit here and the whole site updates.
- `src/lib/products.ts`: the three flavours, their catalogue copy and colours, and the carton contents.
- `src/app/globals.css`: the whole design (Fresh Wave: cream, yellow, pink and green, Outfit font).
- `src/components/Motion.tsx`: page transitions and scroll animations.
- `public/images/fw/`: the photos used on the site.

## Ordering

There is no online payment. Every order button opens WhatsApp with a message ready to send to the number in `src/lib/site.ts`.
