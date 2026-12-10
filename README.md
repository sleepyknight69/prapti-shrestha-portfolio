# Prapti Shrestha — official artist portfolio

A responsive Next.js, TypeScript and Tailwind CSS portfolio for Prapti Shrestha. It uses the supplied artist profile PDF as the source of truth. The portrait was extracted from that PDF, converted to WebP, and used with Next.js image optimization.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For production, run `npm run build` and `npm run start`, or deploy the repository to a Next.js host such as Vercel.

Set `NEXT_PUBLIC_SITE_URL` to the final live origin (for example, `https://praptishrestha.com.np`) before deployment so canonical URLs, the sitemap and structured data point to the correct site.

## Update content

All artist facts, navigation, achievements, project records and gallery records live in [`content/site.ts`](content/site.ts). Add only confirmed project titles, years, roles, images and video URLs. A project with a verified YouTube URL gains a Watch Video button and playback modal automatically. Gallery categories display real images only. Social icons appear only after verified profile URLs are added to `site.socials`.

The original PDF is in `public/Prapti_Shrestha_Artist_Portfolio.pdf` and is downloaded from the hero, about section and footer. The source portrait is served as optimized WebP from `public/images/prapti-portrait.webp`.

## Enquiries

The form validates required fields, then opens the visitor's default email app with a completed message addressed to Prapti. The visitor must send it from that app. To receive submissions without an email app, connect a transactional email or form service and replace the submit handler in `components/portfolio.tsx`.

## Media still needed

Approved film artwork or stills, individual project credits and video URLs, additional genuine gallery photographs, and verified social profiles can be added through the content file. The current film feature identifies its image as an artist portrait.
