# Project: HoneyKidz Preschool Website Optimization

## Architecture
- **Framework**: React 19 + Vite + Tailwind CSS v4 + Framer Motion.
- **Routing/Structure**: Single-page application rendering modules in `src/App.jsx`.
- **Styling**: Component-level inline classes (Tailwind v4) and dynamic themes (light/dark modes via class `dark` on `html` root).
- **Inter-Component Data Flow**:
  - `App.jsx` manages global states: `darkMode` (boolean), `currentLang` ('en'/'es'), `preselectedProgram` (string), and scroll/navigation triggers (`handleOpenEnroll`, `handleOpenTour`, `handleSelectProgram`).
  - Navbar controls dark mode toggling, language toggling, and scroll-to-enroll logic.
  - enquiry form receives the `preselectedProgram` state from `Programs` to pre-populate inputs.

## Code Layout
- `src/App.jsx` - Main React entry point and global state manager.
- `src/index.css` - Global styling rules and Tailwind imports.
- `src/components/` - Module components for each section of the site.
- `public/` - Static public assets.
- `dist/` - Production build destination.

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|---|---|---|---|
| M1 | Exploration & Baseline Audit | Scan App.jsx and remaining components to inventory visual issues, compiler errors, theme issues, and layout flaws. | None | PLANNED |
| M2 | Test Infrastructure Setup | Set up an automated E2E testing framework/script that verifies functional requirements (R1, R2, R3, and no Blog section) and builds. | None | PLANNED |
| M3 | Aesthetics & Blog Removal | Refactor aesthetics with child-friendly themes/roundings, integrate SVGs, and completely remove the Blog section/references. | M1 | PLANNED |
| M4 | Bug Fixes & Responsiveness (R2, R3) | Fix layout overflows, overlapping text, navbar issues, and light/dark theme contrast. Clean production compilation. | M3 | PLANNED |
| M5 | Adversarial Verification (Tier 5) | White-box analysis and coverage hardening with boundary/stress cases and review confirmation. | M4, M2 | PLANNED |

## Interface Contracts
### Global App State ↔ Theme/Languages
- `darkMode` (boolean): `true` applies `.dark` class to `<html>` element, styling children with Tailwind `dark:` classes. High contrast must be maintained.
- `currentLang` (string: 'en' | 'es'): Controls display strings throughout all components.
- `preselectedProgram` (string): Set by program cards and passed into `EnquiryForm.jsx` to select the corresponding program input.
- Navigation triggers: scroll targets (e.g. `#enquiry`) must transition smoothly.
