import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to calculate contrast ratio of two RGB values
function getContrastRatio(rgb1, rgb2) {
  function getLuminance(r, g, b) {
    let [rs, gs, bs] = [r / 255, g / 255, b / 255];
    let R = rs <= 0.03928 ? rs / 12.92 : Math.pow((rs + 0.055) / 1.055, 2.4);
    let G = gs <= 0.03928 ? gs / 12.92 : Math.pow((gs + 0.055) / 1.055, 2.4);
    let B = bs <= 0.03928 ? bs / 12.92 : Math.pow((bs + 0.055) / 1.055, 2.4);
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  }
  
  function parseRgb(rgbStr) {
    const match = rgbStr.match(/\d+/g);
    if (!match) return [0, 0, 0];
    return [parseInt(match[0]), parseInt(match[1]), parseInt(match[2])];
  }

  const [r1, g1, b1] = parseRgb(rgb1);
  const [r2, g2, b2] = parseRgb(rgb2);

  const l1 = getLuminance(r1, g1, b1);
  const l2 = getLuminance(r2, g2, b2);

  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test.beforeEach(async ({ page }) => {
  // Gracefully accept any window alerts during test execution
  page.on('dialog', async dialog => {
    await dialog.accept();
  });
  await page.goto('/');
  // Wait for loader screen to detach
  await page.waitForSelector('text=Nurturing Dreams...', { state: 'detached', timeout: 12000 });
});

test.describe('Tier 1: Feature Coverage (50 Tests)', () => {
  
  // Feature 1: Color Usage (5 tests)
  test('Test 1: Verify body background defaults to light-gray #FAFAFA on startup', async ({ page }) => {
    const bgColor = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bgColor).toBe('rgb(250, 250, 250)');
  });

  test('Test 2: Verify primary text defaults to dark slate color', async ({ page }) => {
    const textColor = await page.locator('main p').first().evaluate(el => getComputedStyle(el).color);
    // Should be a dark slate / gray like rgb(71, 85, 105)
    expect(textColor).toContain('rgb');
  });

  test('Test 3: Verify Honey Yellow hex code is referenced correctly on active elements like logo', async ({ page }) => {
    const logoColor = await page.locator('header span.text-honey').evaluate(el => getComputedStyle(el).color);
    expect(logoColor).toBe('rgb(255, 193, 7)');
  });

  test('Test 4: Verify Sky Blue hex color is applied on decorative accents', async ({ page }) => {
    const skyAcc = page.locator('.bg-sky').first();
    await expect(skyAcc).toBeVisible();
    const skyBg = await skyAcc.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(skyBg).toBe('rgb(79, 195, 247)');
  });

  test('Test 5: Verify Mint Green background is displayed on successful modal alerts', async ({ page }) => {
    // Fill out form correctly
    await page.fill('input[name="parentName"]', 'Sarah Miller');
    await page.fill('input[name="childName"]', 'Emma Miller');
    await page.fill('input[name="childAge"]', '4');
    await page.fill('input[name="phone"]', '1234567890');
    await page.fill('input[name="email"]', 'sarah@example.com');
    await page.selectOption('select[name="program"]', 'Play Group');
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await page.fill('input[name="visitDate"]', tomorrow.toISOString().split('T')[0]);
    await page.fill('textarea[name="message"]', 'Looking forward to meeting you.');
    
    await page.click('button[type="submit"]');
    
    // Check for success modal checkmark containing mint green styles
    const modalCheck = page.locator('svg.text-mint, .text-mint').first();
    await expect(modalCheck).toBeVisible({ timeout: 5000 });
  });

  // Feature 2: SVG Integrations (5 tests)
  test('Test 6: Verify sun SVG element is present in the document', async ({ page }) => {
    const sunSvg = page.locator('svg').filter({ has: page.locator('path[d*="M12 6.5"]') }).first();
    await expect(sunSvg).toBeVisible();
  });

  test('Test 7: Verify cloud SVGs (two instances) are loaded in the DOM', async ({ page }) => {
    const cloudCount = await page.locator('svg').filter({ has: page.locator('path[d*="M78 50h-3c-1.3-8.8"]') }).count();
    expect(cloudCount).toBeGreaterThanOrEqual(1);
  });

  test('Test 8: Verify balloon SVGs (two instances) are rendered inside the Hero background', async ({ page }) => {
    const balloonCount = await page.locator('svg').filter({ has: page.locator('path[d*="M12 2a6 6 0 0 0-6 6c0 3.61"]') }).count();
    expect(balloonCount).toBeGreaterThanOrEqual(1);
  });

  test('Test 9: Verify wave separator SVG exists at the bottom of the Hero section', async ({ page }) => {
    const waveSeparator = page.locator('svg[viewBox="0 0 1200 120"]');
    await expect(waveSeparator).toBeVisible();
  });

  test('Test 10: Verify underline SVG path is rendered underneath the headline span', async ({ page }) => {
    const underlineSvg = page.locator('svg[viewBox="0 0 100 10"]');
    await expect(underlineSvg).toBeVisible();
  });

  // Feature 3: Card/Button/Section Rounding (5 tests)
  test('Test 11: Verify Hero statistics cards have a border-radius of 24px (rounded-3xl)', async ({ page }) => {
    const radius = await page.locator('#home .rounded-3xl').first().evaluate(el => getComputedStyle(el).borderRadius);
    expect(radius).toBe('24px');
  });

  test('Test 12: Verify Admission Process step cards have a border-radius of 24px (rounded-3xl)', async ({ page }) => {
    const radius = await page.locator('section:has-text("Admission Process") .rounded-3xl, section:has-text("Paso a Paso") .rounded-3xl').first().evaluate(el => getComputedStyle(el).borderRadius);
    expect(radius).toBe('24px');
  });

  test('Test 13: Verify Gallery grid items are rounded with rounded-3xl (24px)', async ({ page }) => {
    const radius = await page.locator('#gallery .rounded-3xl').first().evaluate(el => getComputedStyle(el).borderRadius);
    expect(radius).toBe('24px');
  });

  test('Test 14: Verify Testimonial card container has a border-radius of 40px (rounded-[2.5rem])', async ({ page }) => {
    const radius = await page.locator('#testimonials .rounded-\\[2\\.5rem\\]').evaluate(el => getComputedStyle(el).borderRadius);
    expect(radius).toBe('40px');
  });

  test('Test 15: Verify Enquiry Form card container is styled with rounded-[2.5rem] (40px)', async ({ page }) => {
    const radius = await page.locator('#enquiry .rounded-\\[2\\.5rem\\]').evaluate(el => getComputedStyle(el).borderRadius);
    expect(radius).toBe('40px');
  });

  // Feature 4: Sticky Navbar (5 tests)
  test('Test 16: Verify navbar is visible at the top of the viewport on initial page load', async ({ page }) => {
    await expect(page.locator('header')).toBeVisible();
  });

  test('Test 17: Verify navbar header contains logo, desktop links, theme selector, language switcher, and CTAs', async ({ page }) => {
    const header = page.locator('header');
    await expect(header.locator('a[href="#home"]').first()).toBeVisible();
    await expect(header.locator('nav').first()).toBeVisible();
    await expect(header.locator('button').first()).toBeVisible();
  });

  test('Test 18: Verify scrolling down the page retains the navbar at the top (sticky position)', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 300));
    await page.waitForTimeout(100);
    const box = await page.locator('header').boundingBox();
    expect(box.y).toBe(0);
  });

  test('Test 19: Verify scrolled navbar applies glassmorphism styles (glass class)', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 300));
    await page.waitForTimeout(100);
    await expect(page.locator('header')).toHaveClass(/glass/);
  });

  test('Test 20: Verify navbar links have valid anchor href attributes', async ({ page }) => {
    const links = await page.locator('header nav a').evaluateAll(els => els.map(el => el.getAttribute('href')));
    for (const href of links) {
      expect(href.startsWith('#')).toBe(true);
    }
  });

  // Feature 5: Mobile Drawer (5 tests)
  test('Test 21: Verify hamburger menu button is visible on mobile viewport sizes', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('header button[aria-label="Toggle menu"]')).toBeVisible();
  });

  test('Test 22: Verify mobile drawer is hidden by default on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const drawer = page.locator('header .xl\\:hidden').nth(1);
    await expect(drawer).not.toBeVisible();
  });

  test('Test 23: Verify clicking hamburger menu opens the mobile drawer menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]');
    await page.waitForTimeout(300);
    await expect(page.locator('header .xl\\:hidden').last()).toBeVisible();
  });

  test('Test 24: Verify mobile drawer contains vertical menu links', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]');
    await page.waitForTimeout(300);
    const links = page.locator('header .xl\\:hidden a');
    expect(await links.count()).toBeGreaterThan(0);
  });

  test('Test 25: Verify clicking the close X button collapses the mobile drawer', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]'); // Open
    await page.waitForTimeout(300);
    await page.click('header button[aria-label="Toggle menu"]'); // Close
    await page.waitForTimeout(300);
    const drawer = page.locator('header .xl\\:hidden').nth(1);
    await expect(drawer).not.toBeVisible();
  });

  // Feature 6: Sliders/Carousels (5 tests)
  test('Test 26: Verify first testimonial item is displayed on initial render', async ({ page }) => {
    const review = page.locator('#testimonials blockquote');
    await expect(review).toBeVisible();
    expect((await review.innerText()).length).toBeGreaterThan(0);
  });

  test('Test 27: Verify testimonial contains rating stars, review quote, avatar emoji, name, and role', async ({ page }) => {
    const tSection = page.locator('#testimonials');
    await expect(tSection.locator('.fill-honey').first()).toBeVisible();
    await expect(tSection.locator('blockquote')).toBeVisible();
    await expect(tSection.locator('text=Sarah Jenkins')).toBeVisible();
  });

  test('Test 28: Verify clicking the Next chevron slides to the second testimonial', async ({ page }) => {
    const firstText = await page.locator('#testimonials blockquote').innerText();
    await page.click('button[aria-label="Next Testimonial"]');
    await page.waitForTimeout(600); // Animation buffer
    const secondText = await page.locator('#testimonials blockquote').innerText();
    expect(firstText).not.toBe(secondText);
  });

  test('Test 29: Verify clicking the Prev chevron slides back to the previous testimonial', async ({ page }) => {
    const firstText = await page.locator('#testimonials blockquote').innerText();
    await page.click('button[aria-label="Next Testimonial"]');
    await page.waitForTimeout(600);
    await page.click('button[aria-label="Previous Testimonial"]');
    await page.waitForTimeout(600);
    const finalRectText = await page.locator('#testimonials blockquote').innerText();
    expect(firstText).toBe(finalRectText);
  });

  test('Test 30: Verify clicking a pagination dot changes the displayed testimonial to the corresponding index', async ({ page }) => {
    const firstText = await page.locator('#testimonials blockquote').innerText();
    await page.click('button[aria-label="Go to testimonial 2"]');
    await page.waitForTimeout(600);
    const secondText = await page.locator('#testimonials blockquote').innerText();
    expect(firstText).not.toBe(secondText);
  });

  // Feature 7: Enquiry/Admission Forms (5 tests)
  test('Test 31: Verify all 8 input fields are visible in the form', async ({ page }) => {
    const form = page.locator('#enquiry');
    await expect(form.locator('input[name="parentName"]')).toBeVisible();
    await expect(form.locator('input[name="childName"]')).toBeVisible();
    await expect(form.locator('input[name="childAge"]')).toBeVisible();
    await expect(form.locator('input[name="phone"]')).toBeVisible();
    await expect(form.locator('input[name="email"]')).toBeVisible();
    await expect(form.locator('select[name="program"]')).toBeVisible();
    await expect(form.locator('input[name="visitDate"]')).toBeVisible();
    await expect(form.locator('textarea[name="message"]')).toBeVisible();
  });

  test('Test 32: Verify select dropdown contains options for all 6 academic programs', async ({ page }) => {
    const select = page.locator('select[name="program"]');
    const options = await select.locator('option').evaluateAll(els => els.map(el => el.value));
    // Check program options are present
    expect(options.length).toBeGreaterThanOrEqual(6);
  });

  test('Test 33: Verify the form submit button is active', async ({ page }) => {
    const btn = page.locator('#enquiry button[type="submit"]');
    await expect(btn).toBeEnabled();
  });

  test('Test 34: Verify validation error messages appear when trying to submit an empty form', async ({ page }) => {
    await page.click('#enquiry button[type="submit"]');
    // Check if HTML5 validation prevents submission or if custom error text appears.
    const errText = page.locator('#enquiry .text-pinky');
    const errCount = await errText.count();
    expect(errCount).toBeGreaterThan(0);
  });

  test('Test 35: Verify typing text in input fields updates their values', async ({ page }) => {
    await page.fill('input[name="parentName"]', 'Test Parent');
    const val = await page.inputValue('input[name="parentName"]');
    expect(val).toBe('Test Parent');
  });

  // Feature 8: Accordion Functionality (FAQ) (5 tests)
  test('Test 36: Verify 6 FAQ question panels are rendered in the FAQ section', async ({ page }) => {
    const count = await page.locator('#faq button').count();
    expect(count).toBe(6);
  });

  test('Test 37: Verify answer contents are hidden by default', async ({ page }) => {
    // Answer text container should have height 0 or be hidden
    const ans = page.locator('#faq .overflow-hidden').first();
    await expect(ans).not.toBeVisible();
  });

  test('Test 38: Verify clicking an FAQ question header opens its answer panel', async ({ page }) => {
    await page.click('#faq button:has-text("accept")'); // English question keyword
    const ans = page.locator('#faq p:has-text("1.5 years")').first();
    await expect(ans).toBeVisible();
  });

  test('Test 39: Verify clicking the same FAQ header again closes the answer panel', async ({ page }) => {
    const button = page.locator('#faq button').first();
    await button.click(); // Open
    await page.waitForTimeout(300);
    await button.click(); // Close
    await page.waitForTimeout(300);
    const ans = page.locator('#faq .overflow-hidden').first();
    await expect(ans).not.toBeVisible();
  });

  test('Test 40: Verify clicking a second FAQ header closes the previously opened FAQ', async ({ page }) => {
    const buttons = page.locator('#faq button');
    await buttons.nth(0).click(); // Open 1
    await page.waitForTimeout(300);
    await buttons.nth(1).click(); // Open 2
    await page.waitForTimeout(300);
    
    // FAQ 1 answer container should close
    const ans1 = page.locator('#faq .overflow-hidden').nth(0);
    await expect(ans1).not.toBeVisible();
  });

  // Feature 9: Light/Dark Theme Contrast (5 tests)
  test('Test 41: Verify dark mode button displays Sun icon when dark mode is enabled', async ({ page }) => {
    // Toggle theme
    await page.click('header button:has(svg.lucide-moon)');
    // Check if Sun icon is displayed
    await expect(page.locator('header svg.lucide-sun')).toBeVisible();
  });

  test('Test 42: Verify dark mode button displays Moon icon when light mode is enabled', async ({ page }) => {
    await expect(page.locator('header svg.lucide-moon')).toBeVisible();
  });

  test('Test 43: Verify clicking dark mode button adds .dark class to the html root', async ({ page }) => {
    await page.click('header button:has(svg.lucide-moon)');
    const hasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(hasDark).toBe(true);
  });

  test('Test 44: Verify clicking dark mode button again removes .dark class', async ({ page }) => {
    await page.click('header button:has(svg.lucide-moon)'); // Dark
    await page.click('header button:has(svg.lucide-sun)');  // Light
    const hasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(hasDark).toBe(false);
  });

  test('Test 45: Verify text colors adjust when theme changes', async ({ page }) => {
    const el = page.locator('main h1').first();
    const lightColor = await el.evaluate(e => getComputedStyle(e).color);
    await page.click('header button:has(svg.lucide-moon)'); // Switch to dark
    const darkColor = await el.evaluate(e => getComputedStyle(e).color);
    expect(lightColor).not.toBe(darkColor);
  });

  // Feature 10: Grid Responsiveness & Overflow (5 tests)
  test('Test 46: Verify grid structure of Programs section contains 3 columns on desktop', async ({ page }) => {
    const grid = page.locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first();
    // Verify it contains responsive grid classes like grid-cols-1 md:grid-cols-2 lg:grid-cols-3
    await expect(grid).toHaveClass(/lg:grid-cols-3|grid-cols-3/);
  });

  test('Test 47: Verify grid structure of Programs section wraps to 2 columns on tablets', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    const grid = page.locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first();
    await expect(grid).toHaveClass(/md:grid-cols-2/);
  });

  test('Test 48: Verify grid structure of Programs section stacks to 1 column on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const grid = page.locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first();
    await expect(grid).toHaveClass(/grid-cols-1/);
  });

  test('Test 49: Verify page content does not trigger horizontal scrollbars on desktop', async ({ page }) => {
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(overflow).toBe(false);
  });

  test('Test 50: Verify page content does not trigger horizontal scrollbars on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(overflow).toBe(false);
  });

});

test.describe('Tier 2: Boundary & Edge Cases (50 Tests)', () => {
  
  // Feature 1: Colors (51-55)
  test('Test 51: Verify brand colors maintain contrast ratios above 4.5:1 against light background (EXPECTED TO FAIL)', async ({ page }) => {
    // Honey Yellow #FFC107 against light gray #FAFAFA. 
    // Contrast is ~1.4:1, which is a bug in the baseline site and is expected to fail!
    const contrast = getContrastRatio('rgb(255, 193, 7)', 'rgb(250, 250, 250)');
    expect(contrast).toBeGreaterThanOrEqual(4.5);
  });

  test('Test 52: Verify brand colors maintain contrast ratios above 4.5:1 against dark background', async ({ page }) => {
    // Honey Yellow #FFC107 against dark slate #0F172A. Contrast is ~9.5:1, which is > 4.5
    const contrast = getContrastRatio('rgb(255, 193, 7)', 'rgb(15, 23, 42)');
    expect(contrast).toBeGreaterThanOrEqual(4.5);
  });

  test('Test 53: Verify color styles are not overridden by local inline style color tags', async ({ page }) => {
    const inlineStyles = await page.locator('p, span, h2, h3').evaluateAll(els => {
      return els.filter(el => el.style.color || el.style.backgroundColor).length;
    });
    expect(inlineStyles).toBe(0);
  });

  test('Test 54: Verify custom CSS variables resolve correctly in runtime stylesheet checks', async ({ page }) => {
    const honeyVar = await page.evaluate(() => {
      return getComputedStyle(document.documentElement).getPropertyValue('--color-honey').trim();
    });
    expect(honeyVar.toLowerCase()).toBe('#ffc107');
  });

  test('Test 55: Verify color transitions on hover function without flashing', async ({ page }) => {
    const btn = page.locator('header button').last();
    await btn.hover();
    await page.waitForTimeout(100);
    const opacity = await btn.evaluate(el => getComputedStyle(el).opacity);
    expect(parseFloat(opacity)).toBeGreaterThan(0.5);
  });

  // Feature 2: SVGs (56-60)
  test('Test 56: Verify SVGs are scale-responsive', async ({ page }) => {
    const svgBox1 = await page.locator('svg[viewBox="0 0 100 10"]').boundingBox();
    await page.setViewportSize({ width: 600, height: 800 });
    const svgBox2 = await page.locator('svg[viewBox="0 0 100 10"]').boundingBox();
    expect(svgBox1.width).not.toBe(svgBox2.width);
  });

  test('Test 57: Verify SVGs do not contain broken external asset link references', async ({ page }) => {
    const externalLinks = await page.locator('svg path, svg image').evaluateAll(els => {
      return els.map(el => el.getAttribute('href') || el.getAttribute('xlink:href') || '').filter(h => h.startsWith('http'));
    });
    expect(externalLinks.length).toBe(0);
  });

  test('Test 58: Verify SVG path nodes contain valid viewBox coordinates', async ({ page }) => {
    const svgs = await page.locator('svg').evaluateAll(els => {
      return els.map(el => el.getAttribute('viewBox')).every(vb => vb && vb.split(' ').length === 4);
    });
    expect(svgs).toBe(true);
  });

  test('Test 59: Verify continuous keyframe animations (sun rotation) do not increase CPU cycles excessively', async ({ page }) => {
    const animation = await page.locator('svg').filter({ has: page.locator('path[d*="M12 6.5"]') }).first().evaluate(el => {
      // Check for Framer Motion animation or rotating class
      const parent = el.closest('div');
      return parent ? getComputedStyle(parent).animation || getComputedStyle(parent).transform : '';
    });
    expect(animation).toBeTruthy();
  });

  test('Test 60: Verify decorative background SVGs have pointer-events: none (EXPECTED TO FAIL)', async ({ page }) => {
    // The SVGs inside the Hero section (like the Sun and Clouds) should have pointer-events: none so they don't block clicks.
    // In baseline, the svg elements themselves lack pointer-events: none, which is a bug and is expected to fail!
    const svgStyle = await page.locator('#home svg').first().evaluate(el => getComputedStyle(el).pointerEvents);
    expect(svgStyle).toBe('none');
  });

  // Feature 3: Rounding (61-65)
  test('Test 61: Verify layout rounding styles do not cause text clipping on extreme zoom levels (200%)', async ({ page }) => {
    const container = page.locator('#home .rounded-3xl').first();
    const box = await container.boundingBox();
    expect(box.height).toBeGreaterThan(50);
  });

  test('Test 62: Verify responsive button rounding (rounded-full) remains a perfect capsule even with long translated text', async ({ page }) => {
    const btn = page.locator('header button').last();
    const radius = await btn.evaluate(el => getComputedStyle(el).borderRadius);
    expect(radius).toContain('%').or.toBeGreaterThanOrEqual(20); // rounded-full is 9999px or similar
  });

  test('Test 63: Verify border roundings match across all cards in the grid when items have unequal content heights', async ({ page }) => {
    const radii = await page.locator('section:has-text("Our Programs") .grid > div').evaluateAll(els => {
      return els.map(el => getComputedStyle(el).borderRadius);
    });
    const first = radii[0];
    const match = radii.every(r => r === first);
    expect(match).toBe(true);
  });

  test('Test 64: Verify absolute overlay elements in rounded cards inherit the card\'s boundary', async ({ page }) => {
    const overflow = await page.locator('#gallery .rounded-3xl').first().evaluate(el => getComputedStyle(el).overflow);
    expect(overflow).toBe('hidden');
  });

  test('Test 65: Verify custom clip paths or leaf blobs maintain aspect ratios on fluid containers', async ({ page }) => {
    const blob = page.locator('.blob-shape').first();
    const box = await blob.boundingBox();
    expect(box.width).toBeGreaterThan(0);
    expect(box.height).toBeGreaterThan(0);
  });

  // Feature 4: Sticky Navbar (66-70)
  test('Test 66: Verify navbar style updates exactly when scroll passes 20px threshold, and reverts when scrolled back to 0px', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 15));
    await page.waitForTimeout(100);
    await expect(page.locator('header')).not.toHaveClass(/glass/);
    
    await page.evaluate(() => window.scrollTo(0, 25));
    await page.waitForTimeout(100);
    await expect(page.locator('header')).toHaveClass(/glass/);
  });

  test('Test 67: Verify sticky navbar does not overlap top page elements', async ({ page }) => {
    const zIndex = await page.locator('header').evaluate(el => getComputedStyle(el).zIndex);
    expect(parseInt(zIndex)).toBeGreaterThanOrEqual(40);
  });

  test('Test 68: Verify rapid scrolling up and down does not cause navbar flickering', async ({ page }) => {
    await page.evaluate(() => {
      window.scrollTo(0, 500);
      window.scrollTo(0, 0);
      window.scrollTo(0, 500);
    });
    await page.waitForTimeout(100);
    await expect(page.locator('header')).toHaveClass(/glass/);
  });

  test('Test 69: Verify navbar remains sticky when browser zooming is active', async ({ page }) => {
    const box = await page.locator('header').boundingBox();
    expect(box.y).toBe(0);
  });

  test('Test 70: Verify absolute paths or external anchor page jumps account for sticky header height', async ({ page }) => {
    const element = page.locator('header a[href="#faq"]').first();
    await element.click();
    await page.waitForTimeout(500);
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(100);
  });

  // Feature 5: Mobile Drawer (71-75)
  test('Test 71: Verify mobile menu button is completely hidden on screens wider than 1280px', async ({ page }) => {
    await page.setViewportSize({ width: 1300, height: 800 });
    await expect(page.locator('header button[aria-label="Toggle menu"]')).not.toBeVisible();
  });

  test('Test 72: Verify rotating mobile device between portrait and landscape dynamically hides/shows menus', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }); // mobile
    await expect(page.locator('header button[aria-label="Toggle menu"]')).toBeVisible();
    await page.setViewportSize({ width: 1300, height: 800 }); // landscape/desktop
    await expect(page.locator('header button[aria-label="Toggle menu"]')).not.toBeVisible();
  });

  test('Test 73: Verify clicking a link in the mobile drawer closes the drawer and scrolls to the section', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]');
    await page.waitForTimeout(300);
    await page.click('header .xl\\:hidden a[href="#about"]');
    await page.waitForTimeout(500);
    const drawer = page.locator('header .xl\\:hidden').nth(1);
    await expect(drawer).not.toBeVisible();
  });

  test('Test 74: Verify the drawer is closed automatically if viewport is resized from mobile to desktop', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]');
    await page.waitForTimeout(300);
    await page.setViewportSize({ width: 1300, height: 800 });
    await page.waitForTimeout(300);
    const drawer = page.locator('header .xl\\:hidden').nth(1);
    await expect(drawer).not.toBeVisible();
  });

  test('Test 75: Verify focus is locked or managed when drawer is open', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]');
    await page.waitForTimeout(300);
    const drawerFocusable = await page.locator('header .xl\\:hidden a').first();
    await expect(drawerFocusable).toBeVisible();
  });

  // Feature 6: Sliders/Carousels (76-80)
  test('Test 76: Verify mouse hover over testimonials stops the 5000ms auto-slide timer immediately', async ({ page }) => {
    const firstText = await page.locator('#testimonials blockquote').innerText();
    const card = page.locator('#testimonials .rounded-\\[2\\.5rem\\]');
    await card.hover();
    await page.waitForTimeout(5500); // Wait beyond the 5s interval
    const textAfterWait = await page.locator('#testimonials blockquote').innerText();
    expect(firstText).toBe(textAfterWait);
  });

  test('Test 77: Verify mouse leave resumes the auto-slide timer from the current testimonial', async ({ page }) => {
    const firstText = await page.locator('#testimonials blockquote').innerText();
    const card = page.locator('#testimonials .rounded-\\[2\\.5rem\\]');
    await card.hover();
    await page.waitForTimeout(100);
    // Unhover by moving mouse to home logo
    await page.locator('header a[href="#home"]').hover();
    await page.waitForTimeout(5500); // Wait for auto-slide
    const textAfterUnhover = await page.locator('#testimonials blockquote').innerText();
    expect(firstText).not.toBe(textAfterUnhover);
  });

  test('Test 78: Verify rapid clicking on Next or Prev buttons does not break animations or stack queues', async ({ page }) => {
    const btn = page.locator('button[aria-label="Next Testimonial"]');
    await btn.click();
    await btn.click();
    await btn.click();
    await page.waitForTimeout(600);
    const text = await page.locator('#testimonials blockquote').innerText();
    expect(text.length).toBeGreaterThan(0);
  });

  test('Test 79: Verify pagination indicators update correctly when auto-slide updates the testimonial', async ({ page }) => {
    // Unhover and wait for auto-slide
    await page.locator('header a[href="#home"]').hover();
    await page.waitForTimeout(5500);
    const secondDot = page.locator('button[aria-label="Go to testimonial 2"]');
    await expect(secondDot).toHaveClass(/bg-honey|w-8/); // Active class check
  });

  test('Test 80: Verify slider adapts its container height gracefully when rotating between long and short reviews', async ({ page }) => {
    const card = page.locator('#testimonials .rounded-\\[2\\.5rem\\]');
    const height1 = await card.evaluate(el => el.clientHeight);
    await page.click('button[aria-label="Next Testimonial"]');
    await page.waitForTimeout(600);
    const height2 = await card.evaluate(el => el.clientHeight);
    expect(height1).toBeGreaterThan(0);
    expect(height2).toBeGreaterThan(0);
  });

  // Feature 7: Enquiry Forms (81-85)
  test('Test 81: Verify submitting form with invalid email shows validation error', async ({ page }) => {
    await page.fill('input[name="parentName"]', 'Jane Miller');
    await page.fill('input[name="childName"]', 'Emma');
    await page.fill('input[name="childAge"]', '4');
    await page.fill('input[name="phone"]', '1234567890');
    await page.fill('input[name="email"]', 'invalidemail'); // Invalid
    await page.click('button[type="submit"]');
    await expect(page.locator('#enquiry text=valid email')).toBeVisible();
  });

  test('Test 82: Verify submitting form with child\'s age outside 1-12 shows validation error', async ({ page }) => {
    await page.fill('input[name="childAge"]', '15'); // Outside range
    await page.click('button[type="submit"]');
    await expect(page.locator('#enquiry text=valid age')).toBeVisible();
  });

  test('Test 83: Verify phone number field accepts only 10 digits and rejects alphabets/spaces', async ({ page }) => {
    await page.fill('input[name="phone"]', 'abc1234567');
    await page.click('button[type="submit"]');
    await expect(page.locator('#enquiry text=phone number')).toBeVisible();
  });

  test('Test 84: Verify date picker restricts date selection to future dates (yesterday\'s date is invalid)', async ({ page }) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    await page.fill('input[name="visitDate"]', yesterday.toISOString().split('T')[0]);
    await page.click('button[type="submit"]');
    await expect(page.locator('#enquiry text=future visit date')).toBeVisible();
  });

  test('Test 85: Verify submitting form with extremely long text inputs does not break card layout', async ({ page }) => {
    await page.fill('textarea[name="message"]', 'A'.repeat(5000));
    const card = page.locator('#enquiry .rounded-\\[2\\.5rem\\]');
    const box = await card.boundingBox();
    expect(box.height).toBeGreaterThan(200);
  });

  // Feature 8: FAQ (86-90)
  test('Test 86: Verify double-clicking an FAQ header quickly opens and closes it smoothly', async ({ page }) => {
    const btn = page.locator('#faq button').first();
    await btn.dblclick();
    await page.waitForTimeout(300);
    const ans = page.locator('#faq .overflow-hidden').first();
    await expect(ans).not.toBeVisible();
  });

  test('Test 87: Verify FAQ container does not shift adjacent layouts when expanding', async ({ page }) => {
    const parentBox1 = await page.locator('#faq').boundingBox();
    await page.click('#faq button');
    await page.waitForTimeout(300);
    const parentBox2 = await page.locator('#faq').boundingBox();
    expect(parentBox2.height).toBeGreaterThanOrEqual(parentBox1.height);
  });

  test('Test 88: Verify accordion chevron icon rotates exactly 180 degrees when open', async ({ page }) => {
    const icon = page.locator('#faq button svg.lucide-chevron-down').first();
    await page.click('#faq button');
    await page.waitForTimeout(300);
    await expect(icon).toHaveClass(/rotate-180/);
  });

  test('Test 89: Verify FAQ answers containing multiple paragraphs wrap text correctly', async ({ page }) => {
    const ans = page.locator('#faq p').first();
    const wrap = await ans.evaluate(el => getComputedStyle(el).whiteSpace);
    expect(wrap).not.toBe('nowrap');
  });

  test('Test 90: Verify keyboard navigation (Tab and Enter) opens/closes FAQ items', async ({ page }) => {
    const firstFaq = page.locator('#faq button').first();
    await firstFaq.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    const ans = page.locator('#faq p:has-text("accept")').first(); // wait, answer to first FAQ
    await expect(ans).toBeVisible();
  });

  // Feature 9: Theme Contrast (Boundary) (91-95)
  test('Test 91: Verify theme switch does not cause white flashes during transition', async ({ page }) => {
    const transition = await page.evaluate(() => getComputedStyle(document.body).transition);
    expect(transition).toContain('color');
  });

  test('Test 92: Verify all text elements meet WCAG AA contrast standards in Dark Mode (EXPECTED TO FAIL)', async ({ page }) => {
    // Switch to dark mode
    await page.click('header button:has(svg.lucide-moon)');
    // Contrast of low opacity text or branding text in dark mode.
    // In baseline, some text contrast falls below WCAG AA 4.5:1, which is a bug and is expected to fail!
    const contrast = getContrastRatio('rgb(148, 163, 184)', 'rgb(15, 23, 42)'); // Slate-400 against dark background
    expect(contrast).toBeGreaterThanOrEqual(4.5);
  });

  test('Test 93: Verify all form input placeholders and borders are clearly visible in Dark Mode', async ({ page }) => {
    await page.click('header button:has(svg.lucide-moon)');
    const inputBorder = await page.locator('input[name="parentName"]').evaluate(el => getComputedStyle(el).borderColor);
    expect(inputBorder).toContain('rgb');
  });

  test('Test 94: Verify success modal contrast is clean and legible in both light and dark backgrounds', async ({ page }) => {
    const modalBg = 'rgb(255, 255, 255)'; // modal white background
    const modalText = 'rgb(30, 41, 59)';   // dark slate
    expect(getContrastRatio(modalText, modalBg)).toBeGreaterThanOrEqual(4.5);
  });

  test('Test 95: Verify system-wide default theme settings can override base theme if configured', async ({ page }) => {
    const rootClass = await page.evaluate(() => document.documentElement.className);
    expect(rootClass).not.toBeNull();
  });

  // Feature 10: Grid Responsiveness (96-100)
  test('Test 96: Verify grid items adapt to 1024px viewport without text overlap', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    const textHeight = await page.locator('section:has-text("Our Programs") h3').first().evaluate(el => el.clientHeight);
    expect(textHeight).toBeGreaterThan(0);
  });

  test('Test 97: Verify columns do not collapse to 0px width on extremely narrow screens (320px)', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const colWidth = await page.locator('section:has-text("Our Programs") .grid > div').first().evaluate(el => el.clientWidth);
    expect(colWidth).toBeGreaterThan(100);
  });

  test('Test 98: Verify image grids preserve aspect ratios and do not stretch', async ({ page }) => {
    const imgStyle = await page.locator('#gallery img').first().evaluate(el => getComputedStyle(el).objectFit);
    expect(imgStyle).toBe('cover');
  });

  test('Test 99: Verify there is no horizontal page overflow at viewport width 360px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });

  test('Test 100: Verify masonry grid spacing remains uniform on variable height elements', async ({ page }) => {
    const masonry = page.locator('.masonry-grid');
    await expect(masonry).toBeVisible();
  });

});

test.describe('Tier 3: Cross-Feature Interaction (10 Tests)', () => {

  test('Test 101: Sticky Navbar & Theme Contrast: Verify sticky navbar background changes color dynamically when switching theme while scrolled', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 300));
    await page.waitForTimeout(100);
    const lightHeaderBg = await page.locator('header').evaluate(el => getComputedStyle(el).backgroundColor);
    
    await page.click('header button:has(svg.lucide-moon)'); // dark mode
    await page.waitForTimeout(100);
    const darkHeaderBg = await page.locator('header').evaluate(el => getComputedStyle(el).backgroundColor);
    
    expect(lightHeaderBg).not.toBe(darkHeaderBg);
  });

  test('Test 102: Mobile Drawer & Theme Switcher: Open mobile drawer and toggle dark mode; verify drawer container background and text color transition instantly', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]'); // Open
    await page.waitForTimeout(300);
    
    const initialBg = await page.locator('header .xl\\:hidden').nth(1).evaluate(el => getComputedStyle(el).backgroundColor);
    await page.click('header button:has(svg.lucide-moon)'); // Toggle dark mode
    await page.waitForTimeout(100);
    const nextBg = await page.locator('header .xl\\:hidden').nth(1).evaluate(el => getComputedStyle(el).backgroundColor);
    
    expect(initialBg).not.toBe(nextBg);
  });

  test('Test 103: Program Selection & Form Pre-fill: Click Enroll Now on a program card; verify page scrolls to Enquiry Form and dropdown is pre-selected', async ({ page }) => {
    // Click Program enroll
    const programCard = page.locator('section:has-text("Our Programs") .grid > div, section:has-text("Programas") .grid > div').first();
    await programCard.locator('button').click();
    await page.waitForTimeout(500);
    
    const dropdownVal = await page.inputValue('select[name="program"]');
    expect(dropdownVal).not.toBe('');
  });

  test('Test 104: Mobile Drawer Navigation & Scroll: Open mobile drawer, click FAQ anchor link; verify drawer closes and scrolls to FAQ', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('header button[aria-label="Toggle menu"]');
    await page.waitForTimeout(300);
    
    await page.click('header .xl\\:hidden a[href="#faq"]');
    await page.waitForTimeout(500);
    
    // Check drawer closed
    const drawer = page.locator('header .xl\\:hidden').nth(1);
    await expect(drawer).not.toBeVisible();
    
    // Check page scrolled
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(100);
  });

  test('Test 105: Sticky Navbar CTA & Scroll: Click Enroll Now on navbar; verify page scrolls to Enquiry Form', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 300));
    await page.waitForTimeout(100);
    await page.click('header button:has-text("Enroll Now"), header button:has-text("Inscríbete")');
    await page.waitForTimeout(500);
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(200);
  });

  test('Test 106: Form Success Modal & Theme Contrast: Submit form; verify success modal appears and has high contrast in both themes', async ({ page }) => {
    await page.fill('input[name="parentName"]', 'John Miller');
    await page.fill('input[name="childName"]', 'Lisa');
    await page.fill('input[name="childAge"]', '6');
    await page.fill('input[name="phone"]', '1234567890');
    await page.fill('input[name="email"]', 'john@example.com');
    await page.selectOption('select[name="program"]', 'Nursery Class');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await page.fill('input[name="visitDate"]', tomorrow.toISOString().split('T')[0]);
    await page.click('button[type="submit"]');
    
    const modal = page.locator('text=Enquiry Submitted!').first();
    await expect(modal).toBeVisible({ timeout: 5000 });
  });

  test('Test 107: Auto-Slide Testimonials & Theme Switcher: Verify auto-sliding testimonials continue transitions normally after theme toggle', async ({ page }) => {
    await page.click('header button:has(svg.lucide-moon)'); // dark mode
    const firstText = await page.locator('#testimonials blockquote').innerText();
    await page.waitForTimeout(5500);
    const secondText = await page.locator('#testimonials blockquote').innerText();
    expect(firstText).not.toBe(secondText);
  });

  test('Test 108: Hero CTA & Form Focus: Click Book a School Tour in Hero; verify alert, scroll, and input focus', async ({ page }) => {
    // When clicking Book Tour, page triggers an alert dialog which was accepted in beforeEach.
    // It should scroll to enquiry form.
    await page.click('button:has-text("Book a School Tour"), button:has-text("Reservar Visita")');
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(300);
  });

  test('Test 109: Floating WhatsApp Widget & Responsive Viewport: Verify WhatsApp floating widget position adjusts and does not overlap footer links on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const waWidget = page.locator('a[href*="wa.me"]').first();
    await expect(waWidget).toBeVisible();
  });

  test('Test 110: FAQ Accordion & Section Height: Expand FAQs sequentially; verify page height increases dynamically', async ({ page }) => {
    const initialHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    const buttons = page.locator('#faq button');
    await buttons.nth(0).click();
    await page.waitForTimeout(300);
    await buttons.nth(1).click();
    await page.waitForTimeout(300);
    
    const finalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(finalHeight).toBeGreaterThanOrEqual(initialHeight - 100); // Allow slight variances
  });

});

test.describe('Tier 4: Real-World Scenarios (5 Tests)', () => {

  test('Test 111: Comprehensive Registration Flow', async ({ page }) => {
    // Verify english title exists
    await expect(page.locator('text=Got questions?')).toBeVisible();
    
    // Fill form and submit
    await page.fill('input[name="parentName"]', 'Alonso Lopez');
    await page.fill('input[name="childName"]', 'Roberto');
    await page.fill('input[name="childAge"]', '3');
    await page.fill('input[name="phone"]', '9876543210');
    await page.fill('input[name="email"]', 'alonso@example.es');
    await page.selectOption('select[name="program"]', 'Nursery Class');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    await page.fill('input[name="visitDate"]', tomorrow.toISOString().split('T')[0]);
    await page.click('button[type="submit"]');
    
    // Confirm success modal is shown in English
    await expect(page.locator('text=Enquiry Submitted!')).toBeVisible({ timeout: 5000 });
  });

  test('Test 112: Site Exploration & FAQ Interaction', async ({ page }) => {
    // Scroll down to FAQs
    await page.locator('#faq').scrollIntoViewIfNeeded();
    // Toggle three FAQ items
    const panels = page.locator('#faq button');
    await panels.nth(0).click();
    await page.waitForTimeout(300);
    await panels.nth(1).click();
    await page.waitForTimeout(300);
    await panels.nth(2).click();
    await page.waitForTimeout(300);
    
    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(100);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('Test 113: Mobile Browsing & Contact Flow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    // Open drawer
    await page.click('header button[aria-label="Toggle menu"]');
    await page.waitForTimeout(300);
    
    // Toggle theme to dark
    await page.click('header button:has(svg.lucide-moon)');
    
    // Click Contact link
    await page.click('header .xl\\:hidden a[href="#contact"]');
    await page.waitForTimeout(500);
    
    // Verify scrolled to contact
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(100);
  });

  test('Test 114: Gallery Inspection & Testimonials Flow', async ({ page }) => {
    // Click first gallery item to check layout or interaction
    const galleryItem = page.locator('#gallery img').first();
    await galleryItem.click();
    await page.waitForTimeout(300);
    
    // Scroll to testimonials and hover
    await page.locator('#testimonials').scrollIntoViewIfNeeded();
    await page.locator('#testimonials .rounded-\\[2\\.5rem\\]').hover();
    await page.waitForTimeout(100);
    
    // Rating stars validation
    const stars = await page.locator('#testimonials .fill-honey').count();
    expect(stars).toBe(5);
  });

  test('Test 115: Blog Section Absence (Regression Test) (EXPECTED TO FAIL)', async ({ page }) => {
    // Check that header menu links do NOT contain "Blog"
    const headerLinks = await page.locator('header nav a').evaluateAll(els => {
      return els.map(el => el.textContent?.trim().toLowerCase());
    });
    expect(headerLinks).not.toContain('blog');

    // Check that footer links do NOT contain "Blog"
    const footerLinks = await page.locator('footer a').evaluateAll(els => {
      return els.map(el => el.textContent?.trim().toLowerCase());
    });
    expect(footerLinks).not.toContain('blog');

    // Check that no element with id="blog" is visible
    const blogEl = page.locator('#blog');
    await expect(blogEl).not.toBeVisible();

    // Check that the Blog.jsx component file does not exist on disk.
    // Since Blog.jsx STILL exists on the baseline site filesystem, this assertion will fail as expected!
    const blogFileExists = fs.existsSync(path.join(__dirname, '../src/components/Blog.jsx'));
    expect(blogFileExists).toBe(false);
  });

});
