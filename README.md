# Ambrelle — perfume shopping app concept

A mobile shopping app concept for **Ambrelle**, a fictional luxury perfume store in Ibadan, Nigeria. It's built as an installable web app and shown inside a phone frame on desktop.

> Demo project for my portfolio. Ambrelle is not a real store: there are no real payments, orders or accounts.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/splash.png" width="200" alt="Splash screen"><br><sub>Splash</sub></td>
    <td align="center"><img src="docs/screenshots/login.png" width="200" alt="Login screen"><br><sub>Login</sub></td>
    <td align="center"><img src="docs/screenshots/signature.png" width="200" alt="Signature scent request"><br><sub>Signature scent</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/checkout.png" width="200" alt="Checkout screen"><br><sub>Checkout</sub></td>
    <td align="center"><img src="docs/screenshots/order-placed.png" width="200" alt="Order placed screen"><br><sub>Order placed</sub></td>
    <td align="center"><img src="docs/screenshots/profile.png" width="200" alt="Profile screen"><br><sub>Profile</sub></td>
  </tr>
</table>

## The flow

Splash → Welcome → Login → Home → Product → Bag → Checkout → Order placed → Profile

## Features

- **Shop by category:** designer, Arabian, oils, sprays and home fragrances, with prices in naira.
- **Product pages** with sizes, badges (Best seller, Limited), layering tips and room for staff reviews.
- **Layering combos:** perfume pairs you can add to the bag in one tap.
- **Signature scent requests:** a short form that opens a pre-filled WhatsApp message to the store.
- **Checkout:** pickup or delivery (Ibadan, Lagos/Abuja, other states), with fees shown upfront and free delivery above a set amount. Payment can be by card, transfer or on arrival.
- **Order confirmation and profile:** the last order is kept for the session, and the profile shows store hours and contact.
- **App-style motion:** screen transitions, morphing buttons and staggered reveals built with Motion.
- **Desktop showcase:** on large screens the app sits in a phone frame next to a short project overview.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animation
- Fonts: Cormorant Garamond (headings) and Jost (body)

## Project structure

```
app/            # one folder per screen (welcome, login, home, product/[slug], cart, checkout, ...)
components/     # AppShell (phone frame), BottomNav, ProductCard, ProductView, ComboCard, Wordmark, ...
lib/
  products.js   # product catalogue
  content.js    # staff reviews, layering combos, store WhatsApp number
  checkout.js   # delivery and payment options
  format.js     # naira formatting
public/         # brand and product images
```

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For the real feel, open the same address on your phone (same Wi-Fi network, using your computer's local IP).

To make the WhatsApp buttons work, set `STORE_WHATSAPP` in `lib/content.js` to your own number in international format (e.g. `234...`).

## Notes

Product and brand names belong to their respective owners and are used only to illustrate the catalogue in this non-commercial demo.

---

Concept, design and build by **Bacay** · [GitHub](https://github.com/Bacay01)
