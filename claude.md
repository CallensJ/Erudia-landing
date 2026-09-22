# Instructions for Claude Code — Erudia Landing

Welcome! Before taking any action, writing code, or modifying files, **you must read and comply with the project documentation located in the `/context/` directory**.

> 📚 **Documentation split** (mirrors the sibling `quizzly` repo, reorganized 2026-08-28): `/context/`
> holds **only** the operational docs for working in *this* repo. Brand strategy, v2 visual
> identity, the landing content audit, ready-to-use copy, and the app's trial-flow spec live in
> the sibling doc repo **`../../Erudia_docs/`** (relative to this repo's root) — start with
> `../../Erudia_docs/README.md` for the full index, and `../../Erudia_docs/landing/` specifically
> for anything content/copy-related to this repo.

---

## 📚 Essential Project Documentation

### `/context/` — operational docs for this repo

* **`context/project-overview.md`**
  - Product summary, tech stack, architecture, sitemap, and how this repo relates to `quizzly` (the app) and `Erudia_docs` (the shared doc repo).

* **`context/current-feature.md`**
  - **Start here for active tasks**. The v1.4 content rewrite checklist (this repo's current milestone) and its definition of done. Its **`## Historique`** section at the bottom is the running, dated log of what's actually been completed and validated — read it first to know where things stand before assuming anything is still todo, and see the guideline below for keeping it current.

* **`context/coding-standards.md`**
  - Vue 3 / TypeScript conventions, SCSS 7-1 architecture, i18n pattern, routing, and what verification actually exists in this repo (no test suite — be honest about that rather than assuming Jest/Cypress like `quizzly`).

---

## 🎯 Core Guidelines Summary

- **Language**: Communicate in French.
- **Scope**: Keep changes minimal, targeted, and well-verified. Never execute a broad refactoring unless explicitly instructed. Don't add a feature "useful later" without being asked, don't touch pricing/offers without explicit instruction, don't invent statistics, testimonials, or results.
- **Content over redesign**: the current milestone (see `current-feature.md`) is a **content and copy rewrite** driven by `../../Erudia_docs/landing/audit-contenu-v1.4.md` — not a visual/component redesign. `../../Erudia_docs/shared/identite-visuelle-v2.md` describes a **future** v2 direction; don't use it to justify visual changes on a content-scoped task without asking Johan first.
- **Trial/Pricing copy gate**: do not publish or finalize Pricing/FAQ copy describing the 7-day trial until `../../Erudia_docs/shared/trial-flow-v1.4.md` is actually implemented in `quizzly` — check `quizzly/context/v1.4/current-feature.md` for its status before writing trial-dependent copy as final.
- **Before modifying architecture**: ask Johan's explicit approval before introducing a database, CMS, or authentication into this static site, before changing the bilingual routing scheme (`/:locale(fr|en)/*`), or before adding new npm dependencies where the current stack (Vue 3, Vite, SCSS) already covers the need.
- **Preserve URLs**: don't remove or change existing routes/redirects without confirming they're safe to drop (SEO impact).
- **Verify before marking done**:
  - Functional behavior, responsive layout, basic accessibility, links/CTAs, SEO metadata (`useSeoHead`/`useJsonLd`), console errors, French content quality (and English once FR is validated — never translate a page that's still changing).
  - Run `npm run build` (`vue-tsc -b && vite build`) — this is the only automated check in this repo; there is no test suite (no `npm run test`, no ESLint/Prettier config) as of 2026-08-28, so don't claim tests passed when none exist.
- **Git discipline**: never commit, push, merge, or delete a branch without Johan's explicit authorization. Use readable branch names (`content/...`, `fix/...`, `feature/...`, `seo/...`). Conventional, targeted commits — no AI signature or promotional mention.
- **Log completed work in `current-feature.md`**: whenever a feature/section is finished and validated by Johan, (1) check off its line(s) in the `## Scope & Implementation Checklist` if one exists, and (2) add a dated entry under `## Historique` summarizing what was done, what was verified, and what's left on that section — so the next conversation can read this one file cold and know exactly where the project stands, instead of re-deriving it from chat history. Do this as part of finishing the work, not only when asked.
- **When a requirement is ambiguous**: check `project-overview.md`, then `current-feature.md`, then the relevant `Erudia_docs/landing/` file, then inspect existing code — pick the most conservative interpretation and flag the ambiguity rather than guessing silently.
- **Code review checklist** (this repo has real user input — contact form, newsletter signup via `api/contact.ts`/`api/newsletter.ts`): input validation, output escaping, rate limiting, no exposed secrets (`RESEND_API_KEY` etc.), no unnecessary client-heavy components, no expensive re-renders/animations, no broken links.
