# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 1: Feature Coverage (50 Tests) >> Test 39: Verify clicking the same FAQ header again closes the answer panel
- Location: tests\honeykidz.spec.js:309:3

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
    12 × locator resolved to <div class="bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-100 dark:border-slate-850 shadow-sm overflow-hidden">…</div>
       - unexpected value "visible"

```

```yaml
- button "What age groups do you accept?"
```

# Test source

```ts
  216 |     expect((await review.innerText()).length).toBeGreaterThan(0);
  217 |   });
  218 | 
  219 |   test('Test 27: Verify testimonial contains rating stars, review quote, avatar emoji, name, and role', async ({ page }) => {
  220 |     const tSection = page.locator('#testimonials');
  221 |     await expect(tSection.locator('.fill-honey').first()).toBeVisible();
  222 |     await expect(tSection.locator('blockquote')).toBeVisible();
  223 |     await expect(tSection.locator('text=Sarah Jenkins')).toBeVisible();
  224 |   });
  225 | 
  226 |   test('Test 28: Verify clicking the Next chevron slides to the second testimonial', async ({ page }) => {
  227 |     const firstText = await page.locator('#testimonials blockquote').innerText();
  228 |     await page.click('button[aria-label="Next Testimonial"]');
  229 |     await page.waitForTimeout(600); // Animation buffer
  230 |     const secondText = await page.locator('#testimonials blockquote').innerText();
  231 |     expect(firstText).not.toBe(secondText);
  232 |   });
  233 | 
  234 |   test('Test 29: Verify clicking the Prev chevron slides back to the previous testimonial', async ({ page }) => {
  235 |     const firstText = await page.locator('#testimonials blockquote').innerText();
  236 |     await page.click('button[aria-label="Next Testimonial"]');
  237 |     await page.waitForTimeout(600);
  238 |     await page.click('button[aria-label="Previous Testimonial"]');
  239 |     await page.waitForTimeout(600);
  240 |     const finalRectText = await page.locator('#testimonials blockquote').innerText();
  241 |     expect(firstText).toBe(finalRectText);
  242 |   });
  243 | 
  244 |   test('Test 30: Verify clicking a pagination dot changes the displayed testimonial to the corresponding index', async ({ page }) => {
  245 |     const firstText = await page.locator('#testimonials blockquote').innerText();
  246 |     await page.click('button[aria-label="Go to testimonial 2"]');
  247 |     await page.waitForTimeout(600);
  248 |     const secondText = await page.locator('#testimonials blockquote').innerText();
  249 |     expect(firstText).not.toBe(secondText);
  250 |   });
  251 | 
  252 |   // Feature 7: Enquiry/Admission Forms (5 tests)
  253 |   test('Test 31: Verify all 8 input fields are visible in the form', async ({ page }) => {
  254 |     const form = page.locator('#enquiry');
  255 |     await expect(form.locator('input[name="parentName"]')).toBeVisible();
  256 |     await expect(form.locator('input[name="childName"]')).toBeVisible();
  257 |     await expect(form.locator('input[name="childAge"]')).toBeVisible();
  258 |     await expect(form.locator('input[name="phone"]')).toBeVisible();
  259 |     await expect(form.locator('input[name="email"]')).toBeVisible();
  260 |     await expect(form.locator('select[name="program"]')).toBeVisible();
  261 |     await expect(form.locator('input[name="visitDate"]')).toBeVisible();
  262 |     await expect(form.locator('textarea[name="message"]')).toBeVisible();
  263 |   });
  264 | 
  265 |   test('Test 32: Verify select dropdown contains options for all 6 academic programs', async ({ page }) => {
  266 |     const select = page.locator('select[name="program"]');
  267 |     const options = await select.locator('option').evaluateAll(els => els.map(el => el.value));
  268 |     // Check program options are present
  269 |     expect(options.length).toBeGreaterThanOrEqual(6);
  270 |   });
  271 | 
  272 |   test('Test 33: Verify the form submit button is active', async ({ page }) => {
  273 |     const btn = page.locator('#enquiry button[type="submit"]');
  274 |     await expect(btn).toBeEnabled();
  275 |   });
  276 | 
  277 |   test('Test 34: Verify validation error messages appear when trying to submit an empty form', async ({ page }) => {
  278 |     await page.click('#enquiry button[type="submit"]');
  279 |     // Check if HTML5 validation prevents submission or if custom error text appears.
  280 |     const errText = page.locator('#enquiry .text-pinky');
  281 |     const errCount = await errText.count();
  282 |     expect(errCount).toBeGreaterThan(0);
  283 |   });
  284 | 
  285 |   test('Test 35: Verify typing text in input fields updates their values', async ({ page }) => {
  286 |     await page.fill('input[name="parentName"]', 'Test Parent');
  287 |     const val = await page.inputValue('input[name="parentName"]');
  288 |     expect(val).toBe('Test Parent');
  289 |   });
  290 | 
  291 |   // Feature 8: Accordion Functionality (FAQ) (5 tests)
  292 |   test('Test 36: Verify 6 FAQ question panels are rendered in the FAQ section', async ({ page }) => {
  293 |     const count = await page.locator('#faq button').count();
  294 |     expect(count).toBe(6);
  295 |   });
  296 | 
  297 |   test('Test 37: Verify answer contents are hidden by default', async ({ page }) => {
  298 |     // Answer text container should have height 0 or be hidden
  299 |     const ans = page.locator('#faq .overflow-hidden').first();
  300 |     await expect(ans).not.toBeVisible();
  301 |   });
  302 | 
  303 |   test('Test 38: Verify clicking an FAQ question header opens its answer panel', async ({ page }) => {
  304 |     await page.click('#faq button:has-text("accept")'); // English question keyword
  305 |     const ans = page.locator('#faq p:has-text("1.5 years")').first();
  306 |     await expect(ans).toBeVisible();
  307 |   });
  308 | 
  309 |   test('Test 39: Verify clicking the same FAQ header again closes the answer panel', async ({ page }) => {
  310 |     const button = page.locator('#faq button').first();
  311 |     await button.click(); // Open
  312 |     await page.waitForTimeout(300);
  313 |     await button.click(); // Close
  314 |     await page.waitForTimeout(300);
  315 |     const ans = page.locator('#faq .overflow-hidden').first();
> 316 |     await expect(ans).not.toBeVisible();
      |                           ^ Error: expect(locator).not.toBeVisible() failed
  317 |   });
  318 | 
  319 |   test('Test 40: Verify clicking a second FAQ header closes the previously opened FAQ', async ({ page }) => {
  320 |     const buttons = page.locator('#faq button');
  321 |     await buttons.nth(0).click(); // Open 1
  322 |     await page.waitForTimeout(300);
  323 |     await buttons.nth(1).click(); // Open 2
  324 |     await page.waitForTimeout(300);
  325 |     
  326 |     // FAQ 1 answer container should close
  327 |     const ans1 = page.locator('#faq .overflow-hidden').nth(0);
  328 |     await expect(ans1).not.toBeVisible();
  329 |   });
  330 | 
  331 |   // Feature 9: Light/Dark Theme Contrast (5 tests)
  332 |   test('Test 41: Verify dark mode button displays Sun icon when dark mode is enabled', async ({ page }) => {
  333 |     // Toggle theme
  334 |     await page.click('header button:has(svg.lucide-moon)');
  335 |     // Check if Sun icon is displayed
  336 |     await expect(page.locator('header svg.lucide-sun')).toBeVisible();
  337 |   });
  338 | 
  339 |   test('Test 42: Verify dark mode button displays Moon icon when light mode is enabled', async ({ page }) => {
  340 |     await expect(page.locator('header svg.lucide-moon')).toBeVisible();
  341 |   });
  342 | 
  343 |   test('Test 43: Verify clicking dark mode button adds .dark class to the html root', async ({ page }) => {
  344 |     await page.click('header button:has(svg.lucide-moon)');
  345 |     const hasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  346 |     expect(hasDark).toBe(true);
  347 |   });
  348 | 
  349 |   test('Test 44: Verify clicking dark mode button again removes .dark class', async ({ page }) => {
  350 |     await page.click('header button:has(svg.lucide-moon)'); // Dark
  351 |     await page.click('header button:has(svg.lucide-sun)');  // Light
  352 |     const hasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  353 |     expect(hasDark).toBe(false);
  354 |   });
  355 | 
  356 |   test('Test 45: Verify text colors adjust when theme changes', async ({ page }) => {
  357 |     const el = page.locator('main h1').first();
  358 |     const lightColor = await el.evaluate(e => getComputedStyle(e).color);
  359 |     await page.click('header button:has(svg.lucide-moon)'); // Switch to dark
  360 |     const darkColor = await el.evaluate(e => getComputedStyle(e).color);
  361 |     expect(lightColor).not.toBe(darkColor);
  362 |   });
  363 | 
  364 |   // Feature 10: Grid Responsiveness & Overflow (5 tests)
  365 |   test('Test 46: Verify grid structure of Programs section contains 3 columns on desktop', async ({ page }) => {
  366 |     const grid = page.locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first();
  367 |     // Verify it contains responsive grid classes like grid-cols-1 md:grid-cols-2 lg:grid-cols-3
  368 |     await expect(grid).toHaveClass(/lg:grid-cols-3|grid-cols-3/);
  369 |   });
  370 | 
  371 |   test('Test 47: Verify grid structure of Programs section wraps to 2 columns on tablets', async ({ page }) => {
  372 |     await page.setViewportSize({ width: 768, height: 1024 });
  373 |     const grid = page.locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first();
  374 |     await expect(grid).toHaveClass(/md:grid-cols-2/);
  375 |   });
  376 | 
  377 |   test('Test 48: Verify grid structure of Programs section stacks to 1 column on mobile', async ({ page }) => {
  378 |     await page.setViewportSize({ width: 375, height: 667 });
  379 |     const grid = page.locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first();
  380 |     await expect(grid).toHaveClass(/grid-cols-1/);
  381 |   });
  382 | 
  383 |   test('Test 49: Verify page content does not trigger horizontal scrollbars on desktop', async ({ page }) => {
  384 |     const overflow = await page.evaluate(() => {
  385 |       return document.documentElement.scrollWidth > window.innerWidth;
  386 |     });
  387 |     expect(overflow).toBe(false);
  388 |   });
  389 | 
  390 |   test('Test 50: Verify page content does not trigger horizontal scrollbars on mobile', async ({ page }) => {
  391 |     await page.setViewportSize({ width: 375, height: 667 });
  392 |     const overflow = await page.evaluate(() => {
  393 |       return document.documentElement.scrollWidth > window.innerWidth;
  394 |     });
  395 |     expect(overflow).toBe(false);
  396 |   });
  397 | 
  398 | });
  399 | 
  400 | test.describe('Tier 2: Boundary & Edge Cases (50 Tests)', () => {
  401 |   
  402 |   // Feature 1: Colors (51-55)
  403 |   test('Test 51: Verify brand colors maintain contrast ratios above 4.5:1 against light background (EXPECTED TO FAIL)', async ({ page }) => {
  404 |     // Honey Yellow #FFC107 against light gray #FAFAFA. 
  405 |     // Contrast is ~1.4:1, which is a bug in the baseline site and is expected to fail!
  406 |     const contrast = getContrastRatio('rgb(255, 193, 7)', 'rgb(250, 250, 250)');
  407 |     expect(contrast).toBeGreaterThanOrEqual(4.5);
  408 |   });
  409 | 
  410 |   test('Test 52: Verify brand colors maintain contrast ratios above 4.5:1 against dark background', async ({ page }) => {
  411 |     // Honey Yellow #FFC107 against dark slate #0F172A. Contrast is ~9.5:1, which is > 4.5
  412 |     const contrast = getContrastRatio('rgb(255, 193, 7)', 'rgb(15, 23, 42)');
  413 |     expect(contrast).toBeGreaterThanOrEqual(4.5);
  414 |   });
  415 | 
  416 |   test('Test 53: Verify color styles are not overridden by local inline style color tags', async ({ page }) => {
```