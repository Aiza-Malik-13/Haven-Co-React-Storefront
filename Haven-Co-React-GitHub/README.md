# Haven & Co. | React Storefront

A responsive e-commerce frontend for 13 products across **Accessories**, **Home** and **Tech**. Shoppers can compare prices in Pakistani rupees, save favourites and try a cash-on-delivery checkout with a printable receipt.

<p align="center">
  <img src="public/images/tote.jpg" width="31%" alt="Canvas Everyday Tote">
  <img src="public/images/headphones.jpg" width="31%" alt="Pearl Wireless Headphones">
  <img src="public/images/lamp.jpg" width="31%" alt="Ivory Table Lamp">
</p>

**[Aiza Qaisar](https://github.com/Aiza-Malik-13)** · React 19 · Vite · JavaScript · CSS · Lucide React

## Features

- **Product discovery** — Search by name or category, filter the catalogue and sort by price.
- **Product details** — Read descriptions, explore related products and revisit recently viewed items.
- **Wishlist and shopping bag** — Save products, change quantities and keep selections after refreshing the page.
- **Pricing** — See delivery fees, discounts and the final total update as the bag changes.
- **Demo checkout** — Validate sample delivery details, place a simulated order and print or save a receipt as a PDF.
- **Order history** — Reopen the last 20 demo orders from the footer.

## Run locally

Use Node.js 22.12+ and npm. Clone or download the repository, open the folder containing `package.json` and run the following commands.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite in your terminal.

## Try the checkout

1. Add the **Canvas Everyday Tote** to your bag and increase the quantity to three.
2. Apply **HAVEN10** for a 10% discount.
3. Check the total against the example below.
4. Choose **Checkout** and enter fictional details. The mobile field expects 11 digits starting with `03`.
5. Select **Place demo order**. Use **Print or save PDF** to keep a receipt, or reopen it from **Order history**.

| Calculation | Amount |
| --- | ---: |
| 3 totes × Rs. 2,450 | Rs. 7,350 |
| HAVEN10 discount | − Rs. 735 |
| Delivery | Rs. 0 |
| **Total** | **Rs. 6,615** |

Delivery costs Rs. 250 on orders below Rs. 5,000. The store checks the free delivery threshold **before** applying the discount.

## Project structure

| Path | Purpose |
| --- | --- |
| [src/main.jsx](src/main.jsx) | React components, shopping state, local storage hook and checkout flow |
| [src/catalog.js](src/catalog.js) | Product data, PKR formatting, discount and delivery calculations |
| [src/styles.css](src/styles.css) | Responsive layouts, typography and receipt print styles |
| [public/images](public/images/) | Product and collection images, including AI-generated visuals |
| [public/fonts](public/fonts/) | Locally hosted DM Sans and Lora fonts with their license files |
| [package.json](package.json) | Dependencies and npm scripts |

## Production build

```bash
npm run build
npm run preview
```

The build writes static files to `dist/`. For Vercel, select the **Vite** preset, set the root to the folder containing `package.json`, use `npm run build` and serve `dist`.

## Demo scope and privacy

This frontend simulates checkout. It does not process payments, send orders to a server or arrange delivery. The app discards checkout contact details after submission. The shopping bag, wishlist, recently viewed items and order summaries are stored in the current browser using `localStorage`. Clearing site data removes them.
