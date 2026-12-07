# Kandyan website

Website for Kandyan & Co (Pvt) Ltd, Mawanella, Sri Lanka: the Kandyan Milk Collection (Golden Almond, Royal Falooda, Velvet Pistachio).

Built with Next.js, React, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

- `src/lib/site.ts`: phone numbers, WhatsApp number, social links, address. Edit here and the whole site updates.
- `src/lib/products.ts`: the three flavours, their copy and colours.
- `src/app/`: one folder per page (home, products, quality, wholesale, about, gallery, contact, order).
- `brand/`: original brand files (bottle renders, logos, posters, catalogue).
- `npm run images` rebuilds `public/images` from `brand/`, including the transparent bottle cut-outs.

## Ordering

There is no online payment. Customers add bottles or master cartons (63 bottles) to an order basket, fill in their details and the order opens in WhatsApp, ready to send to the WhatsApp number in `src/lib/site.ts`.
