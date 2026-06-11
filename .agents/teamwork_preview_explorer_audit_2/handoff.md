# Handoff Report - UI and Layout Bug Audit

This report documents the findings of a comprehensive static analysis and code audit of `src/App.jsx` and all components in `src/components/`.

## 1. Observation

### Observation 1: Responsive Breakpoint Mismatch in Header (Navbar.jsx)
- **File**: `src/components/Navbar.jsx`
- **Line 73**:
  ```javascript
  <nav className="hidden xl:flex items-center gap-1">
  ```
- **Line 86**:
  ```javascript
  <div className="hidden lg:flex items-center gap-3">
  ```
- **Line 128**:
  ```javascript
  <div className="flex xl:hidden items-center gap-2">
  ```
- **Direct Observation**: At viewports between 1024px (`lg`) and 1280px (`xl`), the desktop links (hidden below `xl`) and the mobile hamburger menu (hidden at/above `xl`) are both invisible. The desktop controls (visible at/above `lg`) are displayed, but no navigation links are present.

---

### Observation 2: Mobile Card Duplication in Timeline Component (Timeline.jsx)
- **File**: `src/components/Timeline.jsx`
- **Line 131**:
  ```javascript
  className={`w-full md:w-1/2 flex justify-end pr-0 md:pr-12 ${isEven ? 'md:order-1' : 'md:order-2 md:opacity-0 md:pointer-events-none md:h-0 md:overflow-hidden md:py-0'}`}
  ```
- **Line 159**:
  ```javascript
  className={`w-full md:w-1/2 flex justify-start pl-0 md:pl-12 ${!isEven ? 'md:order-2' : 'md:order-1 md:opacity-0 md:pointer-events-none md:h-0 md:overflow-hidden md:py-0'}`}
  ```
- **Line 187**:
  ```javascript
  <div className="w-full md:hidden">
  ```
- **Direct Observation**: On mobile screens (widths `< 768px`), both the conditional desktop columns (which do not have `hidden` or `md:flex` to hide on mobile) and the mobile fallback card (which is `md:hidden`, hence visible on mobile) are displayed at the same time. This results in every timeline activity card appearing twice on mobile viewports.

---

### Observation 3: Marquee Pause Desynchronization (AnnouncementsTicker.jsx)
- **File**: `src/components/AnnouncementsTicker.jsx`
- **Lines 25 & 34**:
  ```javascript
  <div className="animate-[marquee_30s_linear_infinite] whitespace-nowrap flex gap-12 hover:[animation-play-state:paused] cursor-pointer">
  ...
  <div className="absolute top-0 animate-[marquee_30s_linear_infinite] whitespace-nowrap flex gap-12 hover:[animation-play-state:paused] cursor-pointer" style={{ animationDelay: '-15s' }}>
  ```
- **Direct Observation**: The ticker achieves seamless infinite scrolling by placing two identical absolute-overlay divs next to each other. However, each div has `hover:[animation-play-state:paused]` independently. Hovering over one pauses only that div while the other keeps moving, leading to text collisions and overlapping.

---

### Observation 4: Timezone Offset Validation Bug (EnquiryForm.jsx)
- **File**: `src/components/EnquiryForm.jsx`
- **Line 119-125**:
  ```javascript
  const selected = new Date(formData.visitDate);
  const today = new Date();
  today.setHours(0,0,0,0);
  if (selected < today) {
    newErrors.visitDate = currentT.validation.visitDate;
  }
  ```
- **Direct Observation**: Parsing `"YYYY-MM-DD"` via `new Date()` parses it in UTC, whereas `today` is initialized in the browser's local timezone. For users in negative timezone offsets (e.g. UTC-4 / US Eastern Time), today's local date starts at a later UTC time (e.g. `04:00:00 UTC`), causing the comparison `selected < today` to evaluate to `true` when selecting the current day. Users are blocked from choosing "today".

---

### Observation 5: Large Counter Delay Bug (Hero.jsx & Achievements.jsx)
- **Files**: `src/components/Hero.jsx` and `src/components/Achievements.jsx`
- **Line 16-22 (Hero.jsx)**:
  ```javascript
  let totalMiliseconds = duration * 1000;
  let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);

  let timer = setInterval(() => {
    start += 1;
    setCount(start);
    if (start === end) clearInterval(timer);
  }, incrementTime);
  ```
- **Direct Observation**: For large values like `500` or `1200`, the increment interval gets clamped at the minimum `20ms`. Counting up to `500` by 1 takes `500 * 20 = 10,000ms` (10 seconds), and `1200` takes 24 seconds, far exceeding the requested `duration` of 2 seconds.

---

### Observation 6: Typo Class Names and Invalid Classes in Tailwind CSS v4
- **Files**: `src/App.jsx` and various components
- **Direct Observations**:
  - `src/App.jsx` line 114: `dark:text-slate-150` (Tailwind does not support `slate-150`)
  - `src/components/About.jsx` line 153, 156: `dark:text-slate-355` (Tailwind does not support `slate-355`)
  - `src/components/Achievements.jsx` line 114: `dark:bg-slate-850`, `dark:border-slate-850` (line 114, 143) (not supported)
  - `src/components/AdmissionProcess.jsx` line 96: `hover:border-slate-350` (not supported)
  - `src/components/AdmissionProcess.jsx` line 112: `text-slate-550` (not supported)
  - `src/components/Blog.jsx` line 116, 155: `dark:border-slate-850` (not supported)
  - `src/components/Contact.jsx` line 77: `dark:bg-slate-850`, line 98: `border-slate-150`, line 110: `dark:from-slate-850`, line 115: `text-slate-550` (not supported)
  - `src/components/EnquiryForm.jsx` line 192: `dark:border-slate-850`, lines 206, 227, 253, 275, 298, 320, 349, 372: `dark:bg-slate-750` and `dark:focus:bg-slate-850` (not supported)
  - `src/components/EventCalendar.jsx` line 125, 159: `dark:border-slate-850`, lines 176, 184: `text-slate-650` and `dark:text-slate-350`, lines 179, 187: `text-slate-450` (not supported)
  - `src/components/ExtraFeatures.jsx` line 45: `border-slate-750` (not supported)
  - `src/components/FAQ.jsx` line 110, 139: `dark:border-slate-850`, line 124: `text-slate-450`, line 139: `text-slate-550` (not supported)
  - `src/components/Gallery.jsx` line 141: `text-slate-650` (not supported)
  - `src/components/Programs.jsx` line 188: `dark:text-slate-350` (not supported)
  - `src/components/Gallery.jsx` line 165: `aspect-4/3` (invalid aspect ratio syntax, should be `aspect-[4/3]`)

---

### Observation 7: Programs CTA Lack of Scrolling (Programs.jsx)
- **File**: `src/components/Programs.jsx`
- **Line 209**:
  ```javascript
  onClick={() => onSelectProgram(program.title[currentLang])}
  ```
- **Direct Observation**: In `App.jsx`, `onSelectProgram` updates the preselected program state, but clicking this button does not trigger any page scroll. The Enquiry Form is at the bottom of the page, so users see no immediate visual response or navigation when clicking "Enroll Now" on a program card.

---

## 2. Logic Chain

1. **Breakpoint Mismatch (Observation 1)**: Because the navigation links are hidden below `xl` (`1280px`), but the mobile menu button is hidden at and above `xl` (`1280px`), screens between `1024px` and `1280px` show neither. This results in a broken layout state where a user on a standard desktop/tablet viewport has no way to navigate.
2. **Timeline Card Duplication (Observation 2)**: Both the desktop grid column wrappers and the mobile fallback card container render on mobile viewports because the desktop wrappers lack classes like `hidden` or `md:hidden` to hide them on mobile.
3. **Marquee Collision (Observation 3)**: Since the marquee animations are placed on separate sibling nodes in the DOM, applying the hover pause state to each independently means hovering over one pauses it while the other keeps scrolling, resulting in text overlapping and breaking.
4. **Timezone Offset Bug (Observation 4)**: Comparing UTC-parsed date objects directly to local date objects without accounting for timezone differences causes dates near the daily boundary to fail validation for Western hemisphere users.
5. **Slow Counter Tick (Observation 5)**: Because `Math.max(..., 20)` clamps the tick rate of `setInterval` to 20ms, an accumulator starting at 0 and adding 1 cannot count to a high number in 2 seconds. The animation duration scales proportionally to the target value instead of remaining fixed.
6. **Tailwind Typo Compiler Drop (Observation 6)**: Non-standard numeric suffixes like `slate-355`, `slate-850`, `slate-750`, etc. do not match any built-in or custom theme rule in `index.css`. The tailwind compiler ignores them, leaving the text/borders/backgrounds unstyled or transparent. Similarly, `aspect-4/3` is parsed as an invalid class, breaking the aspect ratio constraint.

---

## 3. Caveats

- **Visual Rendering**: Visual audits were performed statically through file inspection without live browser verification, as the environment is run in CODE_ONLY mode and `run_command` permissions timed out.
- **Tailwind Version**: The project uses Tailwind CSS v4, which deprecates config files and resolves theme items strictly via `@theme` directives in the css. All typo classifications assume no custom class aliases exist in other undocumented parts of the system.

---

## 4. Conclusion

The codebase contains several high-impact UI/UX bugs, responsive issues, and compilation warnings:
1. **Responsive Navbar Gap**: Mismatched viewport breakpoints hide all menus between 1024px and 1280px.
2. **Timeline Duplication**: Failure to hide desktop containers on mobile viewports causes dual-rendering of cards.
3. **Marquee Collision**: Sibling hover-pauses desynchronize the scrolling ticker.
4. **Validation Failure**: Timezone parsing issues prevent users in Western timezones from enrolling today.
5. **Inefficient Counter Animation**: Clamped intervals block counters from finishing in the set duration.
6. **Typo Class Proliferation**: Over 20 invalid Tailwind slate and aspect classes are present, preventing styling from compiling correctly.

### Proposed Fix Strategies:
1. **Navbar**: Change desktop controls container class from `hidden lg:flex` to `hidden xl:flex` in `Navbar.jsx`.
2. **Timeline**: Add `hidden md:flex` to the left-hand column (line 131) and right-hand column (line 159) wrappers.
3. **Marquee**: Move the hover rule from individual marquee divs to the parent container as `group` and `group-hover:[animation-play-state:paused]`.
4. **Timezone**: Perform validation using timezone-neutral date strings: `formData.visitDate < todayString`.
5. **Counter**: Update count steps dynamically (`step = Math.ceil(end / ticks)`) or use Framer Motion's `animate` API.
6. **Typos**: Update all slate/aspect typos to valid Tailwind classes:
   - `slate-850` / `slate-750` / `slate-150` -> `slate-800` / `slate-700` / `slate-200`
   - `aspect-4/3` -> `aspect-[4/3]`
7. **Programs Scroll**: Update `handleSelectProgram` in `App.jsx` to trigger `handleOpenEnroll()` to scroll the user to the form automatically after selection.

---

## 5. Verification Method

To verify these bug recommendations:
1. **Breakpoint Verification**: Inspect `Navbar.jsx` and resize the viewport to `1100px` to check if links and the hamburger menu are absent.
2. **Mobile Timeline Verification**: Inspect `Timeline.jsx` and resize to `< 768px`. Notice both the `md:hidden` fallback card and the desktop columns are present in the DOM.
3. **Typo Verification**: Compile the build using `npm run build`. Look at output warnings or examine the generated CSS bundle to see if classes like `.text-slate-355` are missing.
4. **Timezone Bug Reproduction**: Temporarily set your system timezone to US Eastern Time (GMT-4) and try to choose the current date in the Enquiry Form; verify it triggers a validation error.
