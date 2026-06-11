# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 2: Boundary & Edge Cases (50 Tests) >> Test 90: Verify keyboard navigation (Tab and Enter) opens/closes FAQ items
- Location: tests\honeykidz.spec.js:708:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#faq p:has-text("accept")').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('#faq p:has-text("accept")').first()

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
  - heading "430+" [level=3]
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
  - blockquote: "\"Safety was my primary concern when searching for a preschool. The CCTV security and medical checkups at HoneyKidz gave us complete peace of mind. Mateo loves the soft indoor playground!\""
  - text: 👩
  - heading "Elena Rodriguez" [level=4]
  - paragraph: Mother of Mateo (Play Group)
  - button "Previous Testimonial"
  - button "Go to testimonial 1"
  - button "Go to testimonial 2"
  - button "Go to testimonial 3"
  - button "Go to testimonial 4"
  - button "Next Testimonial"
  - heading "Our Pride & Achievements" [level=2]
  - paragraph: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
  - text: ❤️
  - heading "86%" [level=3]
  - paragraph: Parent Satisfaction
  - text: 🧪
  - heading "15+" [level=3]
  - paragraph: Creative Labs & Studios
  - text: 🎓
  - heading "84+" [level=3]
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
  - text: We welcome children from 1.5 years to 6 years old. Our programs are carefully structured into Play Group (1.5 - 2.5y), Nursery (2.5 - 3.5y), Junior KG (3.5 - 4.5y), and Senior KG (4.5 - 5.5y). We also offer evening hobby activities for children up to 10 years.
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
  684 |     await expect(ans).not.toBeVisible();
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
> 714 |     await expect(ans).toBeVisible();
      |                       ^ Error: expect(locator).toBeVisible() failed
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
  785 |     const lightHeaderBg = await page.locator('header').evaluate(el => getComputedStyle(el).backgroundColor);
  786 |     
  787 |     await page.click('header button:has(svg.lucide-moon)'); // dark mode
  788 |     await page.waitForTimeout(100);
  789 |     const darkHeaderBg = await page.locator('header').evaluate(el => getComputedStyle(el).backgroundColor);
  790 |     
  791 |     expect(lightHeaderBg).not.toBe(darkHeaderBg);
  792 |   });
  793 | 
  794 |   test('Test 102: Mobile Drawer & Theme Switcher: Open mobile drawer and toggle dark mode; verify drawer container background and text color transition instantly', async ({ page }) => {
  795 |     await page.setViewportSize({ width: 375, height: 667 });
  796 |     await page.click('header button[aria-label="Toggle menu"]'); // Open
  797 |     await page.waitForTimeout(300);
  798 |     
  799 |     const initialBg = await page.locator('header .xl\\:hidden').nth(1).evaluate(el => getComputedStyle(el).backgroundColor);
  800 |     await page.click('header button:has(svg.lucide-moon)'); // Toggle dark mode
  801 |     await page.waitForTimeout(100);
  802 |     const nextBg = await page.locator('header .xl\\:hidden').nth(1).evaluate(el => getComputedStyle(el).backgroundColor);
  803 |     
  804 |     expect(initialBg).not.toBe(nextBg);
  805 |   });
  806 | 
  807 |   test('Test 103: Program Selection & Form Pre-fill: Click Enroll Now on a program card; verify page scrolls to Enquiry Form and dropdown is pre-selected', async ({ page }) => {
  808 |     // Click Program enroll
  809 |     const programCard = page.locator('section:has-text("Our Programs") .grid > div, section:has-text("Programas") .grid > div').first();
  810 |     await programCard.locator('button').click();
  811 |     await page.waitForTimeout(500);
  812 |     
  813 |     const dropdownVal = await page.inputValue('select[name="program"]');
  814 |     expect(dropdownVal).not.toBe('');
```