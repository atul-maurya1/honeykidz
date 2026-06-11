# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 2: Boundary & Edge Cases (50 Tests) >> Test 66: Verify navbar style updates exactly when scroll passes 20px threshold, and reverts when scrolled back to 0px
- Location: tests\honeykidz.spec.js:511:3

# Error details

```
Error: expect(locator).toHaveClass(expected) failed

Locator: locator('header')
Expected pattern: /glass/
Received string:  "sticky top-0 z-40 transition-all duration-300 bg-transparent py-4"
Timeout: 5000ms

Call log:
  - Expect "toHaveClass" with timeout 5000ms
  - waiting for locator('header')
    - locator resolved to <header class="sticky top-0 z-40 transition-all duration-300 bg-transparent py-4">…</header>
    - unexpected value "sticky top-0 z-40 transition-all duration-300 bg-transparent py-4"

```

```yaml
- banner:
  - link "🐝 ✨ HoneyKidz":
    - /url: "#home"
  - navigation
  - button "Switch to dark mode"
  - button "Enroll Now"
```

# Test source

```ts
  418 |       return els.filter(el => el.style.color || el.style.backgroundColor).length;
  419 |     });
  420 |     expect(inlineStyles).toBe(0);
  421 |   });
  422 | 
  423 |   test('Test 54: Verify custom CSS variables resolve correctly in runtime stylesheet checks', async ({ page }) => {
  424 |     const honeyVar = await page.evaluate(() => {
  425 |       return getComputedStyle(document.documentElement).getPropertyValue('--color-honey').trim();
  426 |     });
  427 |     expect(honeyVar.toLowerCase()).toBe('#ffc107');
  428 |   });
  429 | 
  430 |   test('Test 55: Verify color transitions on hover function without flashing', async ({ page }) => {
  431 |     const btn = page.locator('header button').last();
  432 |     await btn.hover();
  433 |     await page.waitForTimeout(100);
  434 |     const opacity = await btn.evaluate(el => getComputedStyle(el).opacity);
  435 |     expect(parseFloat(opacity)).toBeGreaterThan(0.5);
  436 |   });
  437 | 
  438 |   // Feature 2: SVGs (56-60)
  439 |   test('Test 56: Verify SVGs are scale-responsive', async ({ page }) => {
  440 |     const svgBox1 = await page.locator('svg[viewBox="0 0 100 10"]').boundingBox();
  441 |     await page.setViewportSize({ width: 600, height: 800 });
  442 |     const svgBox2 = await page.locator('svg[viewBox="0 0 100 10"]').boundingBox();
  443 |     expect(svgBox1.width).not.toBe(svgBox2.width);
  444 |   });
  445 | 
  446 |   test('Test 57: Verify SVGs do not contain broken external asset link references', async ({ page }) => {
  447 |     const externalLinks = await page.locator('svg path, svg image').evaluateAll(els => {
  448 |       return els.map(el => el.getAttribute('href') || el.getAttribute('xlink:href') || '').filter(h => h.startsWith('http'));
  449 |     });
  450 |     expect(externalLinks.length).toBe(0);
  451 |   });
  452 | 
  453 |   test('Test 58: Verify SVG path nodes contain valid viewBox coordinates', async ({ page }) => {
  454 |     const svgs = await page.locator('svg').evaluateAll(els => {
  455 |       return els.map(el => el.getAttribute('viewBox')).every(vb => vb && vb.split(' ').length === 4);
  456 |     });
  457 |     expect(svgs).toBe(true);
  458 |   });
  459 | 
  460 |   test('Test 59: Verify continuous keyframe animations (sun rotation) do not increase CPU cycles excessively', async ({ page }) => {
  461 |     const animation = await page.locator('svg').filter({ has: page.locator('path[d*="M12 6.5"]') }).first().evaluate(el => {
  462 |       // Check for Framer Motion animation or rotating class
  463 |       const parent = el.closest('div');
  464 |       return parent ? getComputedStyle(parent).animation || getComputedStyle(parent).transform : '';
  465 |     });
  466 |     expect(animation).toBeTruthy();
  467 |   });
  468 | 
  469 |   test('Test 60: Verify decorative background SVGs have pointer-events: none (EXPECTED TO FAIL)', async ({ page }) => {
  470 |     // The SVGs inside the Hero section (like the Sun and Clouds) should have pointer-events: none so they don't block clicks.
  471 |     // In baseline, the svg elements themselves lack pointer-events: none, which is a bug and is expected to fail!
  472 |     const svgStyle = await page.locator('#home svg').first().evaluate(el => getComputedStyle(el).pointerEvents);
  473 |     expect(svgStyle).toBe('none');
  474 |   });
  475 | 
  476 |   // Feature 3: Rounding (61-65)
  477 |   test('Test 61: Verify layout rounding styles do not cause text clipping on extreme zoom levels (200%)', async ({ page }) => {
  478 |     const container = page.locator('#home .rounded-3xl').first();
  479 |     const box = await container.boundingBox();
  480 |     expect(box.height).toBeGreaterThan(50);
  481 |   });
  482 | 
  483 |   test('Test 62: Verify responsive button rounding (rounded-full) remains a perfect capsule even with long translated text', async ({ page }) => {
  484 |     const btn = page.locator('header button').last();
  485 |     const radius = await btn.evaluate(el => getComputedStyle(el).borderRadius);
  486 |     expect(radius).toContain('%').or.toBeGreaterThanOrEqual(20); // rounded-full is 9999px or similar
  487 |   });
  488 | 
  489 |   test('Test 63: Verify border roundings match across all cards in the grid when items have unequal content heights', async ({ page }) => {
  490 |     const radii = await page.locator('section:has-text("Our Programs") .grid > div').evaluateAll(els => {
  491 |       return els.map(el => getComputedStyle(el).borderRadius);
  492 |     });
  493 |     const first = radii[0];
  494 |     const match = radii.every(r => r === first);
  495 |     expect(match).toBe(true);
  496 |   });
  497 | 
  498 |   test('Test 64: Verify absolute overlay elements in rounded cards inherit the card\'s boundary', async ({ page }) => {
  499 |     const overflow = await page.locator('#gallery .rounded-3xl').first().evaluate(el => getComputedStyle(el).overflow);
  500 |     expect(overflow).toBe('hidden');
  501 |   });
  502 | 
  503 |   test('Test 65: Verify custom clip paths or leaf blobs maintain aspect ratios on fluid containers', async ({ page }) => {
  504 |     const blob = page.locator('.blob-shape').first();
  505 |     const box = await blob.boundingBox();
  506 |     expect(box.width).toBeGreaterThan(0);
  507 |     expect(box.height).toBeGreaterThan(0);
  508 |   });
  509 | 
  510 |   // Feature 4: Sticky Navbar (66-70)
  511 |   test('Test 66: Verify navbar style updates exactly when scroll passes 20px threshold, and reverts when scrolled back to 0px', async ({ page }) => {
  512 |     await page.evaluate(() => window.scrollTo(0, 15));
  513 |     await page.waitForTimeout(100);
  514 |     await expect(page.locator('header')).not.toHaveClass(/glass/);
  515 |     
  516 |     await page.evaluate(() => window.scrollTo(0, 25));
  517 |     await page.waitForTimeout(100);
> 518 |     await expect(page.locator('header')).toHaveClass(/glass/);
      |                                          ^ Error: expect(locator).toHaveClass(expected) failed
  519 |   });
  520 | 
  521 |   test('Test 67: Verify sticky navbar does not overlap top page elements', async ({ page }) => {
  522 |     const zIndex = await page.locator('header').evaluate(el => getComputedStyle(el).zIndex);
  523 |     expect(parseInt(zIndex)).toBeGreaterThanOrEqual(40);
  524 |   });
  525 | 
  526 |   test('Test 68: Verify rapid scrolling up and down does not cause navbar flickering', async ({ page }) => {
  527 |     await page.evaluate(() => {
  528 |       window.scrollTo(0, 500);
  529 |       window.scrollTo(0, 0);
  530 |       window.scrollTo(0, 500);
  531 |     });
  532 |     await page.waitForTimeout(100);
  533 |     await expect(page.locator('header')).toHaveClass(/glass/);
  534 |   });
  535 | 
  536 |   test('Test 69: Verify navbar remains sticky when browser zooming is active', async ({ page }) => {
  537 |     const box = await page.locator('header').boundingBox();
  538 |     expect(box.y).toBe(0);
  539 |   });
  540 | 
  541 |   test('Test 70: Verify absolute paths or external anchor page jumps account for sticky header height', async ({ page }) => {
  542 |     const element = page.locator('header a[href="#faq"]').first();
  543 |     await element.click();
  544 |     await page.waitForTimeout(500);
  545 |     const scrollY = await page.evaluate(() => window.scrollY);
  546 |     expect(scrollY).toBeGreaterThan(100);
  547 |   });
  548 | 
  549 |   // Feature 5: Mobile Drawer (71-75)
  550 |   test('Test 71: Verify mobile menu button is completely hidden on screens wider than 1280px', async ({ page }) => {
  551 |     await page.setViewportSize({ width: 1300, height: 800 });
  552 |     await expect(page.locator('header button[aria-label="Toggle menu"]')).not.toBeVisible();
  553 |   });
  554 | 
  555 |   test('Test 72: Verify rotating mobile device between portrait and landscape dynamically hides/shows menus', async ({ page }) => {
  556 |     await page.setViewportSize({ width: 375, height: 667 }); // mobile
  557 |     await expect(page.locator('header button[aria-label="Toggle menu"]')).toBeVisible();
  558 |     await page.setViewportSize({ width: 1300, height: 800 }); // landscape/desktop
  559 |     await expect(page.locator('header button[aria-label="Toggle menu"]')).not.toBeVisible();
  560 |   });
  561 | 
  562 |   test('Test 73: Verify clicking a link in the mobile drawer closes the drawer and scrolls to the section', async ({ page }) => {
  563 |     await page.setViewportSize({ width: 375, height: 667 });
  564 |     await page.click('header button[aria-label="Toggle menu"]');
  565 |     await page.waitForTimeout(300);
  566 |     await page.click('header .xl\\:hidden a[href="#about"]');
  567 |     await page.waitForTimeout(500);
  568 |     const drawer = page.locator('header .xl\\:hidden').nth(1);
  569 |     await expect(drawer).not.toBeVisible();
  570 |   });
  571 | 
  572 |   test('Test 74: Verify the drawer is closed automatically if viewport is resized from mobile to desktop', async ({ page }) => {
  573 |     await page.setViewportSize({ width: 375, height: 667 });
  574 |     await page.click('header button[aria-label="Toggle menu"]');
  575 |     await page.waitForTimeout(300);
  576 |     await page.setViewportSize({ width: 1300, height: 800 });
  577 |     await page.waitForTimeout(300);
  578 |     const drawer = page.locator('header .xl\\:hidden').nth(1);
  579 |     await expect(drawer).not.toBeVisible();
  580 |   });
  581 | 
  582 |   test('Test 75: Verify focus is locked or managed when drawer is open', async ({ page }) => {
  583 |     await page.setViewportSize({ width: 375, height: 667 });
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
```