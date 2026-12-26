# Bhupendra Singh: portfolio

Personal site covering selected work, experience, skills and resume. Live at [portfolio-web-app-azure.vercel.app](https://portfolio-web-app-azure.vercel.app).

Built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion and Radix Dialog.

## Run it

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # output in dist/
npm run preview
npm run lint
```

## Update the content

All text lives in `src/data/profile.ts`. The resume is the source of truth, so change it there first.

To replace the resume:

1. Overwrite `public/BHUPENDRA_SINGH_CV.pdf`, which the download buttons use.
2. Export each page as a 1400 px wide WebP to `public/resume-page-1.webp`, `resume-page-2.webp` and so on. The on-page viewer shows these.
3. If the page count changes, update `resumePages` in `src/data/profile.ts`.

The page title, description, structured data and site URL are in `index.html`. The URL also appears in `public/robots.txt` and `public/sitemap.xml`.

## Structure

```
src/
  data/profile.ts        all site content
  components/layout/     header and footer
  components/sections/   page sections
  components/work/       case studies and pipeline diagrams
  components/shared/     modal, cards and motion helpers
  hooks/                 active section, shareable overlays
```

Case studies and the resume viewer have shareable links: `/?project=transcript-intelligence`, `/?project=talent-intelligence`, `/?project=job-prep` and `/?view=resume`.

## Links

[LinkedIn](https://www.linkedin.com/in/bhupendra-singh-shekhawat-3791372a5/) · [GitHub](https://github.com/Bhupendra-DS)
