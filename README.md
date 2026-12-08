# Nipun Bhagya — Personal Developer Portfolio

Modern, mobile-engineering-focused developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** (`@theme`), **shadcn/ui**, **Motion** (`motion/react`), **lucide-react**, and **next-themes**.

## Quick Customization

1. **Single Data File:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update your email (`personal.email` & `socials.email`), bio, projects, tech stack, or social URLs.
2. **CV File:** Replace [`public/cv/Nipun_Bhagya_CV.pdf`](public/cv/Nipun_Bhagya_CV.pdf) with your actual PDF resume.
3. **Project Screenshots / GIFs:** Drop `.webp` or `.gif` previews into [`public/projects/`](public/projects/) and set `screenshot: "/projects/<filename>.webp"` in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Verification

```bash
npm run lint
npm run build
npm start
```
