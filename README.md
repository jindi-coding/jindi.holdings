# Jindi Holdings corporate website

Premium corporate website built with Next.js, React and TypeScript. Content is intentionally limited to approved information from the project brief.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3003`.

## Configuration

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SITE_URL`: canonical production URL.
- `CONTACT_DELIVERY_EMAIL`: reserved for the production email provider integration.
- `NEXT_PUBLIC_LINKEDIN_URL`: optional approved company profile.

The contact endpoint validates input, includes a honeypot and applies an in-memory rate limit. Before production launch, connect the accepted payload in `app/api/contact/route.ts` to an approved transactional email or CRM provider and use a distributed rate-limit store for multi-instance hosting.

## Verification and deployment

```bash
npm run typecheck
npm run build
```

Deploy to any Node-compatible platform, or build the included Docker image:

```bash
docker build -t jindi-holdings .
docker run -p 3003:3003 --env-file .env jindi-holdings
```

## Content operations

Portfolio content is route-based and can be extended by adding a route beneath `app/businesses`. News is deliberately empty until verified articles are supplied. For ongoing editorial management, connect an approved headless CMS and keep draft/archived content server-side; no administration interface is exposed by this public application.
