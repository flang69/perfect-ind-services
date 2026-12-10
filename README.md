# Perfect Industrial Services

A responsive multi-page Next.js App Router website for Tours & Travels, Wooden Boxes and No-Chemical Farming.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure before launch

- Business phone, WhatsApp, email, GSTIN and registered name are centralized in `src/lib/business.ts`; optional environment overrides are listed in `.env.example`.
- Configure Supabase using the setup steps in [`supabase/README.md`](supabase/README.md). Apply the SQL migration and set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.
- Replace demo package names, pricing, product details and imagery with verified business information.
- Add real testimonials only with customer permission.
- Configure `NEXT_PUBLIC_SITE_URL` for production metadata.

## Notes

- Enquiry forms validate with React Hook Form + Zod and store leads in Supabase when configured. After a successful save, the customer can continue the enquiry in WhatsApp.
- The map uses OpenStreetMap tiles. Review tile usage policy before high-traffic production deployment.
- Images currently use remote Unsplash URLs as visual placeholders. For production, download licensed/owned assets into `public/images` and use `next/image`.
- The 3D wooden box is a procedural illustrative model, not a manufacturing specification.
- Lottie is listed as a dependency; add your own licensed JSON animation to the farming page if you want a specific animated asset.
- shadcn/ui is a component system rather than a runtime library. This starter includes a small local button style system; initialize shadcn with `npx shadcn@latest init` and add components as needed.
