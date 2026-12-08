This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Website template sales (`/templates`)

Templates are sold with Stripe Payment Links and delivered from a GitHub release in the private `Fountline-Digital/website-templates` repo.

1. **Stripe → Payment Links**, create three:
   - **Single-page** ($39 product) and **Multi-page** ($69 product): add a **custom field**, type *Dropdown*, key `template`, label "Which template?". Option values must be the folder names (for example `single-02-restaurant-cafe`); see `lib/templates.ts`.
   - **All 10** ($149 product): no custom field.
   - On each link: *After payment* → *Don't show confirmation page* → redirect to `https://fountlinedigital.com/templates/thanks?session_id={CHECKOUT_SESSION_ID}`.
2. **Netlify → Environment variables:**

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_STRIPE_LINK_TEMPLATE_SINGLE` / `_MULTI` / `_ALL` | The three `https://buy.stripe.com/...` URLs (buy buttons stay hidden until set) |
| `STRIPE_PLINK_TEMPLATE_SINGLE` / `_MULTI` / `_ALL` | The matching `plink_...` ids |
| `STRIPE_SECRET_KEY` | A **restricted** key with *Checkout Sessions: Read* only |
| `GITHUB_TEMPLATES_TOKEN` | Fine-grained token, repo `website-templates`, *Contents: Read-only* |
| `TEMPLATES_RELEASE_TAG` | Release with the zips (default `v1.0.0`) |
| `NEXT_PUBLIC_TEMPLATE_DEMO_URL` | Live demo site (default `https://demos.fountlinedigital.com`) |

After checkout, `/templates/thanks` verifies the session with Stripe and `/api/templates/download` redirects to a short-lived GitHub download URL. Downloads are non-refundable (see `/terms`).
