# IMT Balance — mobile-first redesign concept

This folder is an isolated high-fidelity prototype. It does not replace the production React application.

## Open the prototype

Open `imt-balance-concept.html` directly in a browser, or serve the repository with any local static server.

## Direction

- Mobile-first layout designed around a 390 px viewport and scaled up to desktop.
- Premium obsidian, espresso and champagne-gold visual system.
- Full-screen fixed navigation overlay with body scroll lock.
- One-time reveal animations using `IntersectionObserver`.
- Respect for `prefers-reduced-motion`.
- Animated logo halo, luminous section waves, thick-glass cards and a single-open FAQ accordion.
- Booking prototype with inline validation and a success state.
- Cookie consent and an opt-in sound control. Audible autoplay is intentionally not forced because modern browsers block it without a user gesture.

## Production handoff

After the visual direction is approved, the prototype should be rebuilt as React TypeScript components with Styled Components. The HTML prototype is deliberately isolated from production code so the current site remains stable during review.

## Design tokens

- `--ink`: `#08090a`
- `--espresso`: `#1a110c`
- `--gold`: `#d9aa55`
- `--champagne`: `#ffe4a3`
- `--ivory`: `#f6efe5`
- Display type: Cormorant Garamond / Georgia fallback
- UI type: Manrope / system sans fallback
- Mobile corner radius: 24–32 px
- Minimum interactive target: 48 px

