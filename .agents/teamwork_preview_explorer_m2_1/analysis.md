# HoneyKidz Codebase Investigation & Test Suite Design

## 1. Codebase Structural Scan & Inventory

This section details how the various interactive and visual components are currently structured and implemented in the HoneyKidz codebase.

### Styling & Themes
- **Tailwind CSS v4 Configuration**: Styling is built on Tailwind CSS v4. Unlike older versions, custom design tokens are configured directly in `src/index.css` using the `@theme` directive rather than `tailwind.config.js`. 
  - Custom colors include:
    - **Honey Yellow**: `--color-honey: #FFC107`, `--color-honey-dark: #E0A800`, and `--color-honey-light: #FFF8E1`.
    - **Sky Blue**: `--color-sky: #4FC3F7`, `--color-sky-dark: #0288D1`, and `--color-sky-light: #E1F5FE`.
    - **Soft Pink**: `--color-pinky: #FF80AB`, `--color-pinky-dark: #C51162`, and `--color-pinky-light: #FCE4EC`.
    - **Mint Green**: `--color-mint: #81C784`, `--color-mint-dark: #388E3C`, and `--color-mint-light: #E8F5E9`.
  - Custom fonts: `--font-display: 'Fredoka'` and `--font-sans: 'Nunito'`.
  - Custom keyframe animations: `float` and `float-delayed` are defined under `--animate-float` and `--animate-float-delayed`.
- **Dark Mode**: Theme toggling is managed via `darkMode` state in `src/App.jsx`. A `useEffect` adds or removes the `.dark` class to `document.documentElement`. Components use prefix classes (e.g. `dark:bg-slate-950`, `dark:text-white`, `dark:border-slate-800/20`) to swap styling. The base background changes from `#FAFAFA` (light) to `#0F172A` (dark) for the body.

### SVG Integrations
The codebase features multiple inline vector SVGs, mainly concentrated in `src/components/Hero.jsx`:
- **Dynamic Floating Sun** (lines 82-84): Rotates continuously using Framer Motion animation (`animate={{ rotate: 360 }}`).
- **Dynamic Floating Clouds** (lines 93-95 & 103-105): Moves along the x-axis using keyframes (`animate={{ x: [-20, 20, -20] }}`).
- **Dynamic Floating Balloons** (lines 115-117 & 125-127): Uses vertical float animations with staggered delays.
- **Underline Highlight Stroke** (lines 172-174): A vector stroke (`<path d="M0,5 Q25,10 50,5 T100,5" ... />`) placed underneath the highlighted headline text.
- **Wave Separator** (lines 352-354): Bottom wave separator shape (`<path ... />`) with `preserveAspectRatio="none"` matching light/dark backgrounds.

### Card/Button/Section Rounding
The site incorporates highly rounded, kid-friendly shapes:
- **rounded-3xl**: Used for stats containers in `Hero.jsx`, gallery image cards in `Gallery.jsx`, and admission steps in `AdmissionProcess.jsx`.
- **rounded-[2.5rem]**: Large containers such as the Testimonials card (`Testimonials.jsx` line 114) and Enquiry Form container (`EnquiryForm.jsx` line 192).
- **rounded-full**: Applied to buttons (CTAs, language, and theme switchers), floating widgets (WhatsApp and Back-to-Top in `ExtraFeatures.jsx`), and logo backgrounds.
- **rounded-2xl**: Standard input and select boxes in `EnquiryForm.jsx`.

### Sticky Navbar
Implemented in `src/components/Navbar.jsx`:
- A scroll event listener in `useEffect` checks if `window.scrollY > 20` and updates `isScrolled` (boolean).
- The parent `<header>` has class `sticky top-0 z-40 transition-all duration-300`.
- When scrolled, class changes from `bg-transparent py-4` to `glass shadow-md py-2 border-b border-white/20 dark:border-slate-800/20`. `.glass` class is configured in `index.css` with a backdrop blur and semi-transparent white/slate backdrop.

### Mobile Drawer
Also located in `src/components/Navbar.jsx`:
- Toggled by the `isOpen` state, which is bound to the hamburger/close menu button (visible only on screens below `xl` breakpoint).
- Uses Framer Motion's `<AnimatePresence>` and `<motion.div>` with height and opacity transitions (`initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}`).
- Houses navigation links vertically along with mobile-sized CTA buttons.

### Sliders/Carousels
Two types of slideshows are implemented:
1. **Auto-rotating Testimonials Carousel** (`src/components/Testimonials.jsx`):
   - Keeps track of current review via `index` state (`useState(0)`).
   - A `useEffect` sets an interval to auto-advance the slider every 5000ms.
   - Mouse enter/leave events set `isHovered` to pause the timer when the user hovers over the testimonial card.
   - Uses `<AnimatePresence mode="wait">` and `<motion.div>` for sliding transitions (`x: 50` to `x: 0`).
   - Includes manual next/prev buttons and clickable pagination indicator dots.
2. **Interactive Gallery Lightbox** (`src/components/Gallery.jsx`):
   - Opens when clicking a gallery card.
   - Stores `lightboxIndex` (null or index integer).
   - Rendered in a fixed full-screen modal overlay with background blur.
   - Includes next/prev arrows and close buttons.

### Enquiry/Admission Forms
Located in `src/components/EnquiryForm.jsx`:
- Fields: Parent Name, Child Name, Child Age, Phone, Email, Program, Visit Date, and Message.
- Validation is triggered on form submission (`handleSubmit`):
  - `parentName` and `childName`: required strings.
  - `childAge`: integer range 1 to 12.
  - `phone`: regex check `/^\d{10}$/` on 10 digits.
  - `email`: basic email regex verification.
  - `program`: selects option from dropdown.
  - `visitDate`: date picker, must select a future/today date.
- Submission simulates an API request with a 1.5s timeout (`isSubmitting` state), then resets inputs and displays a success overlay modal with a checkmark animation.

### Accordion Functionality
Located in `src/components/FAQ.jsx`:
- Stores `openIndex` state (`useState(null)`).
- Collapsible elements are header buttons that toggle `openIndex` to `null` or the clicked index.
- Answers are animated with Framer Motion height expansion (`height: 'auto'`).
- Chevron icons rotate 180 degrees using dynamic animation states.

### Grid Responsiveness
- Uses standard Tailwind utility classes like `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` (Blog), `grid-cols-1 sm:grid-cols-3` (Hero stats), `grid-cols-1 lg:grid-cols-12` (Hero main content / Enquiry form).
- Horizontal scrollbars are prevented using `overflow-x: hidden` on the body and wrapper components.

---

### Blog Section Structure & References
To completely remove the Blog section as required, we must delete or modify all references in the following files:
1. **`src/App.jsx`**:
   - Line 17: `import Blog from './components/Blog';` (needs removal)
   - Line 161: `<Blog currentLang={currentLang} />` (needs removal)
2. **`src/components/Navbar.jsx`**:
   - Line 19: `{ name: { en: 'Blog', es: 'Blog' }, href: '#blog' },` inside the `navLinks` list (needs removal).
3. **`src/components/Footer.jsx`**:
   - Line 47: `{ name: { en: "Blog", es: "Blog" }, href: "#blog" },` inside the `quickLinks` list (needs removal).
4. **`src/components/Blog.jsx`**:
   - The file itself can be deleted from the workspace (`src/components/Blog.jsx`).

---

## 2. E2E Browser Testing Infrastructure & Compilation

### Automated Testing Setup (Playwright)
Playwright is recommended for E2E testing because it supports chromium/webkit/firefox rendering, viewport adjustments, and custom color/theme validation natively.

#### Dependencies to Install:
```bash
npm install -D @playwright/test
npx playwright install
```

#### Compilation & Running Tests:
- **Build the project**: `npm run build` (runs `vite build`). This verifies there are no compilation errors.
- **Run the local preview server**: `npm run preview` (runs `vite preview` on port 4173).
- **Run the tests**: `npx playwright test`.

#### Playwright Configuration (`playwright.config.js`):
```javascript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
    },
  ],
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
```

#### Node.js Environment Verification
- **Dynamic Node Verification**: Dynamic execution of node checking commands timed out during this exploration (due to permission prompt constraints).
- **Manual Verification Commands**:
  - Check Node version: `node -v` (Should be Node.js v18.0.0+ or v20.0.0+ LTS for Vite 8 / React 19 compatibility).
  - Check npm version: `npm -v` (Should be npm v9.0.0+).
  - Verify project compile: `npm run build`.

---

## 3. 4-Tier Test Suite Design

This requirement-driven test suite evaluates 11 features: the 10 original visual/interactive components plus the **Blog Removal Verification**.
- **Tier 1 (Feature Coverage)**: 50 tests.
- **Tier 2 (Boundary & Edge Cases)**: 50 tests.
- **Tier 3 (Cross-Feature Interaction)**: 10 tests.
- **Tier 4 (Real-World Scenarios)**: 5 tests.
- **Total**: 115 test cases.

---

### Tier 1: Feature Coverage (50 Tests)
*Verifies basic functions, element visibility, labels, states, and simple interactions.*

#### Feature 1: Color Usage (5 tests)
1. Verify body background defaults to light-gray `#FAFAFA` on startup.
2. Verify primary text defaults to dark slate color (`#1E293B` or `#334155`).
3. Verify Honey Yellow hex code is referenced correctly (`#FFC107` / rgb(255, 193, 7)) on active elements like logo.
4. Verify Sky Blue hex color (`#4FC3F7`) is applied on decorative accents.
5. Verify Mint Green background is displayed on successful modal alerts.

#### Feature 2: SVG Integrations (5 tests)
6. Verify sun SVG element is present in the document.
7. Verify cloud SVGs (two instances) are loaded in the DOM.
8. Verify balloon SVGs (two instances) are rendered inside the Hero background.
9. Verify wave separator SVG exists at the bottom of the Hero section.
10. Verify underline SVG path is rendered underneath the headline span.

#### Feature 3: Card/Button/Section Rounding (5 tests)
11. Verify Hero statistics cards have a border-radius of `24px` (`rounded-3xl`).
12. Verify Admission Process step cards have a border-radius of `24px` (`rounded-3xl`).
13. Verify Gallery grid items are rounded with `rounded-3xl` (`24px`).
14. Verify Testimonial card container has a border-radius of `40px` (`rounded-[2.5rem]`).
15. Verify Enquiry Form card container is styled with `rounded-[2.5rem]` (`40px`).

#### Feature 4: Sticky Navbar (5 tests)
16. Verify navbar is visible at the top of the viewport on initial page load.
17. Verify navbar header contains logo, desktop links, theme selector, language switcher, and CTAs.
18. Verify scrolling down the page retains the navbar at the top (sticky position).
19. Verify scrolled navbar applies glassmorphism styles (`glass` class containing blur and opacity).
20. Verify navbar links have valid anchor href attributes (e.g. `#home`, `#about`, `#enquiry`).

#### Feature 5: Mobile Drawer (5 tests)
21. Verify hamburger menu button is visible on mobile viewport sizes (e.g., width 375px).
22. Verify mobile drawer is hidden by default on mobile.
23. Verify clicking hamburger menu opens the mobile drawer menu.
24. Verify mobile drawer contains vertical menu links.
25. Verify clicking the close 'X' button collapses the mobile drawer.

#### Feature 6: Sliders/Carousels (Testimonials & Lightbox) (5 tests)
26. Verify first testimonial item is displayed on initial render.
27. Verify testimonial contains rating stars, review quote, avatar emoji, name, and role.
28. Verify clicking the "Next" chevron slides to the second testimonial.
29. Verify clicking the "Prev" chevron slides back to the previous testimonial.
30. Verify clicking a pagination dot changes the displayed testimonial to the corresponding index.

#### Feature 7: Enquiry/Admission Forms (5 tests)
31. Verify all 8 input fields (parent name, child name, age, phone, email, program, date, message) are visible in the form.
32. Verify select dropdown contains options for all 6 academic programs.
33. Verify the form submit button is active.
34. Verify validation error messages appear when trying to submit an empty form.
35. Verify typing text in input fields updates their values.

#### Feature 8: Accordion Functionality (FAQ) (5 tests)
36. Verify 6 FAQ question panels are rendered in the FAQ section.
37. Verify answer contents are hidden by default.
38. Verify clicking an FAQ question header opens its answer panel.
39. Verify clicking the same FAQ header again closes the answer panel.
40. Verify clicking a second FAQ header closes the previously opened FAQ (single accordion expansion).

#### Feature 9: Light/Dark Theme Contrast (5 tests)
41. Verify dark mode button displays Sun icon when dark mode is enabled.
42. Verify dark mode button displays Moon icon when light mode is enabled.
43. Verify clicking dark mode button adds `.dark` class to the `<html>` root.
44. Verify clicking dark mode button again removes `.dark` class.
45. Verify text colors adjust (e.g. dark colors become light slate/white) when theme changes.

#### Feature 10: Grid Responsiveness & Overflow (5 tests)
46. Verify grid structure of Programs section contains 3 columns on desktop (1280px+).
47. Verify grid structure of Programs section wraps to 2 columns on tablets (768px).
48. Verify grid structure of Programs section stacks to 1 column on mobile (375px).
49. Verify page content does not trigger horizontal scrollbars on desktop.
50. Verify page content does not trigger horizontal scrollbars on mobile.

---

### Tier 2: Boundary & Edge Cases (50 Tests)
*Tests extreme inputs, sizes, durations, validations, and edge state transitions.*

#### Feature 1: Color Usage (Boundary) (5 tests)
51. Verify brand colors maintain contrast ratios above 4.5:1 against light background.
52. Verify brand colors maintain contrast ratios above 4.5:1 against dark background (`slate-950`).
53. Verify color styles are not overridden by local inline style color tags.
54. Verify custom CSS variables (e.g., `--color-honey`) resolve correctly in runtime stylesheet checks.
55. Verify color transitions on hover (e.g., hover:bg-honey-dark) function without flashing.

#### Feature 2: SVG Integrations (Boundary) (5 tests)
56. Verify SVGs are scale-responsive (adjust width/height when container shrinks).
57. Verify SVGs do not contain broken external asset link references.
58. Verify SVG path nodes contain valid viewBox coordinates (no clipping).
59. Verify continuous keyframe animations (sun rotation) do not increase CPU cycles excessively.
60. Verify decorative background SVGs have `pointer-events: none` to avoid blocking user clicks.

#### Feature 3: Card/Button/Section Rounding (Boundary) (5 tests)
61. Verify layout rounding styles do not cause text clipping on extreme zoom levels (200%).
62. Verify responsive button rounding (rounded-full) remains a perfect capsule even with long translated text.
63. Verify border roundings match across all cards in the grid when items have unequal content heights.
64. Verify absolute overlay elements in rounded cards inherit the card's boundary (no corner bleed).
65. Verify custom clip paths or leaf blobs (`blob-shape`) maintain aspect ratios on fluid containers.

#### Feature 4: Sticky Navbar (Boundary) (5 tests)
66. Verify navbar style updates exactly when scroll passes 20px threshold, and reverts when scrolled back to 0px.
67. Verify sticky navbar does not overlap top page elements (has correct margins/z-index).
68. Verify rapid scrolling up and down does not cause navbar flickering.
69. Verify navbar remains sticky when browser zooming is active (150%+).
70. Verify absolute paths or external anchor page jumps (e.g. to #enquiry) account for sticky header height.

#### Feature 5: Mobile Drawer (Boundary) (5 tests)
71. Verify mobile menu button is completely hidden on screens wider than `1280px`.
72. Verify rotating mobile device between portrait and landscape dynamically hides/shows corresponding menus.
73. Verify clicking a link in the mobile drawer closes the drawer and scrolls to the section.
74. Verify the drawer is closed automatically if viewport is resized from mobile to desktop.
75. Verify focus is locked or managed when drawer is open (accessibility tab loop).

#### Feature 6: Sliders/Carousels (Boundary) (5 tests)
76. Verify mouse hover over testimonials stops the 5000ms auto-slide timer immediately.
77. Verify mouse leave resumes the auto-slide timer from the current testimonial.
78. Verify rapid clicking on "Next" or "Prev" buttons does not break animations or stack queues.
79. Verify pagination indicators update correctly when auto-slide updates the testimonial.
80. Verify slider adapts its container height gracefully when rotating between long and short reviews.

#### Feature 7: Enquiry/Admission Forms (Boundary) (5 tests)
81. Verify submitting form with invalid email (e.g. "user@domain") shows validation error.
82. Verify submitting form with child's age outside 1-12 (e.g., 0, 13, -1) shows validation error.
83. Verify phone number field accepts only 10 digits and rejects alphabets/spaces.
84. Verify date picker restricts date selection to future dates (yesterday's date is invalid).
85. Verify submitting form with extremely long text inputs does not break card layout or overflow.

#### Feature 8: Accordion Functionality (Boundary) (5 tests)
86. Verify double-clicking an FAQ header quickly opens and closes it smoothly.
87. Verify FAQ container does not shift adjacent layouts when expanding.
88. Verify accordion chevron icon rotates exactly 180 degrees when open, and returns to 0 degrees when closed.
89. Verify FAQ answers containing multiple paragraphs wrap text correctly without overflow.
90. Verify keyboard navigation (Tab and Enter) opens/closes FAQ items.

#### Feature 9: Light/Dark Theme Contrast (Boundary) (5 tests)
91. Verify theme switch does not cause white flashes during transition.
92. Verify all text elements meet WCAG AA contrast standards (minimum 4.5:1) in Dark Mode.
93. Verify all form input placeholders and borders are clearly visible in Dark Mode.
94. Verify success modal contrast is clean and legible in both light and dark backgrounds.
95. Verify system-wide default theme settings (e.g. system dark preference) can override base theme if configured.

#### Feature 10: Grid Responsiveness & Overflow (Boundary) (5 tests)
96. Verify grid items adapt to 1024px viewport (tablet landscape) without text overlap.
97. Verify columns do not collapse to 0px width on extremely narrow screens (320px).
98. Verify image grids preserve aspect ratios and do not stretch.
99. Verify there is no horizontal page overflow (horizontal scrollbar is absent) at viewport width 360px.
100. Verify masonry grid spacing remains uniform on variable height elements.

---

### Tier 3: Cross-Feature Interaction (10 Tests)
*Verifies the interaction between different features.*

101. **Sticky Navbar & Theme Contrast**: Verify sticky navbar background changes color and transparency dynamically when switching light/dark mode while scrolled.
102. **Mobile Drawer & Theme Switcher**: Open mobile drawer and toggle dark mode; verify drawer container background and text color transition instantly.
103. **Program Selection & Form Pre-fill**: Click "Enroll Now" on the "Junior KG" program card; verify page scrolls to Enquiry Form and the program dropdown is pre-selected to "Junior KG".
104. **Mobile Drawer Navigation & Scroll**: Open mobile drawer, click "FAQ" anchor link; verify drawer closes automatically and page scrolls smoothly to FAQ accordion section.
105. **Sticky Navbar CTA & Scroll**: Click "Enroll Now" button on the sticky navbar; verify page scrolls smoothly to the Enquiry Form.
106. **Form Success Modal & Theme Contrast**: Fill and submit the form; verify success modal appears and maintains high contrast in both light and dark mode styles.
107. **Auto-Slide Testimonials & Theme Switcher**: Verify auto-sliding testimonials continue transition animations normally after toggling light/dark mode.
108. **Hero CTA & Form Focus**: Click "Book a School Tour" in Hero section; verify alert prompt appears, page scrolls to Enquiry Form, and focus goes to date/form inputs.
109. **Floating WhatsApp Widget & Responsive Viewport**: Verify WhatsApp floating widget position adjusts and does not overlap footer links on small viewports (375px).
110. **FAQ Accordion & Section Height**: Expand all FAQs sequentially; verify page height increases dynamically and sticky footer / background graphics adjust their absolute positions without layout gaps.

---

### Tier 4: Real-World Scenarios (5 Tests)
*Simulates complete user journeys.*

111. **Comprehensive Registration Flow**: A parent visits the website, toggles the language to Spanish (ES), scrolls down to read the Academic Programs, clicks "Inscribirse" on "Nursery", fills out the Enquiry Form with valid data, submits the form, reads the success modal, and closes it.
112. **Site Exploration & FAQ Interaction**: A parent arrives on the site, scrolls to the FAQ section, expands three questions to read timings and teacher ratios, scrolls back to top using the Back-To-Top button, and clicks "Book a School Tour" to schedule a visit.
113. **Mobile Browsing & Contact Flow**: A user loads the site on mobile (iPhone 12), opens the mobile drawer, toggles the theme to Dark Mode, clicks "Contacto" in the menu, verifies the drawer closes, checks the phone/email info, and clicks the WhatsApp widget to start a chat.
114. **Gallery Inspection & Testimonials Flow**: A parent explores the gallery, filters by "Classrooms", clicks the first image to open the lightbox, slides through all classroom pictures using lightbox arrows, closes lightbox, scrolls to testimonials, hovers to read Jenkins' testimonial (pausing auto-slide), and reviews rating stars.
115. **Blog Section Absence (Regression Test)**: Verify that the Blog section is completely absent. The test asserts that:
    - Navbar links do NOT contain a "Blog" option.
    - Footer quick links do NOT contain a "Blog" option.
    - No element with `id="blog"` exists on the page.
    - No headings containing the phrase "Resources & Parenting Blog" or "Blog para Padres y Recursos" are visible.
    - `src/components/Blog.jsx` is not rendered or loaded into the bundle.
