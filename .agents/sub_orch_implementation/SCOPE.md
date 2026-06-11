# Scope: Implementation Track

## Architecture
- Framework: React 19 + Vite + Tailwind CSS v4 + Framer Motion.
- Core components: src/App.jsx, src/index.css, and multiple files under src/components/.

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|---|---|---|---|
| 1 | Baseline Audit & Code Exploration | Explore components, identify visual bugs, styling conventions, and compiler errors. | None | DONE |
| 2 | Aesthetics Implementation (R1) | Honey Yellow, Sky Blue, Soft Pink, Mint Green palette, rounded-3xl styling, 3+ cartoon SVGs. | M1 | IN_PROGRESS |
| 3 | Bug Fixes (R2) & Blog Removal | Layout overflows, overlapping text, navbar/mobile drawers, sliders, forms, accordion. Complete removal of Blog component, import, and references. | M2 | PLANNED |
| 4 | Light/Dark & Grids (R3) | Light/Dark mode contrast, responsive grids. | M3 | PLANNED |
| 5 | E2E Test Suite Pass (Phase 1) | Wait for TEST_READY.md, run tests, fix errors until 100% pass. | M4 | PLANNED |
| 6 | Adversarial Hardening (Phase 2 / Tier 5) | White-box adversarial testing, coverage checks, gap analysis. | M5 | PLANNED |
| 7 | Clean Production Compilation | Clean compilation using `npm run build` with zero errors. | M6 | PLANNED |

## Interface Contracts
- App.jsx manages state (darkMode, currentLang, preselectedProgram, etc.)
- Theme toggles must not disrupt layout or cause contrast issues.
- Scroll-to-enroll/tour behavior must remain smooth.
