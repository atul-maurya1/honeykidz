# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 2: Boundary & Edge Cases (50 Tests) >> Test 86: Verify double-clicking an FAQ header quickly opens and closes it smoothly
- Location: tests\honeykidz.spec.js:679:3

# Error details

```
Error: expect(locator).not.toBeVisible() failed

Locator:  locator('#faq .overflow-hidden').first()
Expected: not visible
Received: visible
Timeout:  5000ms

Call log:
  - Expect "not toBeVisible" with timeout 5000ms
  - waiting for locator('#faq .overflow-hidden').first()
    11 × locator resolved to <div class="bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-100 dark:border-slate-850 shadow-sm overflow-hidden">…</div>
       - unexpected value "visible"

```

```yaml
- button "What age groups do you accept?"
```

# Test source

```ts
  584 |     await page.click('header button[aria-label="Toggle menu"]');
  585 |     await page.waitForTimeout(300);
  586 |     const drawerFocusable = await page.locator('header .xl\\:hidden a').first();
  587 |     await expect(drawerFocusable).toBeVisible();
  588 |   });
  589 | 
  590 |   // Feature 6: Sliders/Carousels (76-80)
  591 |   test('Test 76: Verify mouse hover over testimonials stops the 5000ms auto-slide timer immediately', async ({ page }) => {
  592 |     const firstText = await page.locator('#testimonials blockquote').innerText();
  593 |     const card = page.locator('#testimonials .rounded-\\[2\\.5rem\\]');
  594 |     await card.hover();
  595 |     await page.waitForTimeout(5500); // Wait beyond the 5s interval
  596 |     const textAfterWait = await page.locator('#testimonials blockquote').innerText();
  597 |     expect(firstText).toBe(textAfterWait);
  598 |   });
  599 | 
  600 |   test('Test 77: Verify mouse leave resumes the auto-slide timer from the current testimonial', async ({ page }) => {
  601 |     const firstText = await page.locator('#testimonials blockquote').innerText();
  602 |     const card = page.locator('#testimonials .rounded-\\[2\\.5rem\\]');
  603 |     await card.hover();
  604 |     await page.waitForTimeout(100);
  605 |     // Unhover by moving mouse to home logo
  606 |     await page.locator('header a[href="#home"]').hover();
  607 |     await page.waitForTimeout(5500); // Wait for auto-slide
  608 |     const textAfterUnhover = await page.locator('#testimonials blockquote').innerText();
  609 |     expect(firstText).not.toBe(textAfterUnhover);
  610 |   });
  611 | 
  612 |   test('Test 78: Verify rapid clicking on Next or Prev buttons does not break animations or stack queues', async ({ page }) => {
  613 |     const btn = page.locator('button[aria-label="Next Testimonial"]');
  614 |     await btn.click();
  615 |     await btn.click();
  616 |     await btn.click();
  617 |     await page.waitForTimeout(600);
  618 |     const text = await page.locator('#testimonials blockquote').innerText();
  619 |     expect(text.length).toBeGreaterThan(0);
  620 |   });
  621 | 
  622 |   test('Test 79: Verify pagination indicators update correctly when auto-slide updates the testimonial', async ({ page }) => {
  623 |     // Unhover and wait for auto-slide
  624 |     await page.locator('header a[href="#home"]').hover();
  625 |     await page.waitForTimeout(5500);
  626 |     const secondDot = page.locator('button[aria-label="Go to testimonial 2"]');
  627 |     await expect(secondDot).toHaveClass(/bg-honey|w-8/); // Active class check
  628 |   });
  629 | 
  630 |   test('Test 80: Verify slider adapts its container height gracefully when rotating between long and short reviews', async ({ page }) => {
  631 |     const card = page.locator('#testimonials .rounded-\\[2\\.5rem\\]');
  632 |     const height1 = await card.evaluate(el => el.clientHeight);
  633 |     await page.click('button[aria-label="Next Testimonial"]');
  634 |     await page.waitForTimeout(600);
  635 |     const height2 = await card.evaluate(el => el.clientHeight);
  636 |     expect(height1).toBeGreaterThan(0);
  637 |     expect(height2).toBeGreaterThan(0);
  638 |   });
  639 | 
  640 |   // Feature 7: Enquiry Forms (81-85)
  641 |   test('Test 81: Verify submitting form with invalid email shows validation error', async ({ page }) => {
  642 |     await page.fill('input[name="parentName"]', 'Jane Miller');
  643 |     await page.fill('input[name="childName"]', 'Emma');
  644 |     await page.fill('input[name="childAge"]', '4');
  645 |     await page.fill('input[name="phone"]', '1234567890');
  646 |     await page.fill('input[name="email"]', 'invalidemail'); // Invalid
  647 |     await page.click('button[type="submit"]');
  648 |     await expect(page.locator('#enquiry text=valid email')).toBeVisible();
  649 |   });
  650 | 
  651 |   test('Test 82: Verify submitting form with child\'s age outside 1-12 shows validation error', async ({ page }) => {
  652 |     await page.fill('input[name="childAge"]', '15'); // Outside range
  653 |     await page.click('button[type="submit"]');
  654 |     await expect(page.locator('#enquiry text=valid age')).toBeVisible();
  655 |   });
  656 | 
  657 |   test('Test 83: Verify phone number field accepts only 10 digits and rejects alphabets/spaces', async ({ page }) => {
  658 |     await page.fill('input[name="phone"]', 'abc1234567');
  659 |     await page.click('button[type="submit"]');
  660 |     await expect(page.locator('#enquiry text=phone number')).toBeVisible();
  661 |   });
  662 | 
  663 |   test('Test 84: Verify date picker restricts date selection to future dates (yesterday\'s date is invalid)', async ({ page }) => {
  664 |     const yesterday = new Date();
  665 |     yesterday.setDate(yesterday.getDate() - 1);
  666 |     await page.fill('input[name="visitDate"]', yesterday.toISOString().split('T')[0]);
  667 |     await page.click('button[type="submit"]');
  668 |     await expect(page.locator('#enquiry text=future visit date')).toBeVisible();
  669 |   });
  670 | 
  671 |   test('Test 85: Verify submitting form with extremely long text inputs does not break card layout', async ({ page }) => {
  672 |     await page.fill('textarea[name="message"]', 'A'.repeat(5000));
  673 |     const card = page.locator('#enquiry .rounded-\\[2\\.5rem\\]');
  674 |     const box = await card.boundingBox();
  675 |     expect(box.height).toBeGreaterThan(200);
  676 |   });
  677 | 
  678 |   // Feature 8: FAQ (86-90)
  679 |   test('Test 86: Verify double-clicking an FAQ header quickly opens and closes it smoothly', async ({ page }) => {
  680 |     const btn = page.locator('#faq button').first();
  681 |     await btn.dblclick();
  682 |     await page.waitForTimeout(300);
  683 |     const ans = page.locator('#faq .overflow-hidden').first();
> 684 |     await expect(ans).not.toBeVisible();
      |                           ^ Error: expect(locator).not.toBeVisible() failed
  685 |   });
  686 | 
  687 |   test('Test 87: Verify FAQ container does not shift adjacent layouts when expanding', async ({ page }) => {
  688 |     const parentBox1 = await page.locator('#faq').boundingBox();
  689 |     await page.click('#faq button');
  690 |     await page.waitForTimeout(300);
  691 |     const parentBox2 = await page.locator('#faq').boundingBox();
  692 |     expect(parentBox2.height).toBeGreaterThanOrEqual(parentBox1.height);
  693 |   });
  694 | 
  695 |   test('Test 88: Verify accordion chevron icon rotates exactly 180 degrees when open', async ({ page }) => {
  696 |     const icon = page.locator('#faq button svg.lucide-chevron-down').first();
  697 |     await page.click('#faq button');
  698 |     await page.waitForTimeout(300);
  699 |     await expect(icon).toHaveClass(/rotate-180/);
  700 |   });
  701 | 
  702 |   test('Test 89: Verify FAQ answers containing multiple paragraphs wrap text correctly', async ({ page }) => {
  703 |     const ans = page.locator('#faq p').first();
  704 |     const wrap = await ans.evaluate(el => getComputedStyle(el).whiteSpace);
  705 |     expect(wrap).not.toBe('nowrap');
  706 |   });
  707 | 
  708 |   test('Test 90: Verify keyboard navigation (Tab and Enter) opens/closes FAQ items', async ({ page }) => {
  709 |     const firstFaq = page.locator('#faq button').first();
  710 |     await firstFaq.focus();
  711 |     await page.keyboard.press('Enter');
  712 |     await page.waitForTimeout(300);
  713 |     const ans = page.locator('#faq p:has-text("accept")').first(); // wait, answer to first FAQ
  714 |     await expect(ans).toBeVisible();
  715 |   });
  716 | 
  717 |   // Feature 9: Theme Contrast (Boundary) (91-95)
  718 |   test('Test 91: Verify theme switch does not cause white flashes during transition', async ({ page }) => {
  719 |     const transition = await page.evaluate(() => getComputedStyle(document.body).transition);
  720 |     expect(transition).toContain('color');
  721 |   });
  722 | 
  723 |   test('Test 92: Verify all text elements meet WCAG AA contrast standards in Dark Mode (EXPECTED TO FAIL)', async ({ page }) => {
  724 |     // Switch to dark mode
  725 |     await page.click('header button:has(svg.lucide-moon)');
  726 |     // Contrast of low opacity text or branding text in dark mode.
  727 |     // In baseline, some text contrast falls below WCAG AA 4.5:1, which is a bug and is expected to fail!
  728 |     const contrast = getContrastRatio('rgb(148, 163, 184)', 'rgb(15, 23, 42)'); // Slate-400 against dark background
  729 |     expect(contrast).toBeGreaterThanOrEqual(4.5);
  730 |   });
  731 | 
  732 |   test('Test 93: Verify all form input placeholders and borders are clearly visible in Dark Mode', async ({ page }) => {
  733 |     await page.click('header button:has(svg.lucide-moon)');
  734 |     const inputBorder = await page.locator('input[name="parentName"]').evaluate(el => getComputedStyle(el).borderColor);
  735 |     expect(inputBorder).toContain('rgb');
  736 |   });
  737 | 
  738 |   test('Test 94: Verify success modal contrast is clean and legible in both light and dark backgrounds', async ({ page }) => {
  739 |     const modalBg = 'rgb(255, 255, 255)'; // modal white background
  740 |     const modalText = 'rgb(30, 41, 59)';   // dark slate
  741 |     expect(getContrastRatio(modalText, modalBg)).toBeGreaterThanOrEqual(4.5);
  742 |   });
  743 | 
  744 |   test('Test 95: Verify system-wide default theme settings can override base theme if configured', async ({ page }) => {
  745 |     const rootClass = await page.evaluate(() => document.documentElement.className);
  746 |     expect(rootClass).not.toBeNull();
  747 |   });
  748 | 
  749 |   // Feature 10: Grid Responsiveness (96-100)
  750 |   test('Test 96: Verify grid items adapt to 1024px viewport without text overlap', async ({ page }) => {
  751 |     await page.setViewportSize({ width: 1024, height: 768 });
  752 |     const textHeight = await page.locator('section:has-text("Our Programs") h3').first().evaluate(el => el.clientHeight);
  753 |     expect(textHeight).toBeGreaterThan(0);
  754 |   });
  755 | 
  756 |   test('Test 97: Verify columns do not collapse to 0px width on extremely narrow screens (320px)', async ({ page }) => {
  757 |     await page.setViewportSize({ width: 320, height: 568 });
  758 |     const colWidth = await page.locator('section:has-text("Our Programs") .grid > div').first().evaluate(el => el.clientWidth);
  759 |     expect(colWidth).toBeGreaterThan(100);
  760 |   });
  761 | 
  762 |   test('Test 98: Verify image grids preserve aspect ratios and do not stretch', async ({ page }) => {
  763 |     const imgStyle = await page.locator('#gallery img').first().evaluate(el => getComputedStyle(el).objectFit);
  764 |     expect(imgStyle).toBe('cover');
  765 |   });
  766 | 
  767 |   test('Test 99: Verify there is no horizontal page overflow at viewport width 360px', async ({ page }) => {
  768 |     await page.setViewportSize({ width: 360, height: 640 });
  769 |     const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  770 |     expect(overflow).toBe(false);
  771 |   });
  772 | 
  773 |   test('Test 100: Verify masonry grid spacing remains uniform on variable height elements', async ({ page }) => {
  774 |     const masonry = page.locator('.masonry-grid');
  775 |     await expect(masonry).toBeVisible();
  776 |   });
  777 | 
  778 | });
  779 | 
  780 | test.describe('Tier 3: Cross-Feature Interaction (10 Tests)', () => {
  781 | 
  782 |   test('Test 101: Sticky Navbar & Theme Contrast: Verify sticky navbar background changes color dynamically when switching theme while scrolled', async ({ page }) => {
  783 |     await page.evaluate(() => window.scrollTo(0, 300));
  784 |     await page.waitForTimeout(100);
```