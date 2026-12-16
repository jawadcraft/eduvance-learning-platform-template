# EDUVANCE · Free Open-Source LMS & Dashboard Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/eduvance-learning-platform-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/eduvance-learning-platform-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/eduvance.html](https://docs.jawadiftikhar.com/docs/eduvance.html) - setup, customisation, deployment and connecting real data.

A complete, premium learning management system and dashboard website built with **Next.js, TypeScript, React 19, and hand-written CSS**. Download it, run it, restyle it, or deploy it free on GitHub Pages.

It is meant to be useful if you are looking for a **free LMS**, a **free dashboard template**, an **admin dashboard to download**, a **student portal**, an **education website template**, or a production-shaped **Next.js starter** with real pages instead of screenshots.

- **Live demo:** https://eduvance.jawadiftikhar.com/
- **Download / source:** https://github.com/jawadcraft/eduvance-learning-platform-template
- **License:** MIT - free for personal and commercial use
- **Author:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

> Need this customized, integrated with a backend, or turned into your own product? See [Hire the developer](#hire-the-developer).

---

## What is inside

EDUVANCE is not a landing page with a fake dashboard image. It is a working frontend with **65 routes** across four experiences:

| Experience | Entry point | What it covers |
| --- | --- | --- |
| Public website | `/` | Landing, course catalogue, course details, categories, instructors, pricing, journal, help center, FAQ, contact, search |
| Student portal | `/student/dashboard` | Dashboard, courses, course player, assignments, timed quizzes, grades, calendar, certificates, notes, bookmarks, wishlist, history, discover, profile, settings |
| Instructor studio | `/instructor/dashboard` | Dashboard, course management, 7-step course wizard, curriculum editor with drag-and-drop, students, assignments and grading, quiz builder, analytics, earnings, reviews, announcements, inbox, live classes, profile, settings |
| Admin console | `/admin/dashboard` | Platform KPIs, users and roles, course approvals, categories, enrollments, payments and refunds, reports, review moderation, announcements, content, support tickets, roles and permissions, settings |

The public site also includes a dedicated search page at `/search`.

## Highlights

- **Three role-aware workspaces** sharing one design system: student (pine), instructor (terracotta), admin (ochre).
- **Full light and dark themes**, designed separately and persisted with `localStorage`, with no flash on load.
- **Command palette** (`⌘K` / `Ctrl+K`) with role-aware results, recent searches, and keyboard navigation.
- **Course player** with a simulated video stage, playback speed, quality UI, fullscreen, curriculum sidebar, notes, bookmarks, discussion, and downloadable resources.
- **Timed quiz runner** with a countdown, question navigation, submit confirmation, scoring, and per-question explanations.
- **Curriculum editor** with drag-and-drop ordering and keyboard-accessible alternatives.
- **Charts** with Recharts, themed for both color modes.
- **Data tables** with search, filters, sorting, pagination, detail drawers, and CSV export.
- **Working forms** with React Hook Form + Zod validation.
- **Accessible by default**: semantic landmarks, skip link, focus-visible styles, keyboard paths for dialogs, WCAG-AA contrast targets, and reduced-motion support.
- **No Tailwind.** Plain CSS with tokens, shared component stylesheets, and role-specific styles.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Vanilla CSS with custom properties (no CSS framework)
- Framer Motion
- Recharts
- Lucide icons
- Zustand with `persist`
- React Hook Form + Zod
- Self-hosted fonts via Fontsource (Plus Jakarta Sans, Inter)

## Quick start

```bash
git clone https://github.com/jawadcraft/eduvance-learning-platform-template.git
cd eduvance-learning-platform-template
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript, no emit
```

## Deploy free on GitHub Pages

The repository ships with a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Fork or push the project to a public GitHub repository.
2. In **Settings → Pages**, choose **GitHub Actions** as the source (the workflow can also enable it).
3. Push to `main`. The workflow builds a static export and deploys it.

The site is compiled with `output: "export"` only when `NEXT_STATIC_EXPORT=1` is set, so normal local development and server builds stay untouched. This deployment is served on the custom domain `eduvance.jawadiftikhar.com` (its `CNAME` record points at `jawadcraft.github.io`), so no base path is used. If you deploy without a custom domain, set `NEXT_BASE_PATH` to `/<repo-name>` for a project page.

## Project structure

```
src/
  app/                 routes: (public), (auth), student, instructor, admin
  components/          ui primitives, layout shell, courses, charts, dashboard, marketing
  features/            domain components: courses, assessments, instructor, student, account,
                       admin, search, auth, pricing, help, contact
  data/                centralized typed mock content
  store/               Zustand stores (learning state, toasts)
  hooks/               course progress, dismiss/hotkey helpers
  lib/                 utilities, role-aware navigation, site constants
  styles/              design tokens, themes, global, components, layout, role styles
  types/               domain models
public/
  images/              openly licensed photography + ATTRIBUTION.md
```

## Customize it

- **Colors and themes:** `src/styles/variables.css`
- **Typography:** the `--font-*` tokens in the same file
- **Content:** `src/data/*` (courses, instructors, students, quizzes, events, reviews, blog posts)
- **Navigation:** `src/lib/navigation.ts`
- **Brand and links:** `src/lib/site.ts`

## Hire the developer

This template is free. If you want a **fully customized website, dashboard, LMS, SaaS product, e-commerce store, or any web app with premium design and full integrations**, I am available for hire.

- **Website / contact:** https://www.jawadiftikhar.com#contact
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 698 7496](https://wa.me/923076987496)
- **All projects:** https://www.jawadiftikhar.com/projects

Typical work includes custom dashboards, admin panels, LMS and education platforms, marketing sites, design systems, API integrations, authentication, payments, and deployment.

## Author

**Jawad Iftikhar**
- Website: https://www.jawadiftikhar.com
- Projects: https://www.jawadiftikhar.com/projects
- Email: hello@jawadiftikhar.com

## Asset licenses

Course covers, journal covers, and editorial imagery are original assets created for EDUVANCE by Jawad Iftikhar. Fonts (Inter, Plus Jakarta Sans) are SIL OFL 1.1, icons are Lucide (ISC), and full details are in [`ASSET-LICENSES.md`](ASSET-LICENSES.md).

## License

MIT © 2026 Jawad Iftikhar. See [LICENSE](LICENSE). Use it, fork it, ship it, sell what you build with it.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Eduvance and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
