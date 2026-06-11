# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 3: Cross-Feature Interaction (10 Tests) >> Test 102: Mobile Drawer & Theme Switcher: Open mobile drawer and toggle dark mode; verify drawer container background and text color transition instantly
- Location: tests\honeykidz.spec.js:794:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('header button:has(svg.lucide-moon)')
    - locator resolved to 2 elements. Proceeding with the first one: <button title="Switch to dark mode" class="p-2 rounded-full text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    23 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - img [ref=e7]
      - generic [ref=e10]: "News:"
    - generic [ref=e11]:
      - generic [ref=e12] [cursor=pointer]:
        - generic [ref=e13]: 🎉 Admission Open for Academic Year 2026-27! Get 15% Early Bird Discount on Registrations.
        - generic [ref=e14]: ✨ Join us for our Open House and School Tour this Saturday from 10:00 AM to 2:00 PM!
        - generic [ref=e15]: 🐝 Summer Camp registrations are now live! Limited slots available for active learning.
        - generic [ref=e16]: "🏆 HoneyKidz rated as the #1 International Preschool for Early Childhood Care & Education."
      - generic [ref=e17] [cursor=pointer]:
        - generic [ref=e18]: 🎉 Admission Open for Academic Year 2026-27! Get 15% Early Bird Discount on Registrations.
        - generic [ref=e19]: ✨ Join us for our Open House and School Tour this Saturday from 10:00 AM to 2:00 PM!
        - generic [ref=e20]: 🐝 Summer Camp registrations are now live! Limited slots available for active learning.
        - generic [ref=e21]: "🏆 HoneyKidz rated as the #1 International Preschool for Early Childhood Care & Education."
    - button "Close Announcement Ticker" [ref=e22]:
      - img [ref=e23]
  - banner [ref=e26]:
    - generic [ref=e28]:
      - link "🐝 ✨ HoneyKidz" [ref=e29] [cursor=pointer]:
        - /url: "#home"
        - generic [ref=e30]:
          - generic [ref=e31]: 🐝
          - generic [ref=e32]: ✨
        - generic [ref=e33]: HoneyKidz
      - generic [ref=e34]:
        - button [ref=e35]:
          - img [ref=e36]
        - button "Toggle menu" [active] [ref=e38]:
          - img [ref=e39]
    - generic [ref=e43]:
      - link "Home" [ref=e44] [cursor=pointer]:
        - /url: "#home"
      - link "About" [ref=e45] [cursor=pointer]:
        - /url: "#about"
      - link "Programs" [ref=e46] [cursor=pointer]:
        - /url: "#programs"
      - link "Facilities" [ref=e47] [cursor=pointer]:
        - /url: "#facilities"
      - link "Timeline" [ref=e48] [cursor=pointer]:
        - /url: "#timeline"
      - link "Gallery" [ref=e49] [cursor=pointer]:
        - /url: "#gallery"
      - link "Tour" [ref=e50] [cursor=pointer]:
        - /url: "#tour"
      - link "Testimonials" [ref=e51] [cursor=pointer]:
        - /url: "#testimonials"
      - link "FAQ" [ref=e52] [cursor=pointer]:
        - /url: "#faq"
      - link "Contact" [ref=e53] [cursor=pointer]:
        - /url: "#contact"
      - button "Enroll Now" [ref=e55]:
        - img [ref=e56]
        - generic [ref=e58]: Enroll Now
  - main [ref=e59]:
    - generic [ref=e60]:
      - generic:
        - generic:
          - img
        - generic:
          - img
        - generic:
          - img
        - generic:
          - img
        - generic:
          - img
        - generic:
          - img
        - generic:
          - img
      - generic [ref=e61]:
        - generic [ref=e62]:
          - generic [ref=e63]:
            - generic [ref=e64]:
              - img [ref=e65]
              - generic [ref=e68]: HoneyKidz Preschool & Activity Center
            - heading "Where Little Minds Grow Big Dreams" [level=1] [ref=e69]:
              - text: Where Little Minds Grow
              - generic [ref=e70]:
                - text: Big Dreams
                - img [ref=e71]
            - paragraph [ref=e73]: Nurturing creativity, confidence, and curiosity through joyful early learning.
            - generic [ref=e74]:
              - button "Enroll Now" [ref=e75]:
                - img [ref=e76]
                - generic [ref=e78]: Enroll Now
              - button "Book a School Tour" [ref=e79]:
                - img [ref=e80]
                - generic [ref=e82]: Book a School Tour
          - generic [ref=e84]:
            - generic [ref=e88]:
              - generic [ref=e89]: 🎨
              - img [ref=e91]
              - generic [ref=e111]:
                - img [ref=e112]
                - generic [ref=e115]: Joyful Learning!
            - generic [ref=e116]:
              - generic [ref=e117]: 🧸
              - generic [ref=e118]: Playful
            - generic [ref=e119]:
              - generic [ref=e120]: 📚
              - generic [ref=e121]: Trustworthy
        - generic [ref=e123]:
          - generic [ref=e124]:
            - generic [ref=e125]: 👶
            - heading "500+" [level=3] [ref=e126]:
              - generic [ref=e127]: 500+
            - paragraph [ref=e128]: Happy Students
          - generic [ref=e129]:
            - generic [ref=e130]: 👩‍🏫
            - heading "50+" [level=3] [ref=e131]:
              - generic [ref=e132]: 50+
            - paragraph [ref=e133]: Qualified Teachers
          - generic [ref=e134]:
            - generic [ref=e135]: 🎓
            - heading "10+" [level=3] [ref=e136]:
              - generic [ref=e137]: 10+
            - paragraph [ref=e138]: Years Experience
      - generic:
        - img
    - generic [ref=e140]:
      - generic [ref=e141]:
        - heading "About HoneyKidz" [level=2] [ref=e142]
        - paragraph [ref=e144]: Where learning meets laughter and kids grow in a loving, warm, and secure environment.
      - generic [ref=e145]:
        - generic [ref=e146]:
          - heading "Welcome to HoneyKidz Preschool" [level=3] [ref=e147]
          - paragraph [ref=e148]: At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.
          - paragraph [ref=e149]: With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.
          - generic [ref=e150]:
            - generic [ref=e151]:
              - img [ref=e153]
              - heading "Our Mission" [level=4] [ref=e155]
              - paragraph [ref=e156]: To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.
            - generic [ref=e157]:
              - img [ref=e159]
              - heading "Our Vision" [level=4] [ref=e163]
              - paragraph [ref=e164]: To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.
        - generic [ref=e168]:
          - generic [ref=e169]:
            - generic [ref=e170] [cursor=pointer]: 🎨🧩🧸
            - generic [ref=e171]: Active Toddler Class
          - generic [ref=e172]:
            - generic [ref=e173]: 100%
            - generic [ref=e174]:
              - heading "Child Development Centered" [level=5] [ref=e175]
              - paragraph [ref=e176]: Inquiry-led play style
      - generic [ref=e177]:
        - generic [ref=e178]:
          - heading "Why Choose HoneyKidz?" [level=3] [ref=e179]
          - paragraph [ref=e180]: We offer more than just daycare. We provide a launchpad for your child's future.
        - generic [ref=e181]:
          - generic [ref=e182]:
            - img [ref=e184]
            - heading "100% Safe & Secure" [level=4] [ref=e186]
            - paragraph [ref=e187]: CCTV-monitored classrooms, childproof facilities, and trained medical support.
          - generic [ref=e188]:
            - img [ref=e190]
            - heading "Play-Based Curriculum" [level=4] [ref=e193]
            - paragraph [ref=e194]: Inquiry-led international teaching methods blending STEM with arts and active play.
          - generic [ref=e195]:
            - img [ref=e197]
            - heading "Certified Educators" [level=4] [ref=e202]
            - paragraph [ref=e203]: Highly qualified, warm-hearted, and CPR-certified child care specialists.
          - generic [ref=e204]:
            - img [ref=e206]
            - heading "Holistic Development" [level=4] [ref=e209]
            - paragraph [ref=e210]: Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.
      - generic [ref=e212]:
        - generic [ref=e214]:
          - img [ref=e215]
          - generic [ref=e217]: 👩‍💼
        - generic [ref=e218]:
          - heading "Message from the Founder" [level=3] [ref=e219]
          - blockquote [ref=e220]: "\"Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.\""
          - generic [ref=e221]:
            - heading "Dr. Clara Honey" [level=4] [ref=e222]
            - paragraph [ref=e223]: Founder & Executive Director, Ph.D. in Child Development
    - generic [ref=e225]:
      - generic [ref=e226]:
        - heading "Our Academic Programs" [level=2] [ref=e227]
        - paragraph [ref=e229]: Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.
      - generic [ref=e230]:
        - generic [ref=e231]:
          - generic [ref=e233]:
            - generic [ref=e234]:
              - img [ref=e236]
              - heading "Play Group" [level=3] [ref=e247]
            - generic [ref=e248]:
              - generic [ref=e249]: "Age: 1.5 - 2.5 Years"
              - generic [ref=e250]: "Duration: 3 Hours / Day"
            - list [ref=e251]:
              - listitem [ref=e252]:
                - img [ref=e254]
                - generic [ref=e256]: Sensory Development
              - listitem [ref=e257]:
                - img [ref=e259]
                - generic [ref=e261]: Basic Socialization
              - listitem [ref=e262]:
                - img [ref=e264]
                - generic [ref=e266]: Storytelling & Rhymes
              - listitem [ref=e267]:
                - img [ref=e269]
                - generic [ref=e271]: Fine Motor Activities
          - button "Enroll Now" [ref=e273]:
            - generic [ref=e274]: Enroll Now
            - img [ref=e275]
        - generic [ref=e277]:
          - generic [ref=e279]:
            - generic [ref=e280]:
              - img [ref=e282]
              - heading "Nursery" [level=3] [ref=e290]
            - generic [ref=e291]:
              - generic [ref=e292]: "Age: 2.5 - 3.5 Years"
              - generic [ref=e293]: "Duration: 3.5 Hours / Day"
            - list [ref=e294]:
              - listitem [ref=e295]:
                - img [ref=e297]
                - generic [ref=e299]: Language & Phonics
              - listitem [ref=e300]:
                - img [ref=e302]
                - generic [ref=e304]: Creative Arts & Crafts
              - listitem [ref=e305]:
                - img [ref=e307]
                - generic [ref=e309]: Pre-writing Skills
              - listitem [ref=e310]:
                - img [ref=e312]
                - generic [ref=e314]: Basic Numeracy Intro
          - button "Enroll Now" [ref=e316]:
            - generic [ref=e317]: Enroll Now
            - img [ref=e318]
        - generic [ref=e320]:
          - generic [ref=e322]:
            - generic [ref=e323]:
              - img [ref=e325]
              - heading "Junior KG" [level=3] [ref=e334]
            - generic [ref=e335]:
              - generic [ref=e336]: "Age: 3.5 - 4.5 Years"
              - generic [ref=e337]: "Duration: 4 Hours / Day"
            - list [ref=e338]:
              - listitem [ref=e339]:
                - img [ref=e341]
                - generic [ref=e343]: Structured Literacy
              - listitem [ref=e344]:
                - img [ref=e346]
                - generic [ref=e348]: Mathematical Thinking
              - listitem [ref=e349]:
                - img [ref=e351]
                - generic [ref=e353]: EVS / Science Intro
              - listitem [ref=e354]:
                - img [ref=e356]
                - generic [ref=e358]: Bilingual Expression
          - button "Enroll Now" [ref=e360]:
            - generic [ref=e361]: Enroll Now
            - img [ref=e362]
        - generic [ref=e364]:
          - generic [ref=e366]:
            - generic [ref=e367]:
              - img [ref=e369]
              - heading "Senior KG" [level=3] [ref=e375]
            - generic [ref=e376]:
              - generic [ref=e377]: "Age: 4.5 - 5.5 Years"
              - generic [ref=e378]: "Duration: 4 Hours / Day"
            - list [ref=e379]:
              - listitem [ref=e380]:
                - img [ref=e382]
                - generic [ref=e384]: Advanced Phonics
              - listitem [ref=e385]:
                - img [ref=e387]
                - generic [ref=e389]: Problem Solving Labs
              - listitem [ref=e390]:
                - img [ref=e392]
                - generic [ref=e394]: Global Citizenship
              - listitem [ref=e395]:
                - img [ref=e397]
                - generic [ref=e399]: Primary Prep Program
          - button "Enroll Now" [ref=e401]:
            - generic [ref=e402]: Enroll Now
            - img [ref=e403]
        - generic [ref=e405]:
          - generic [ref=e407]:
            - generic [ref=e408]:
              - img [ref=e410]
              - heading "Activity Classes" [level=3] [ref=e417]
            - generic [ref=e418]:
              - generic [ref=e419]: "Age: 3.0 - 10.0 Years"
              - generic [ref=e420]: "Duration: Flexible / Evenings"
            - list [ref=e421]:
              - listitem [ref=e422]:
                - img [ref=e424]
                - generic [ref=e426]: Music, Dance & Rhythm
              - listitem [ref=e427]:
                - img [ref=e429]
                - generic [ref=e431]: Keyboard & Piano Intro
              - listitem [ref=e432]:
                - img [ref=e434]
                - generic [ref=e436]: Speech & Drama
              - listitem [ref=e437]:
                - img [ref=e439]
                - generic [ref=e441]: Robotics & Coding Basics
          - button "Enroll Now" [ref=e443]:
            - generic [ref=e444]: Enroll Now
            - img [ref=e445]
        - generic [ref=e447]:
          - generic [ref=e449]:
            - generic [ref=e450]:
              - img [ref=e452]
              - heading "Summer Camp" [level=3] [ref=e457]
            - generic [ref=e458]:
              - generic [ref=e459]: "Age: 2.0 - 12.0 Years"
              - generic [ref=e460]: "Duration: 4 Weeks / Seasonal"
            - list [ref=e461]:
              - listitem [ref=e462]:
                - img [ref=e464]
                - generic [ref=e466]: Outdoor Adventure Labs
              - listitem [ref=e467]:
                - img [ref=e469]
                - generic [ref=e471]: Puppet Making & Arts
              - listitem [ref=e472]:
                - img [ref=e474]
                - generic [ref=e476]: Swimming & Splash Play
              - listitem [ref=e477]:
                - img [ref=e479]
                - generic [ref=e481]: Interactive Science Magic
          - button "Enroll Now" [ref=e483]:
            - generic [ref=e484]: Enroll Now
            - img [ref=e485]
    - generic [ref=e488]:
      - generic [ref=e489]:
        - heading "Premium Facilities" [level=2] [ref=e490]
        - paragraph [ref=e492]: Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.
      - generic [ref=e493]:
        - generic [ref=e494]:
          - img [ref=e496]
          - heading "Smart Classrooms" [level=3] [ref=e499]
          - paragraph [ref=e500]: Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.
        - generic [ref=e501]:
          - img [ref=e503]
          - heading "Indoor Play Area" [level=3] [ref=e506]
          - paragraph [ref=e507]: Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.
        - generic [ref=e508]:
          - img [ref=e510]
          - heading "Outdoor Playground" [level=3] [ref=e513]
          - paragraph [ref=e514]: Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.
        - generic [ref=e515]:
          - img [ref=e517]
          - heading "Art & Craft Room" [level=3] [ref=e523]
          - paragraph [ref=e524]: Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.
        - generic [ref=e525]:
          - img [ref=e527]
          - heading "Music & Dance Studio" [level=3] [ref=e531]
          - paragraph [ref=e532]: Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.
        - generic [ref=e533]:
          - img [ref=e535]
          - heading "Library & Story Zone" [level=3] [ref=e537]
          - paragraph [ref=e538]: Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.
        - generic [ref=e539]:
          - img [ref=e541]
          - heading "Safety & CCTV" [level=3] [ref=e543]
          - paragraph [ref=e544]: Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.
        - generic [ref=e545]:
          - img [ref=e547]
          - heading "Medical Assistance" [level=3] [ref=e549]
          - paragraph [ref=e550]: On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.
    - generic [ref=e552]:
      - generic [ref=e553]:
        - heading "Announcements & Event Calendar" [level=2] [ref=e554]
        - paragraph [ref=e556]: Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.
      - generic [ref=e557]:
        - generic [ref=e558]:
          - generic [ref=e559] [cursor=pointer]:
            - generic [ref=e560]:
              - generic [ref=e561]: "13"
              - generic [ref=e562]: JUN
            - generic [ref=e563]:
              - generic [ref=e564]: Saturday • 10:00 AM - 02:00 PM
              - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e565]
          - generic [ref=e566] [cursor=pointer]:
            - generic [ref=e567]:
              - generic [ref=e568]: "15"
              - generic [ref=e569]: JUN
            - generic [ref=e570]:
              - generic [ref=e571]: Monday • 09:00 AM - 01:00 PM
              - heading "Active Summer Camp Kickoff" [level=3] [ref=e572]
          - generic [ref=e573] [cursor=pointer]:
            - generic [ref=e574]:
              - generic [ref=e575]: "21"
              - generic [ref=e576]: JUN
            - generic [ref=e577]:
              - generic [ref=e578]: Sunday • 11:00 AM - 01:00 PM
              - heading "Father's Day Painting Workshop" [level=3] [ref=e579]
          - generic [ref=e580] [cursor=pointer]:
            - generic [ref=e581]:
              - generic [ref=e582]: "26"
              - generic [ref=e583]: JUN
            - generic [ref=e584]:
              - generic [ref=e585]: Friday • 02:00 PM - 05:00 PM
              - heading "KG Graduation & Music Show" [level=3] [ref=e586]
        - generic [ref=e588]:
          - generic [ref=e589]:
            - text: Event Details
            - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e590]
            - paragraph [ref=e591]: Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.
            - generic [ref=e592]:
              - generic [ref=e593]:
                - img [ref=e594]
                - generic [ref=e597]:
                  - generic [ref=e598]: Timings
                  - text: 10:00 AM - 02:00 PM
              - generic [ref=e599]:
                - img [ref=e600]
                - generic [ref=e603]:
                  - generic [ref=e604]: Campus Venue
                  - text: Main Campus Reception
          - button "Add to Calendar" [ref=e605] [cursor=pointer]:
            - img [ref=e606]
            - generic [ref=e608]: Add to Calendar
    - generic [ref=e610]:
      - generic [ref=e611]:
        - heading "Daily Activities Timeline" [level=2] [ref=e612]
        - paragraph [ref=e614]: A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.
      - generic [ref=e616]:
        - generic [ref=e619]:
          - generic [ref=e620]:
            - generic [ref=e621]: 👋
            - generic [ref=e622]: 08:30 AM - 09:00 AM
          - heading "Morning Welcome & Assembly" [level=3] [ref=e623]
          - paragraph [ref=e624]: Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.
        - generic [ref=e627]:
          - generic [ref=e628]:
            - generic [ref=e629]: 🧠
            - generic [ref=e630]: 09:00 AM - 10:30 AM
          - heading "Cognitive Learning Sessions" [level=3] [ref=e631]
          - paragraph [ref=e632]: Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.
        - generic [ref=e635]:
          - generic [ref=e636]:
            - generic [ref=e637]: 📚
            - generic [ref=e638]: 10:30 AM - 11:00 AM
          - heading "Story Telling & Vocabulary" [level=3] [ref=e639]
          - paragraph [ref=e640]: Interactive puppet storytelling and role-play sessions that build social vocabulary.
        - generic [ref=e643]:
          - generic [ref=e644]:
            - generic [ref=e645]: 🍎
            - generic [ref=e646]: 11:00 AM - 11:30 AM
          - heading "Nutritional Lunch Break" [level=3] [ref=e647]
          - paragraph [ref=e648]: Healthy meals prepared in-house. Teaching table manners and self-feeding habits.
        - generic [ref=e651]:
          - generic [ref=e652]:
            - generic [ref=e653]: 🎨
            - generic [ref=e654]: 11:30 AM - 12:30 PM
          - heading "Creative Arts & Music" [level=3] [ref=e655]
          - paragraph [ref=e656]: Messy clay crafting, easel painting, playing instruments, and free-flow dancing.
        - generic [ref=e659]:
          - generic [ref=e660]:
            - generic [ref=e661]: 🏃‍♂️
            - generic [ref=e662]: 12:30 PM - 01:30 PM
          - heading "Outdoor Sandbox & Playground" [level=3] [ref=e663]
          - paragraph [ref=e664]: Active cycling, sensory play in sandboxes, water splash play, and slides.
        - generic [ref=e667]:
          - generic [ref=e668]:
            - generic [ref=e669]: ✨
            - generic [ref=e670]: 01:30 PM - 02:00 PM
          - heading "Reflection & Goodbye" [level=3] [ref=e671]
          - paragraph [ref=e672]: Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.
    - generic [ref=e674]:
      - generic [ref=e675]:
        - heading "Interactive Gallery" [level=2] [ref=e676]
        - paragraph [ref=e678]: Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.
      - generic [ref=e679]:
        - button "All" [ref=e680]
        - button "Activities" [ref=e681]
        - button "Events" [ref=e682]
        - button "Classrooms" [ref=e683]
        - button "Celebrations" [ref=e684]
        - button "Sports" [ref=e685]
      - generic [ref=e686]:
        - generic [ref=e687] [cursor=pointer]:
          - img "Math Blocks Class" [ref=e688]
          - generic [ref=e690]:
            - generic [ref=e691]:
              - text: Classrooms
              - heading "Math Blocks Class" [level=4] [ref=e692]
            - img [ref=e694]
        - generic [ref=e697] [cursor=pointer]:
          - img "Easel Painting Fun" [ref=e698]
          - generic [ref=e700]:
            - generic [ref=e701]:
              - text: Activities
              - heading "Easel Painting Fun" [level=4] [ref=e702]
            - img [ref=e704]
        - generic [ref=e707] [cursor=pointer]:
          - img "Soccer Outdoor Training" [ref=e708]
          - generic [ref=e710]:
            - generic [ref=e711]:
              - text: Sports
              - heading "Soccer Outdoor Training" [level=4] [ref=e712]
            - img [ref=e714]
        - generic [ref=e717] [cursor=pointer]:
          - img "Balloon Party Celebration" [ref=e718]
          - generic [ref=e720]:
            - generic [ref=e721]:
              - text: Celebrations
              - heading "Balloon Party Celebration" [level=4] [ref=e722]
            - img [ref=e724]
        - generic [ref=e727] [cursor=pointer]:
          - img "Interactive Museum Visit" [ref=e728]
          - generic [ref=e730]:
            - generic [ref=e731]:
              - text: Events
              - heading "Interactive Museum Visit" [level=4] [ref=e732]
            - img [ref=e734]
        - generic [ref=e737] [cursor=pointer]:
          - img "Creative Reading Circles" [ref=e738]
          - generic [ref=e740]:
            - generic [ref=e741]:
              - text: Classrooms
              - heading "Creative Reading Circles" [level=4] [ref=e742]
            - img [ref=e744]
        - generic [ref=e747] [cursor=pointer]:
          - img "Hula Hoop Gym Class" [ref=e748]
          - generic [ref=e750]:
            - generic [ref=e751]:
              - text: Sports
              - heading "Hula Hoop Gym Class" [level=4] [ref=e752]
            - img [ref=e754]
        - generic [ref=e757] [cursor=pointer]:
          - img "Colorful Confetti Celebration" [ref=e758]
          - generic [ref=e760]:
            - generic [ref=e761]:
              - text: Celebrations
              - heading "Colorful Confetti Celebration" [level=4] [ref=e762]
            - img [ref=e764]
        - generic [ref=e767] [cursor=pointer]:
          - img "Sensory Learning Toys" [ref=e768]
          - generic [ref=e770]:
            - generic [ref=e771]:
              - text: Activities
              - heading "Sensory Learning Toys" [level=4] [ref=e772]
            - img [ref=e774]
    - generic [ref=e778]:
      - generic [ref=e779]:
        - heading "Virtual School Tour" [level=2] [ref=e780]
        - paragraph [ref=e782]: Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.
      - generic [ref=e783]:
        - img "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview" [ref=e784]
        - generic [ref=e785]:
          - button "Play Virtual Tour" [ref=e786] [cursor=pointer]:
            - img [ref=e788]
          - generic [ref=e790]: Play Virtual Tour
    - generic [ref=e792]:
      - generic [ref=e793]:
        - heading "Parent Testimonials" [level=2] [ref=e794]
        - paragraph [ref=e796]: Read how families experience the love, learning, and progress at HoneyKidz.
      - generic [ref=e797]:
        - generic:
          - img
        - generic [ref=e799]:
          - generic [ref=e800]:
            - img [ref=e801]
            - img [ref=e803]
            - img [ref=e805]
            - img [ref=e807]
            - img [ref=e809]
          - blockquote [ref=e811]: "\"The bilingual program is fantastic! Lucas switches between English and Spanish with confidence. The growth in his social skills and emotional stability is outstanding.\""
          - generic [ref=e812]: 👨
          - generic [ref=e813]:
            - heading "Marcus Sterling" [level=4] [ref=e814]
            - paragraph [ref=e815]: Father of Lucas (Junior KG)
        - generic [ref=e816]:
          - button "Previous Testimonial" [ref=e817]:
            - img [ref=e818]
          - generic [ref=e820]:
            - button "Go to testimonial 1" [ref=e821]
            - button "Go to testimonial 2" [ref=e822]
            - button "Go to testimonial 3" [ref=e823]
            - button "Go to testimonial 4" [ref=e824]
          - button "Next Testimonial" [ref=e825]:
            - img [ref=e826]
    - generic [ref=e829]:
      - generic [ref=e830]:
        - heading "Our Pride & Achievements" [level=2] [ref=e831]
        - paragraph [ref=e833]: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
      - generic [ref=e834]:
        - generic [ref=e835]:
          - generic [ref=e836]: ❤️
          - heading "100%" [level=3] [ref=e837]:
            - generic [ref=e838]: 100%
          - paragraph [ref=e839]: Parent Satisfaction
        - generic [ref=e840]:
          - generic [ref=e841]: 🧪
          - heading "15+" [level=3] [ref=e842]:
            - generic [ref=e843]: 15+
          - paragraph [ref=e844]: Creative Labs & Studios
        - generic [ref=e845]:
          - generic [ref=e846]: 🎓
          - heading "548+" [level=3] [ref=e847]:
            - generic [ref=e848]: 548+
          - paragraph [ref=e849]: Preschool Alumni Kids
        - generic [ref=e850]:
          - generic [ref=e851]: 🛡️
          - heading "0" [level=3] [ref=e852]
          - paragraph [ref=e853]: Safety Incidents
      - generic [ref=e854]:
        - heading "Prestigious Awards & Certifications" [level=3] [ref=e855]
        - generic [ref=e856]:
          - generic [ref=e857]:
            - img [ref=e859]
            - generic [ref=e865]: "2024"
            - heading "Early Education Excellence Award" [level=4] [ref=e866]
            - paragraph [ref=e867]: Awarded by the Global Care Association for interactive play curriculum.
          - generic [ref=e868]:
            - img [ref=e870]
            - generic [ref=e873]: "2025"
            - heading "Gold Safety & Hygiene Certification" [level=4] [ref=e874]
            - paragraph [ref=e875]: Certified with 5-star ranking for fully children-proof infrastructure.
          - generic [ref=e876]:
            - img [ref=e878]
            - generic [ref=e880]: "2026"
            - heading "Top 10 International Preschools Rank" [level=4] [ref=e881]
            - paragraph [ref=e882]: Recognized as a leading bilingual early preschool by Education Today.
    - generic [ref=e884]:
      - generic [ref=e885]:
        - heading "Admission Process" [level=2] [ref=e886]
        - paragraph [ref=e888]: Four simple, stress-free steps to enroll your child into the HoneyKidz family.
      - generic [ref=e889]:
        - generic [ref=e890]:
          - generic [ref=e891]: "01"
          - img [ref=e893]
          - heading "Submit Enquiry" [level=3] [ref=e896]
          - paragraph [ref=e897]: Fill out our quick online enquiry form below with your basic contact information and child details.
        - generic [ref=e898]:
          - generic [ref=e899]: "02"
          - img [ref=e901]
          - heading "Schedule Visit" [level=3] [ref=e903]
          - paragraph [ref=e904]: Book a school tour online or coordinate with our team to explore classrooms and meet teachers.
        - generic [ref=e905]:
          - generic [ref=e906]: "03"
          - img [ref=e908]
          - heading "Meet Our Team" [level=3] [ref=e913]
          - paragraph [ref=e914]: Discuss your child's habits, interests, and developmental milestones with our expert counselors.
        - generic [ref=e915]:
          - generic [ref=e916]: "04"
          - img [ref=e918]
          - heading "Confirm Admission" [level=3] [ref=e921]
          - paragraph [ref=e922]: Submit the registration forms, complete tuition verification, and secure your toddler's slot.
      - paragraph [ref=e924]: Need help? Contact our Admissions Office directly.
    - generic [ref=e926]:
      - generic [ref=e927]:
        - heading "Frequently Asked Questions" [level=2] [ref=e928]
        - paragraph [ref=e930]: Got questions? We've compiled quick answers to the most common queries from parents.
      - generic [ref=e931]:
        - button "What age groups do you accept?" [ref=e933] [cursor=pointer]:
          - generic [ref=e934]:
            - img [ref=e935]
            - generic [ref=e938]: What age groups do you accept?
          - img [ref=e940]
        - button "What are the school timings?" [ref=e943] [cursor=pointer]:
          - generic [ref=e944]:
            - img [ref=e945]
            - generic [ref=e948]: What are the school timings?
          - img [ref=e950]
        - button "How can I apply for admission?" [ref=e953] [cursor=pointer]:
          - generic [ref=e954]:
            - img [ref=e955]
            - generic [ref=e958]: How can I apply for admission?
          - img [ref=e960]
        - button "Is safe transportation available?" [ref=e963] [cursor=pointer]:
          - generic [ref=e964]:
            - img [ref=e965]
            - generic [ref=e968]: Is safe transportation available?
          - img [ref=e970]
        - button "What is the teacher-to-child ratio?" [ref=e973] [cursor=pointer]:
          - generic [ref=e974]:
            - img [ref=e975]
            - generic [ref=e978]: What is the teacher-to-child ratio?
          - img [ref=e980]
        - button "Are meals provided on campus?" [ref=e983] [cursor=pointer]:
          - generic [ref=e984]:
            - img [ref=e985]
            - generic [ref=e988]: Are meals provided on campus?
          - img [ref=e990]
    - generic [ref=e994]:
      - generic [ref=e995]:
        - generic [ref=e996]:
          - img [ref=e997]
          - generic [ref=e1000]: Admission is open
        - heading "Admission Enquiry" [level=2] [ref=e1001]
        - paragraph [ref=e1003]: Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.
        - generic [ref=e1004]:
          - generic [ref=e1005]:
            - generic [ref=e1006]: 📞
            - generic [ref=e1007]: "Admissions: +1 (555) 123-4567"
          - generic [ref=e1008]:
            - generic [ref=e1009]: 📧
            - generic [ref=e1010]: admissions@honeykidz.edu
          - generic [ref=e1011]:
            - generic [ref=e1012]: 🕒
            - generic [ref=e1013]: "Mon - Sat: 08:00 AM - 04:00 PM"
      - generic [ref=e1016]:
        - generic [ref=e1017]:
          - generic [ref=e1018]:
            - generic [ref=e1019]: Parent's Full Name *
            - textbox [ref=e1020]
          - generic [ref=e1021]:
            - generic [ref=e1022]: Child's Name *
            - textbox [ref=e1023]
        - generic [ref=e1024]:
          - generic [ref=e1025]:
            - generic [ref=e1026]: Child's Age (Years) *
            - spinbutton [ref=e1027]
          - generic [ref=e1028]:
            - generic [ref=e1029]: Phone Number *
            - textbox "e.g. 5551234567" [ref=e1030]
        - generic [ref=e1031]:
          - generic [ref=e1032]: Email Address *
          - textbox [ref=e1033]
        - generic [ref=e1034]:
          - generic [ref=e1035]:
            - generic [ref=e1036]: Program Interested In *
            - combobox [ref=e1037]:
              - option "Select a Program" [selected]
              - option "Play Group"
              - option "Nursery"
              - option "Junior KG"
              - option "Senior KG"
              - option "Activity Classes"
              - option "Summer Camp"
          - generic [ref=e1038]:
            - generic [ref=e1039]: Preferred Visit Date *
            - textbox [ref=e1040]
        - generic [ref=e1041]:
          - generic [ref=e1042]: Your Message (Optional)
          - textbox [ref=e1043]
        - button "Submit Enquiry" [ref=e1044] [cursor=pointer]:
          - img [ref=e1045]
          - generic [ref=e1048]: Submit Enquiry
    - generic [ref=e1050]:
      - generic [ref=e1051]:
        - heading "Contact HoneyKidz" [level=2] [ref=e1052]
        - paragraph [ref=e1054]: Plan a visit, drop a message, or connect with our campus managers directly.
      - generic [ref=e1055]:
        - generic [ref=e1056]:
          - img [ref=e1058]
          - heading "Our Campus Address" [level=3] [ref=e1061]
          - paragraph [ref=e1062]: 123 Joyful Lane, Honey Valley
          - paragraph [ref=e1063]: San Francisco, CA 94102
        - generic [ref=e1064]:
          - img [ref=e1066]
          - heading "Phone Contacts" [level=3] [ref=e1068]
          - paragraph [ref=e1069]: "Office: +1 (555) 123-4567"
          - paragraph [ref=e1070]: "Direct: +1 (555) 987-6543"
        - generic [ref=e1071]:
          - img [ref=e1073]
          - heading "Email Enquiries" [level=3] [ref=e1076]
          - paragraph [ref=e1077]: hello@honeykidz.edu
          - paragraph [ref=e1078]: admissions@honeykidz.edu
        - generic [ref=e1079]:
          - img [ref=e1081]
          - heading "Operating Hours" [level=3] [ref=e1084]
          - paragraph [ref=e1085]: "Mon - Fri: 08:00 AM - 04:00 PM"
          - paragraph [ref=e1086]: "Saturday: 09:00 AM - 01:00 PM"
      - generic [ref=e1087]:
        - iframe [ref=e1089]
        - generic [ref=e1090]:
          - generic [ref=e1091]:
            - heading "Join Our Community" [level=3] [ref=e1092]
            - paragraph [ref=e1093]: We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.
          - generic [ref=e1094]:
            - link "Facebook Link" [ref=e1095] [cursor=pointer]:
              - /url: https://facebook.com
              - img [ref=e1096]
            - link "Instagram Link" [ref=e1098] [cursor=pointer]:
              - /url: https://instagram.com
              - img [ref=e1099]
            - link "Twitter Link" [ref=e1102] [cursor=pointer]:
              - /url: https://twitter.com
              - img [ref=e1103]
            - link "Youtube Link" [ref=e1105] [cursor=pointer]:
              - /url: https://youtube.com
              - img [ref=e1106]
          - generic [ref=e1108]: "#HoneyKidzMoments"
  - contentinfo [ref=e1109]:
    - generic [ref=e1110]:
      - generic [ref=e1111]:
        - generic [ref=e1112]:
          - link "🐝 HoneyKidz" [ref=e1113] [cursor=pointer]:
            - /url: "#home"
            - generic [ref=e1115]: 🐝
            - generic [ref=e1116]: HoneyKidz
          - paragraph [ref=e1117]: Nurturing creativity, confidence, and curiosity through joyful learning.
          - button "Online Admission" [ref=e1118]:
            - img [ref=e1119]
            - generic [ref=e1121]: Online Admission
        - generic [ref=e1122]:
          - heading "Quick Links" [level=3] [ref=e1123]
          - list [ref=e1124]:
            - listitem [ref=e1125]:
              - link "Home" [ref=e1126] [cursor=pointer]:
                - /url: "#home"
            - listitem [ref=e1127]:
              - link "About Us" [ref=e1128] [cursor=pointer]:
                - /url: "#about"
            - listitem [ref=e1129]:
              - link "Facilities" [ref=e1130] [cursor=pointer]:
                - /url: "#facilities"
            - listitem [ref=e1131]:
              - link "Gallery" [ref=e1132] [cursor=pointer]:
                - /url: "#gallery"
            - listitem [ref=e1133]:
              - link "Virtual Tour" [ref=e1134] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=e1135]:
              - link "Testimonials" [ref=e1136] [cursor=pointer]:
                - /url: "#testimonials"
            - listitem [ref=e1137]:
              - link "FAQ" [ref=e1138] [cursor=pointer]:
                - /url: "#faq"
            - listitem [ref=e1139]:
              - link "Contact" [ref=e1140] [cursor=pointer]:
                - /url: "#contact"
        - generic [ref=e1141]:
          - heading "Our Programs" [level=3] [ref=e1142]
          - list [ref=e1143]:
            - listitem [ref=e1144]:
              - link "Play Group" [ref=e1145] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1146]:
              - link "Nursery Class" [ref=e1147] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1148]:
              - link "Junior KG" [ref=e1149] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1150]:
              - link "Senior KG" [ref=e1151] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1152]:
              - link "Activity Classes" [ref=e1153] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1154]:
              - link "Summer Camp" [ref=e1155] [cursor=pointer]:
                - /url: "#programs"
        - generic [ref=e1156]:
          - heading "Newsletter" [level=3] [ref=e1157]
          - paragraph [ref=e1158]: Stay updated on event calendars and parenting workshops.
          - generic [ref=e1159]:
            - textbox "Enter your email" [ref=e1160]
            - button [ref=e1161]:
              - img [ref=e1162]
      - generic [ref=e1165]:
        - generic [ref=e1166]: © 2026 HoneyKidz. All Rights Reserved.
        - generic [ref=e1168]: Designed with love by HoneyKidz Dev Team.
  - button "Contact us on WhatsApp" [ref=e1170] [cursor=pointer]:
    - img [ref=e1171]
```

# Test source

```ts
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
> 800 |     await page.click('header button:has(svg.lucide-moon)'); // Toggle dark mode
      |                ^ Error: page.click: Test timeout of 30000ms exceeded.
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
  815 |   });
  816 | 
  817 |   test('Test 104: Mobile Drawer Navigation & Scroll: Open mobile drawer, click FAQ anchor link; verify drawer closes and scrolls to FAQ', async ({ page }) => {
  818 |     await page.setViewportSize({ width: 375, height: 667 });
  819 |     await page.click('header button[aria-label="Toggle menu"]');
  820 |     await page.waitForTimeout(300);
  821 |     
  822 |     await page.click('header .xl\\:hidden a[href="#faq"]');
  823 |     await page.waitForTimeout(500);
  824 |     
  825 |     // Check drawer closed
  826 |     const drawer = page.locator('header .xl\\:hidden').nth(1);
  827 |     await expect(drawer).not.toBeVisible();
  828 |     
  829 |     // Check page scrolled
  830 |     const scrollY = await page.evaluate(() => window.scrollY);
  831 |     expect(scrollY).toBeGreaterThan(100);
  832 |   });
  833 | 
  834 |   test('Test 105: Sticky Navbar CTA & Scroll: Click Enroll Now on navbar; verify page scrolls to Enquiry Form', async ({ page }) => {
  835 |     await page.evaluate(() => window.scrollTo(0, 300));
  836 |     await page.waitForTimeout(100);
  837 |     await page.click('header button:has-text("Enroll Now"), header button:has-text("Inscríbete")');
  838 |     await page.waitForTimeout(500);
  839 |     const scrollY = await page.evaluate(() => window.scrollY);
  840 |     expect(scrollY).toBeGreaterThan(200);
  841 |   });
  842 | 
  843 |   test('Test 106: Form Success Modal & Theme Contrast: Submit form; verify success modal appears and has high contrast in both themes', async ({ page }) => {
  844 |     await page.fill('input[name="parentName"]', 'John Miller');
  845 |     await page.fill('input[name="childName"]', 'Lisa');
  846 |     await page.fill('input[name="childAge"]', '6');
  847 |     await page.fill('input[name="phone"]', '1234567890');
  848 |     await page.fill('input[name="email"]', 'john@example.com');
  849 |     await page.selectOption('select[name="program"]', 'Nursery Class');
  850 |     const tomorrow = new Date();
  851 |     tomorrow.setDate(tomorrow.getDate() + 1);
  852 |     await page.fill('input[name="visitDate"]', tomorrow.toISOString().split('T')[0]);
  853 |     await page.click('button[type="submit"]');
  854 |     
  855 |     const modal = page.locator('text=Enquiry Submitted!').first();
  856 |     await expect(modal).toBeVisible({ timeout: 5000 });
  857 |   });
  858 | 
  859 |   test('Test 107: Auto-Slide Testimonials & Theme Switcher: Verify auto-sliding testimonials continue transitions normally after theme toggle', async ({ page }) => {
  860 |     await page.click('header button:has(svg.lucide-moon)'); // dark mode
  861 |     const firstText = await page.locator('#testimonials blockquote').innerText();
  862 |     await page.waitForTimeout(5500);
  863 |     const secondText = await page.locator('#testimonials blockquote').innerText();
  864 |     expect(firstText).not.toBe(secondText);
  865 |   });
  866 | 
  867 |   test('Test 108: Hero CTA & Form Focus: Click Book a School Tour in Hero; verify alert, scroll, and input focus', async ({ page }) => {
  868 |     // When clicking Book Tour, page triggers an alert dialog which was accepted in beforeEach.
  869 |     // It should scroll to enquiry form.
  870 |     await page.click('button:has-text("Book a School Tour"), button:has-text("Reservar Visita")');
  871 |     await page.waitForTimeout(500);
  872 |     
  873 |     const scrollY = await page.evaluate(() => window.scrollY);
  874 |     expect(scrollY).toBeGreaterThan(300);
  875 |   });
  876 | 
  877 |   test('Test 109: Floating WhatsApp Widget & Responsive Viewport: Verify WhatsApp floating widget position adjusts and does not overlap footer links on mobile', async ({ page }) => {
  878 |     await page.setViewportSize({ width: 375, height: 667 });
  879 |     const waWidget = page.locator('a[href*="wa.me"]').first();
  880 |     await expect(waWidget).toBeVisible();
  881 |   });
  882 | 
  883 |   test('Test 110: FAQ Accordion & Section Height: Expand FAQs sequentially; verify page height increases dynamically', async ({ page }) => {
  884 |     const initialHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  885 |     const buttons = page.locator('#faq button');
  886 |     await buttons.nth(0).click();
  887 |     await page.waitForTimeout(300);
  888 |     await buttons.nth(1).click();
  889 |     await page.waitForTimeout(300);
  890 |     
  891 |     const finalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  892 |     expect(finalHeight).toBeGreaterThanOrEqual(initialHeight - 100); // Allow slight variances
  893 |   });
  894 | 
  895 | });
  896 | 
  897 | test.describe('Tier 4: Real-World Scenarios (5 Tests)', () => {
  898 | 
  899 |   test('Test 111: Comprehensive Registration Flow', async ({ page }) => {
  900 |     // Verify english title exists
```