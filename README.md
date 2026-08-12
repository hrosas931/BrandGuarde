# Brand Guarde — WordPress Landing Page

A production-ready (~85%) conversion of the Brand Guarde landing page from
Canva-exported HTML into clean, WordPress-compatible code. All Canva SDKs,
`data-*` import IDs, `canva://` assets, the Tailwind CDN, and the Lucide CDN
have been removed. Everything is scoped beneath a single unique wrapper class,
`.brand-guarde-landing`, so nothing can leak into the rest of the site.

The deliverable is split into three files that map to three WordPress paste
locations:

| Section | File | Where it goes in WordPress |
|---------|------|----------------------------|
| **A. HTML** | [`html-block.html`](./html-block.html) | Custom HTML block / Elementor HTML widget |
| **B. CSS** | [`additional-css.css`](./additional-css.css) | Appearance › Customize › Additional CSS (or child-theme stylesheet) |
| **C. JavaScript** | [`footer-scripts.js`](./footer-scripts.js) | Footer code-injection plugin, or an HTML block below the page |

## What was fixed

- **Header** — Contact Us keeps its link to `https://brandguarde.com/contact-us/`.
  "Sign in" is now a real link to the placeholder `https://brandguarde.com/login/`.
  All links point to the brand's own domain / relative paths, so none use
  `target="_blank"` (they are internal, not external).
- **CTAs** — the hero and final CTAs smooth-scroll to `#audit`, which has
  `scroll-margin-top: 100px` so its heading clears a sticky WordPress header.
- **Logo marquee** — preserved, pauses on hover, honors `prefers-reduced-motion`,
  keeps the duplicated (aria-hidden) sequence for a seamless loop.
- **Assessment quiz** — the "SEE MY ASSESSMENT" button now validates input,
  shows a preliminary (non-definitive) result based on how many signals are
  selected, and reveals a "Request My Free Audit" CTA to `/contact-us/`. Fully
  client-side — no form submission, email, database, or CRM is implied.
- **FAQ** — now an accessible accordion (semantic buttons, `aria-expanded`,
  `aria-controls`, independent open/close) with concise answers drawn only from
  existing page copy.
- **Accessibility** — logical heading order, meaningful alt text, decorative
  elements marked `aria-hidden`, and highly visible `:focus-visible` styles.
- **Responsive** — grids collapse to one column at ≤860px; at ≤540px the
  supporting "Already have an audit?" text hides while the Sign in link and
  Contact Us button stay, CTAs go full-width, and padding tightens.

## Placeholders you must replace before launch

All `canva://` assets were replaced with clearly-marked Media Library
placeholders in the form
`https://YOURDOMAIN.com/wp-content/uploads/YYYY/MM/filename.png`, each with an
HTML comment above it. Replace:

- `brand-guarde-logo.png` — header logo
- `brand-guarde-logo-white.png` — final-CTA logo (light/reversed for the navy background)
- `smartypants-vitamins-logo.png`, `unilever-logo.png`, `naturade-logo.png`, `puma-logo.png` — marquee client logos

The Pexels coffee image is a **temporary** placeholder — upload an owned,
licensed, or client-approved image before launch (see the comment in the HTML).

---

## WordPress installation checklist

1. **Create a full-width, blank WordPress page** (use a "Blank" / "Full Width /
   Canvas" page template so the theme container does not constrain the layout).
2. **Disable the theme page title and the default page sidebar** for this page,
   if either is active.
3. **Add the HTML** from `html-block.html` into a **Custom HTML block** (Gutenberg)
   or an **HTML widget** (Elementor / page-builder code module).
4. **Add the CSS** from `additional-css.css` to **Appearance › Customize ›
   Additional CSS**, or to your child theme's stylesheet.
5. **Add the JavaScript** from `footer-scripts.js` through a **footer
   code-injection plugin** (e.g. WPCode / "Insert Headers and Footers"), or in an
   **HTML block placed directly below** the landing page.
6. **Upload and replace the images** through **Media Library**: the Brand Guarde
   logo (header + final CTA) and the client logo URLs in the marquee. Copy each
   file's URL from the Media Library and paste it over the `YOURDOMAIN.com`
   placeholder. Replace the temporary Pexels image with an approved one.
7. **Confirm the URLs** for Contact Us (`https://brandguarde.com/contact-us/`),
   Sign in (`https://brandguarde.com/login/`), and Request My Free Audit
   (`/contact-us/`) point where you intend.
8. **Test desktop, tablet, and mobile** layouts.
9. **Test interactions**: the marquee (scroll + pause on hover), the audit
   assessment (validation + result + CTA), the FAQ accordions, anchor scrolling
   from the CTAs, keyboard navigation, visible focus states, and all links.
10. **Confirm caching / optimization plugins** (e.g. autoptimize, defer-JS, or
    "delay JavaScript") do **not** defer, combine incorrectly, or strip the page
    JavaScript — the assessment and FAQ depend on it running.

> This page is ~85% production-ready. Remaining work is WordPress-specific:
> uploading real assets, confirming the internal URLs, and the page/template
> settings above.
