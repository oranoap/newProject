# Review: Book Series Page ("About Us" Page)

**Date:** 2026-02-16
**Page Title:** Book Series | Insurance by Dentists

> **Note:** The `<title>` says "Book Series" but was referred to as the "about us" page.
> The page content is a book showcase — not an about-us page.
> If this is meant to be the about-us page, it is missing biographical/company information.

---

## Strengths

- Visual design is polished — navy/gold/blue palette is professional and appropriate for the audience.
- Responsive design is well-handled with three breakpoints (1024px, 768px, 480px).
- CSS custom properties used consistently for theming.
- Fluid typography via `clamp()`.
- `prefers-reduced-motion` media query present (good accessibility).
- `rel="noopener"` on external links (correct security practice).
- Decorative background image uses `alt=""` (correct for screen readers).
- Book cover images have descriptive `alt` text.
- Focus-visible styles defined.

---

## Issues

### Accessibility (High Priority)

1. **No `<main>` landmark** — Screen readers rely on landmarks. Page content should be wrapped in `<main>`.
2. **No `<header>` or `<nav>`** — No way to navigate back to the main site or other pages.
3. **No `<footer>`** — Missing copyright, legal links, site navigation.
4. **No skip-to-content link** — Standard accessibility requirement.
5. **Decorative SVGs not hidden** — Checkmark and arrow SVGs should have `aria-hidden="true"`.
6. **`<section>` elements lack accessible names** — Should have `aria-label` or `aria-labelledby`.

### Performance (Medium Priority)

7. **No `loading="lazy"` on second book image** — It's below the fold and should be lazy-loaded.
8. **Scroll listener has no throttle** — `revealOnScroll` fires on every scroll event. Use `IntersectionObserver` instead.
9. **External images from insurancebydentists.com** — Cross-origin requests if hosted elsewhere. Consider self-hosting.

### SEO (Medium Priority)

10. **No Open Graph / Twitter Card meta tags** — Page won't display well when shared on social media.
11. **No canonical URL** — Could cause duplicate content issues.
12. **No structured data** — Adding `Book` schema (JSON-LD) would improve search visibility.
13. **No favicon reference** — Missing `<link rel="icon">`.

### Content / UX (Medium Priority)

14. **No site navigation** — Users can't reach other pages except via the CTA links at the bottom.
15. **No footer** — Missing copyright notice, privacy policy, terms of service.
16. **"Learn More About Us" button** links to the homepage, not an actual about-us page.
17. **Amazon shortened URLs (`a.co`)** — Consider full URLs with affiliate tags for tracking and long-term stability.

### Robustness (Low Priority)

18. **Books invisible if JS fails** — `.book-showcase` starts at `opacity: 0` and relies on JS to add `.active`. If JS is disabled or fails, content is invisible. Add a `<noscript>` fallback or make visible by default.
19. **`IntersectionObserver` recommended** — Replace `getBoundingClientRect()` scroll calculations with `IntersectionObserver` for better performance.
20. **Z-index stacking is fragile** — `body::before` and `.background-lines` both at `z-index: 1`; content at `z-index: 10`. Works but leaves no room between layers.

---

## Recommended Priority Order

1. Add `<main>`, `<header>`/`<nav>`, and `<footer>` landmarks
2. Add `aria-hidden="true"` to decorative SVGs
3. Add `loading="lazy"` to the second book image
4. Add Open Graph meta tags and structured data (Book schema)
5. Replace scroll listener with `IntersectionObserver`
6. Add noscript/JS fallback so content is visible without JS
7. Add site navigation and footer
