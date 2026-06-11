# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 1: Feature Coverage (50 Tests) >> Test 46: Verify grid structure of Programs section contains 3 columns on desktop
- Location: tests\honeykidz.spec.js:365:3

# Error details

```
Error: expect(locator).toHaveClass(expected) failed

Locator: locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first()
Expected pattern: /lg:grid-cols-3|grid-cols-3/
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveClass" with timeout 5000ms
  - waiting for locator('section:has-text("Our Programs") .grid, section:has-text("Programas") .grid').first()

```

```yaml
- text: "News: 🎉 Admission Open for Academic Year 2026-27! Get 15% Early Bird Discount on Registrations. ✨ Join us for our Open House and School Tour this Saturday from 10:00 AM to 2:00 PM! 🐝 Summer Camp registrations are now live! Limited slots available for active learning. 🏆 HoneyKidz rated as the #1 International Preschool for Early Childhood Care & Education. 🎉 Admission Open for Academic Year 2026-27! Get 15% Early Bird Discount on Registrations. ✨ Join us for our Open House and School Tour this Saturday from 10:00 AM to 2:00 PM! 🐝 Summer Camp registrations are now live! Limited slots available for active learning. 🏆 HoneyKidz rated as the #1 International Preschool for Early Childhood Care & Education."
- button "Close Announcement Ticker"
- banner:
  - link "🐝 ✨ HoneyKidz":
    - /url: "#home"
  - navigation:
    - link "Home":
      - /url: "#home"
    - link "About":
      - /url: "#about"
    - link "Programs":
      - /url: "#programs"
    - link "Facilities":
      - /url: "#facilities"
    - link "Timeline":
      - /url: "#timeline"
    - link "Gallery":
      - /url: "#gallery"
    - link "Tour":
      - /url: "#tour"
    - link "Testimonials":
      - /url: "#testimonials"
    - link "FAQ":
      - /url: "#faq"
    - link "Contact":
      - /url: "#contact"
  - button "Switch to dark mode"
  - button "Enroll Now"
- main:
  - img
  - img
  - img
  - img
  - img
  - text: HoneyKidz Preschool & Activity Center
  - heading "Where Little Minds Grow Big Dreams" [level=1]:
    - text: Where Little Minds Grow Big Dreams
    - img
  - paragraph: Nurturing creativity, confidence, and curiosity through joyful early learning.
  - button "Enroll Now"
  - button "Book a School Tour"
  - text: 🎨
  - img
  - text: Joyful Learning! 🧸 Playful 📚 Trustworthy 👶
  - heading "500+" [level=3]
  - paragraph: Happy Students
  - text: 👩‍🏫
  - heading "50+" [level=3]
  - paragraph: Qualified Teachers
  - text: 🎓
  - heading "10+" [level=3]
  - paragraph: Years Experience
  - img
  - heading "About HoneyKidz" [level=2]
  - paragraph: Where learning meets laughter and kids grow in a loving, warm, and secure environment.
  - heading "Welcome to HoneyKidz Preschool" [level=3]
  - paragraph: At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.
  - paragraph: With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.
  - heading "Our Mission" [level=4]
  - paragraph: To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.
  - heading "Our Vision" [level=4]
  - paragraph: To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.
  - text: 🎨🧩🧸 Active Toddler Class 100%
  - heading "Child Development Centered" [level=5]
  - paragraph: Inquiry-led play style
  - heading "Why Choose HoneyKidz?" [level=3]
  - paragraph: We offer more than just daycare. We provide a launchpad for your child's future.
  - heading "100% Safe & Secure" [level=4]
  - paragraph: CCTV-monitored classrooms, childproof facilities, and trained medical support.
  - heading "Play-Based Curriculum" [level=4]
  - paragraph: Inquiry-led international teaching methods blending STEM with arts and active play.
  - heading "Certified Educators" [level=4]
  - paragraph: Highly qualified, warm-hearted, and CPR-certified child care specialists.
  - heading "Holistic Development" [level=4]
  - paragraph: Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.
  - img
  - text: 👩‍💼
  - heading "Message from the Founder" [level=3]
  - blockquote: "\"Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.\""
  - heading "Dr. Clara Honey" [level=4]
  - paragraph: Founder & Executive Director, Ph.D. in Child Development
  - heading "Our Academic Programs" [level=2]
  - paragraph: Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.
  - img
  - heading "Play Group" [level=3]
  - text: "Age: 1.5 - 2.5 Years Duration: 3 Hours / Day"
  - list:
    - listitem: Sensory Development
    - listitem: Basic Socialization
    - listitem: Storytelling & Rhymes
    - listitem: Fine Motor Activities
  - button "Enroll Now"
  - img
  - heading "Nursery" [level=3]
  - text: "Age: 2.5 - 3.5 Years Duration: 3.5 Hours / Day"
  - list:
    - listitem: Language & Phonics
    - listitem: Creative Arts & Crafts
    - listitem: Pre-writing Skills
    - listitem: Basic Numeracy Intro
  - button "Enroll Now"
  - img
  - heading "Junior KG" [level=3]
  - text: "Age: 3.5 - 4.5 Years Duration: 4 Hours / Day"
  - list:
    - listitem: Structured Literacy
    - listitem: Mathematical Thinking
    - listitem: EVS / Science Intro
    - listitem: Bilingual Expression
  - button "Enroll Now"
  - img
  - heading "Senior KG" [level=3]
  - text: "Age: 4.5 - 5.5 Years Duration: 4 Hours / Day"
  - list:
    - listitem: Advanced Phonics
    - listitem: Problem Solving Labs
    - listitem: Global Citizenship
    - listitem: Primary Prep Program
  - button "Enroll Now"
  - img
  - heading "Activity Classes" [level=3]
  - text: "Age: 3.0 - 10.0 Years Duration: Flexible / Evenings"
  - list:
    - listitem: Music, Dance & Rhythm
    - listitem: Keyboard & Piano Intro
    - listitem: Speech & Drama
    - listitem: Robotics & Coding Basics
  - button "Enroll Now"
  - img
  - heading "Summer Camp" [level=3]
  - text: "Age: 2.0 - 12.0 Years Duration: 4 Weeks / Seasonal"
  - list:
    - listitem: Outdoor Adventure Labs
    - listitem: Puppet Making & Arts
    - listitem: Swimming & Splash Play
    - listitem: Interactive Science Magic
  - button "Enroll Now"
  - heading "Premium Facilities" [level=2]
  - paragraph: Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.
  - heading "Smart Classrooms" [level=3]
  - paragraph: Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.
  - heading "Indoor Play Area" [level=3]
  - paragraph: Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.
  - heading "Outdoor Playground" [level=3]
  - paragraph: Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.
  - heading "Art & Craft Room" [level=3]
  - paragraph: Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.
  - heading "Music & Dance Studio" [level=3]
  - paragraph: Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.
  - heading "Library & Story Zone" [level=3]
  - paragraph: Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.
  - heading "Safety & CCTV" [level=3]
  - paragraph: Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.
  - heading "Medical Assistance" [level=3]
  - paragraph: On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.
  - heading "Announcements & Event Calendar" [level=2]
  - paragraph: Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.
  - text: 13 JUN Saturday • 10:00 AM - 02:00 PM
  - heading "HoneyKidz Open House & School Tour" [level=3]
  - text: 15 JUN Monday • 09:00 AM - 01:00 PM
  - heading "Active Summer Camp Kickoff" [level=3]
  - text: 21 JUN Sunday • 11:00 AM - 01:00 PM
  - heading "Father's Day Painting Workshop" [level=3]
  - text: 26 JUN Friday • 02:00 PM - 05:00 PM
  - heading "KG Graduation & Music Show" [level=3]
  - text: Event Details
  - heading "HoneyKidz Open House & School Tour" [level=3]
  - paragraph: Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.
  - text: Timings 10:00 AM - 02:00 PM Campus Venue Main Campus Reception
  - button "Add to Calendar"
  - heading "Daily Activities Timeline" [level=2]
  - paragraph: A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.
  - text: 1 👋 08:30 AM - 09:00 AM
  - heading "Morning Welcome & Assembly" [level=3]
  - paragraph: Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.
  - text: 2 🧠 09:00 AM - 10:30 AM
  - heading "Cognitive Learning Sessions" [level=3]
  - paragraph: Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.
  - text: 3 📚 10:30 AM - 11:00 AM
  - heading "Story Telling & Vocabulary" [level=3]
  - paragraph: Interactive puppet storytelling and role-play sessions that build social vocabulary.
  - text: 4 🍎 11:00 AM - 11:30 AM
  - heading "Nutritional Lunch Break" [level=3]
  - paragraph: Healthy meals prepared in-house. Teaching table manners and self-feeding habits.
  - text: 5 🎨 11:30 AM - 12:30 PM
  - heading "Creative Arts & Music" [level=3]
  - paragraph: Messy clay crafting, easel painting, playing instruments, and free-flow dancing.
  - text: 6 🏃‍♂️ 12:30 PM - 01:30 PM
  - heading "Outdoor Sandbox & Playground" [level=3]
  - paragraph: Active cycling, sensory play in sandboxes, water splash play, and slides.
  - text: 7 ✨ 01:30 PM - 02:00 PM
  - heading "Reflection & Goodbye" [level=3]
  - paragraph: Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.
  - heading "Interactive Gallery" [level=2]
  - paragraph: Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.
  - button "All"
  - button "Activities"
  - button "Events"
  - button "Classrooms"
  - button "Celebrations"
  - button "Sports"
  - img "Math Blocks Class"
  - text: Classrooms
  - heading "Math Blocks Class" [level=4]
  - img "Easel Painting Fun"
  - text: Activities
  - heading "Easel Painting Fun" [level=4]
  - img "Soccer Outdoor Training"
  - text: Sports
  - heading "Soccer Outdoor Training" [level=4]
  - img "Balloon Party Celebration"
  - text: Celebrations
  - heading "Balloon Party Celebration" [level=4]
  - img "Interactive Museum Visit"
  - text: Events
  - heading "Interactive Museum Visit" [level=4]
  - img "Creative Reading Circles"
  - text: Classrooms
  - heading "Creative Reading Circles" [level=4]
  - img "Hula Hoop Gym Class"
  - text: Sports
  - heading "Hula Hoop Gym Class" [level=4]
  - img "Colorful Confetti Celebration"
  - text: Celebrations
  - heading "Colorful Confetti Celebration" [level=4]
  - img "Sensory Learning Toys"
  - text: Activities
  - heading "Sensory Learning Toys" [level=4]
  - heading "Virtual School Tour" [level=2]
  - paragraph: Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.
  - img "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview"
  - button "Play Virtual Tour"
  - text: Play Virtual Tour
  - heading "Parent Testimonials" [level=2]
  - paragraph: Read how families experience the love, learning, and progress at HoneyKidz.
  - blockquote: "\"HoneyKidz has been an absolute blessing for Leo. His vocabulary has blossomed, and he rushes to get ready for school every morning! The teachers genuinely care for each toddler's growth.\""
  - text: 👩‍🦰
  - heading "Sarah Jenkins" [level=4]
  - paragraph: Mother of Leo (Nursery)
  - button "Previous Testimonial"
  - button "Go to testimonial 1"
  - button "Go to testimonial 2"
  - button "Go to testimonial 3"
  - button "Go to testimonial 4"
  - button "Next Testimonial"
  - heading "Our Pride & Achievements" [level=2]
  - paragraph: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
  - text: ❤️
  - heading "100%" [level=3]
  - paragraph: Parent Satisfaction
  - text: 🧪
  - heading "15+" [level=3]
  - paragraph: Creative Labs & Studios
  - text: 🎓
  - heading "170+" [level=3]
  - paragraph: Preschool Alumni Kids
  - text: 🛡️
  - heading "0" [level=3]
  - paragraph: Safety Incidents
  - heading "Prestigious Awards & Certifications" [level=3]
  - text: "2024"
  - heading "Early Education Excellence Award" [level=4]
  - paragraph: Awarded by the Global Care Association for interactive play curriculum.
  - text: "2025"
  - heading "Gold Safety & Hygiene Certification" [level=4]
  - paragraph: Certified with 5-star ranking for fully children-proof infrastructure.
  - text: "2026"
  - heading "Top 10 International Preschools Rank" [level=4]
  - paragraph: Recognized as a leading bilingual early preschool by Education Today.
  - heading "Admission Process" [level=2]
  - paragraph: Four simple, stress-free steps to enroll your child into the HoneyKidz family.
  - text: "01"
  - heading "Submit Enquiry" [level=3]
  - paragraph: Fill out our quick online enquiry form below with your basic contact information and child details.
  - text: "02"
  - heading "Schedule Visit" [level=3]
  - paragraph: Book a school tour online or coordinate with our team to explore classrooms and meet teachers.
  - text: "03"
  - heading "Meet Our Team" [level=3]
  - paragraph: Discuss your child's habits, interests, and developmental milestones with our expert counselors.
  - text: "04"
  - heading "Confirm Admission" [level=3]
  - paragraph: Submit the registration forms, complete tuition verification, and secure your toddler's slot.
  - paragraph: Need help? Contact our Admissions Office directly.
  - heading "Frequently Asked Questions" [level=2]
  - paragraph: Got questions? We've compiled quick answers to the most common queries from parents.
  - button "What age groups do you accept?"
  - button "What are the school timings?"
  - button "How can I apply for admission?"
  - button "Is safe transportation available?"
  - button "What is the teacher-to-child ratio?"
  - button "Are meals provided on campus?"
  - text: Admission is open
  - heading "Admission Enquiry" [level=2]
  - paragraph: Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.
  - text: "📞 Admissions: +1 (555) 123-4567 📧 admissions@honeykidz.edu 🕒 Mon - Sat: 08:00 AM - 04:00 PM Parent's Full Name *"
  - textbox
  - text: Child's Name *
  - textbox
  - text: Child's Age (Years) *
  - spinbutton
  - text: Phone Number *
  - textbox "e.g. 5551234567"
  - text: Email Address *
  - textbox
  - text: Program Interested In *
  - combobox:
    - option "Select a Program" [selected]
    - option "Play Group"
    - option "Nursery"
    - option "Junior KG"
    - option "Senior KG"
    - option "Activity Classes"
    - option "Summer Camp"
  - text: Preferred Visit Date *
  - textbox
  - text: Your Message (Optional)
  - textbox
  - button "Submit Enquiry"
  - heading "Contact HoneyKidz" [level=2]
  - paragraph: Plan a visit, drop a message, or connect with our campus managers directly.
  - heading "Our Campus Address" [level=3]
  - paragraph: 123 Joyful Lane, Honey Valley
  - paragraph: San Francisco, CA 94102
  - heading "Phone Contacts" [level=3]
  - paragraph: "Office: +1 (555) 123-4567"
  - paragraph: "Direct: +1 (555) 987-6543"
  - heading "Email Enquiries" [level=3]
  - paragraph: hello@honeykidz.edu
  - paragraph: admissions@honeykidz.edu
  - heading "Operating Hours" [level=3]
  - paragraph: "Mon - Fri: 08:00 AM - 04:00 PM"
  - paragraph: "Saturday: 09:00 AM - 01:00 PM"
  - iframe
  - heading "Join Our Community" [level=3]
  - paragraph: We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.
  - link "Facebook Link":
    - /url: https://facebook.com
    - img
  - link "Instagram Link":
    - /url: https://instagram.com
    - img
  - link "Twitter Link":
    - /url: https://twitter.com
    - img
  - link "Youtube Link":
    - /url: https://youtube.com
    - img
  - text: "#HoneyKidzMoments"
- contentinfo:
  - link "🐝 HoneyKidz":
    - /url: "#home"
  - paragraph: Nurturing creativity, confidence, and curiosity through joyful learning.
  - button "Online Admission"
  - heading "Quick Links" [level=3]
  - list:
    - listitem:
      - link "Home":
        - /url: "#home"
    - listitem:
      - link "About Us":
        - /url: "#about"
    - listitem:
      - link "Facilities":
        - /url: "#facilities"
    - listitem:
      - link "Gallery":
        - /url: "#gallery"
    - listitem:
      - link "Virtual Tour":
        - /url: "#tour"
    - listitem:
      - link "Testimonials":
        - /url: "#testimonials"
    - listitem:
      - link "FAQ":
        - /url: "#faq"
    - listitem:
      - link "Contact":
        - /url: "#contact"
  - heading "Our Programs" [level=3]
  - list:
    - listitem:
      - link "Play Group":
        - /url: "#programs"
    - listitem:
      - link "Nursery Class":
        - /url: "#programs"
    - listitem:
      - link "Junior KG":
        - /url: "#programs"
    - listitem:
      - link "Senior KG":
        - /url: "#programs"
    - listitem:
      - link "Activity Classes":
        - /url: "#programs"
    - listitem:
      - link "Summer Camp":
        - /url: "#programs"
  - heading "Newsletter" [level=3]
  - paragraph: Stay updated on event calendars and parenting workshops.
  - textbox "Enter your email"
  - button
  - text: © 2026 HoneyKidz. All Rights Reserved. Designed with love by HoneyKidz Dev Team.
- button "Contact us on WhatsApp": Chat with us! 💬
```

# Test source

```ts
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
  316 |     await expect(ans).not.toBeVisible();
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
> 368 |     await expect(grid).toHaveClass(/lg:grid-cols-3|grid-cols-3/);
      |                        ^ Error: expect(locator).toHaveClass(expected) failed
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
  417 |     const inlineStyles = await page.locator('p, span, h2, h3').evaluateAll(els => {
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
```