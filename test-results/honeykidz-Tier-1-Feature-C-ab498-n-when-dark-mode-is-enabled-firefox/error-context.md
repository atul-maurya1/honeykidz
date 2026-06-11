# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 1: Feature Coverage (50 Tests) >> Test 41: Verify dark mode button displays Sun icon when dark mode is enabled
- Location: tests\honeykidz.spec.js:332:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('header svg.lucide-sun')
Expected: visible
Error: strict mode violation: locator('header svg.lucide-sun') resolved to 2 elements:
    1) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-sun w-5 h-5 text-honey">…</svg> aka getByRole('button', { name: 'Switch to light mode' })
    2) <svg width="24" height="24" fill="none" stroke-width="2" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" class="lucide lucide-sun w-5 h-5 text-honey">…</svg> aka locator('svg').nth(4)

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('header svg.lucide-sun')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - img [ref=e7]
      - generic [ref=e11]: "News:"
    - generic [ref=e12]:
      - generic [ref=e13] [cursor=pointer]:
        - generic [ref=e14]: 🎉 Admission Open for Academic Year 2026-27! Get 15% Early Bird Discount on Registrations.
        - generic [ref=e15]: ✨ Join us for our Open House and School Tour this Saturday from 10:00 AM to 2:00 PM!
        - generic [ref=e16]: 🐝 Summer Camp registrations are now live! Limited slots available for active learning.
        - generic [ref=e17]: "🏆 HoneyKidz rated as the #1 International Preschool for Early Childhood Care & Education."
      - generic [ref=e18] [cursor=pointer]:
        - generic [ref=e19]: 🎉 Admission Open for Academic Year 2026-27! Get 15% Early Bird Discount on Registrations.
        - generic [ref=e20]: ✨ Join us for our Open House and School Tour this Saturday from 10:00 AM to 2:00 PM!
        - generic [ref=e21]: 🐝 Summer Camp registrations are now live! Limited slots available for active learning.
        - generic [ref=e22]: "🏆 HoneyKidz rated as the #1 International Preschool for Early Childhood Care & Education."
    - button "Close Announcement Ticker" [ref=e23]:
      - img [ref=e24]
  - banner [ref=e27]:
    - generic [ref=e29]:
      - link "🐝 ✨ HoneyKidz" [ref=e30] [cursor=pointer]:
        - /url: "#home"
        - generic [ref=e31]:
          - generic [ref=e32]: 🐝
          - generic [ref=e33]: ✨
        - generic [ref=e34]: HoneyKidz
      - navigation [ref=e35]:
        - link "Home" [ref=e36] [cursor=pointer]:
          - /url: "#home"
        - link "About" [ref=e37] [cursor=pointer]:
          - /url: "#about"
        - link "Programs" [ref=e38] [cursor=pointer]:
          - /url: "#programs"
        - link "Facilities" [ref=e39] [cursor=pointer]:
          - /url: "#facilities"
        - link "Timeline" [ref=e40] [cursor=pointer]:
          - /url: "#timeline"
        - link "Gallery" [ref=e41] [cursor=pointer]:
          - /url: "#gallery"
        - link "Tour" [ref=e42] [cursor=pointer]:
          - /url: "#tour"
        - link "Testimonials" [ref=e43] [cursor=pointer]:
          - /url: "#testimonials"
        - link "FAQ" [ref=e44] [cursor=pointer]:
          - /url: "#faq"
        - link "Contact" [ref=e45] [cursor=pointer]:
          - /url: "#contact"
      - generic [ref=e46]:
        - button "Switch to light mode" [active] [ref=e47]:
          - img [ref=e48]
        - button "Enroll Now" [ref=e58]:
          - generic [ref=e59]:
            - img [ref=e60]
            - text: Enroll Now
  - main [ref=e63]:
    - generic [ref=e64]:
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
      - generic [ref=e65]:
        - generic [ref=e66]:
          - generic [ref=e67]:
            - generic [ref=e68]:
              - img [ref=e69]
              - generic [ref=e74]: HoneyKidz Preschool & Activity Center
            - heading "Where Little Minds Grow Big Dreams" [level=1] [ref=e75]:
              - text: Where Little Minds Grow
              - generic [ref=e76]:
                - text: Big Dreams
                - img [ref=e77]
            - paragraph [ref=e79]: Nurturing creativity, confidence, and curiosity through joyful early learning.
            - generic [ref=e80]:
              - button "Enroll Now" [ref=e81]:
                - img [ref=e82]
                - generic [ref=e84]: Enroll Now
              - button "Book a School Tour" [ref=e85]:
                - img [ref=e86]
                - generic [ref=e91]: Book a School Tour
          - generic [ref=e93]:
            - generic [ref=e97]:
              - generic [ref=e98]: 🎨
              - img [ref=e100]
              - generic [ref=e120]:
                - img [ref=e121]
                - generic [ref=e126]: Joyful Learning!
            - generic [ref=e127]:
              - generic [ref=e128]: 🧸
              - generic [ref=e129]: Playful
            - generic [ref=e130]:
              - generic [ref=e131]: 📚
              - generic [ref=e132]: Trustworthy
        - generic [ref=e134]:
          - generic [ref=e135]:
            - generic [ref=e136]: 👶
            - heading "195+" [level=3] [ref=e137]:
              - generic [ref=e138]: 195+
            - paragraph [ref=e139]: Happy Students
          - generic [ref=e140]:
            - generic [ref=e141]: 👩‍🏫
            - heading "39+" [level=3] [ref=e142]:
              - generic [ref=e143]: 39+
            - paragraph [ref=e144]: Qualified Teachers
          - generic [ref=e145]:
            - generic [ref=e146]: 🎓
            - heading "10+" [level=3] [ref=e147]:
              - generic [ref=e148]: 10+
            - paragraph [ref=e149]: Years Experience
      - generic:
        - img
    - generic [ref=e151]:
      - generic [ref=e152]:
        - heading "About HoneyKidz" [level=2] [ref=e153]
        - paragraph [ref=e155]: Where learning meets laughter and kids grow in a loving, warm, and secure environment.
      - generic [ref=e156]:
        - generic [ref=e157]:
          - heading "Welcome to HoneyKidz Preschool" [level=3] [ref=e158]
          - paragraph [ref=e159]: At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.
          - paragraph [ref=e160]: With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.
          - generic [ref=e161]:
            - generic [ref=e162]:
              - img [ref=e164]
              - heading "Our Mission" [level=4] [ref=e166]
              - paragraph [ref=e167]: To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.
            - generic [ref=e168]:
              - img [ref=e170]
              - heading "Our Vision" [level=4] [ref=e174]
              - paragraph [ref=e175]: To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.
        - generic [ref=e179]:
          - generic [ref=e180]:
            - generic [ref=e181] [cursor=pointer]: 🎨🧩🧸
            - generic [ref=e182]: Active Toddler Class
          - generic [ref=e183]:
            - generic [ref=e184]: 100%
            - generic [ref=e185]:
              - heading "Child Development Centered" [level=5] [ref=e186]
              - paragraph [ref=e187]: Inquiry-led play style
      - generic [ref=e188]:
        - generic [ref=e189]:
          - heading "Why Choose HoneyKidz?" [level=3] [ref=e190]
          - paragraph [ref=e191]: We offer more than just daycare. We provide a launchpad for your child's future.
        - generic [ref=e192]:
          - generic [ref=e193]:
            - img [ref=e195]
            - heading "100% Safe & Secure" [level=4] [ref=e197]
            - paragraph [ref=e198]: CCTV-monitored classrooms, childproof facilities, and trained medical support.
          - generic [ref=e199]:
            - img [ref=e201]
            - heading "Play-Based Curriculum" [level=4] [ref=e205]
            - paragraph [ref=e206]: Inquiry-led international teaching methods blending STEM with arts and active play.
          - generic [ref=e207]:
            - img [ref=e209]
            - heading "Certified Educators" [level=4] [ref=e214]
            - paragraph [ref=e215]: Highly qualified, warm-hearted, and CPR-certified child care specialists.
          - generic [ref=e216]:
            - img [ref=e218]
            - heading "Holistic Development" [level=4] [ref=e221]
            - paragraph [ref=e222]: Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.
      - generic [ref=e224]:
        - generic [ref=e226]:
          - img [ref=e227]
          - generic [ref=e229]: 👩‍💼
        - generic [ref=e230]:
          - heading "Message from the Founder" [level=3] [ref=e231]
          - blockquote [ref=e232]: "\"Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.\""
          - generic [ref=e233]:
            - heading "Dr. Clara Honey" [level=4] [ref=e234]
            - paragraph [ref=e235]: Founder & Executive Director, Ph.D. in Child Development
    - generic [ref=e237]:
      - generic [ref=e238]:
        - heading "Our Academic Programs" [level=2] [ref=e239]
        - paragraph [ref=e241]: Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.
      - generic [ref=e242]:
        - generic [ref=e243]:
          - generic [ref=e245]:
            - generic [ref=e246]:
              - img [ref=e248]
              - heading "Play Group" [level=3] [ref=e259]
            - generic [ref=e260]:
              - generic [ref=e261]: "Age: 1.5 - 2.5 Years"
              - generic [ref=e262]: "Duration: 3 Hours / Day"
            - list [ref=e263]:
              - listitem [ref=e264]:
                - img [ref=e266]
                - generic [ref=e268]: Sensory Development
              - listitem [ref=e269]:
                - img [ref=e271]
                - generic [ref=e273]: Basic Socialization
              - listitem [ref=e274]:
                - img [ref=e276]
                - generic [ref=e278]: Storytelling & Rhymes
              - listitem [ref=e279]:
                - img [ref=e281]
                - generic [ref=e283]: Fine Motor Activities
          - button "Enroll Now" [ref=e285]:
            - generic [ref=e286]: Enroll Now
            - img [ref=e287]
        - generic [ref=e290]:
          - generic [ref=e292]:
            - generic [ref=e293]:
              - img [ref=e295]
              - heading "Nursery" [level=3] [ref=e303]
            - generic [ref=e304]:
              - generic [ref=e305]: "Age: 2.5 - 3.5 Years"
              - generic [ref=e306]: "Duration: 3.5 Hours / Day"
            - list [ref=e307]:
              - listitem [ref=e308]:
                - img [ref=e310]
                - generic [ref=e312]: Language & Phonics
              - listitem [ref=e313]:
                - img [ref=e315]
                - generic [ref=e317]: Creative Arts & Crafts
              - listitem [ref=e318]:
                - img [ref=e320]
                - generic [ref=e322]: Pre-writing Skills
              - listitem [ref=e323]:
                - img [ref=e325]
                - generic [ref=e327]: Basic Numeracy Intro
          - button "Enroll Now" [ref=e329]:
            - generic [ref=e330]: Enroll Now
            - img [ref=e331]
        - generic [ref=e334]:
          - generic [ref=e336]:
            - generic [ref=e337]:
              - img [ref=e339]
              - heading "Junior KG" [level=3] [ref=e348]
            - generic [ref=e349]:
              - generic [ref=e350]: "Age: 3.5 - 4.5 Years"
              - generic [ref=e351]: "Duration: 4 Hours / Day"
            - list [ref=e352]:
              - listitem [ref=e353]:
                - img [ref=e355]
                - generic [ref=e357]: Structured Literacy
              - listitem [ref=e358]:
                - img [ref=e360]
                - generic [ref=e362]: Mathematical Thinking
              - listitem [ref=e363]:
                - img [ref=e365]
                - generic [ref=e367]: EVS / Science Intro
              - listitem [ref=e368]:
                - img [ref=e370]
                - generic [ref=e372]: Bilingual Expression
          - button "Enroll Now" [ref=e374]:
            - generic [ref=e375]: Enroll Now
            - img [ref=e376]
        - generic [ref=e379]:
          - generic [ref=e381]:
            - generic [ref=e382]:
              - img [ref=e384]
              - heading "Senior KG" [level=3] [ref=e390]
            - generic [ref=e391]:
              - generic [ref=e392]: "Age: 4.5 - 5.5 Years"
              - generic [ref=e393]: "Duration: 4 Hours / Day"
            - list [ref=e394]:
              - listitem [ref=e395]:
                - img [ref=e397]
                - generic [ref=e399]: Advanced Phonics
              - listitem [ref=e400]:
                - img [ref=e402]
                - generic [ref=e404]: Problem Solving Labs
              - listitem [ref=e405]:
                - img [ref=e407]
                - generic [ref=e409]: Global Citizenship
              - listitem [ref=e410]:
                - img [ref=e412]
                - generic [ref=e414]: Primary Prep Program
          - button "Enroll Now" [ref=e416]:
            - generic [ref=e417]: Enroll Now
            - img [ref=e418]
        - generic [ref=e421]:
          - generic [ref=e423]:
            - generic [ref=e424]:
              - img [ref=e426]
              - heading "Activity Classes" [level=3] [ref=e433]
            - generic [ref=e434]:
              - generic [ref=e435]: "Age: 3.0 - 10.0 Years"
              - generic [ref=e436]: "Duration: Flexible / Evenings"
            - list [ref=e437]:
              - listitem [ref=e438]:
                - img [ref=e440]
                - generic [ref=e442]: Music, Dance & Rhythm
              - listitem [ref=e443]:
                - img [ref=e445]
                - generic [ref=e447]: Keyboard & Piano Intro
              - listitem [ref=e448]:
                - img [ref=e450]
                - generic [ref=e452]: Speech & Drama
              - listitem [ref=e453]:
                - img [ref=e455]
                - generic [ref=e457]: Robotics & Coding Basics
          - button "Enroll Now" [ref=e459]:
            - generic [ref=e460]: Enroll Now
            - img [ref=e461]
        - generic [ref=e464]:
          - generic [ref=e466]:
            - generic [ref=e467]:
              - img [ref=e469]
              - heading "Summer Camp" [level=3] [ref=e474]
            - generic [ref=e475]:
              - generic [ref=e476]: "Age: 2.0 - 12.0 Years"
              - generic [ref=e477]: "Duration: 4 Weeks / Seasonal"
            - list [ref=e478]:
              - listitem [ref=e479]:
                - img [ref=e481]
                - generic [ref=e483]: Outdoor Adventure Labs
              - listitem [ref=e484]:
                - img [ref=e486]
                - generic [ref=e488]: Puppet Making & Arts
              - listitem [ref=e489]:
                - img [ref=e491]
                - generic [ref=e493]: Swimming & Splash Play
              - listitem [ref=e494]:
                - img [ref=e496]
                - generic [ref=e498]: Interactive Science Magic
          - button "Enroll Now" [ref=e500]:
            - generic [ref=e501]: Enroll Now
            - img [ref=e502]
    - generic [ref=e506]:
      - generic [ref=e507]:
        - heading "Premium Facilities" [level=2] [ref=e508]
        - paragraph [ref=e510]: Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.
      - generic [ref=e511]:
        - generic [ref=e512]:
          - img [ref=e514]
          - heading "Smart Classrooms" [level=3] [ref=e517]
          - paragraph [ref=e518]: Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.
        - generic [ref=e519]:
          - img [ref=e521]
          - heading "Indoor Play Area" [level=3] [ref=e526]
          - paragraph [ref=e527]: Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.
        - generic [ref=e528]:
          - img [ref=e530]
          - heading "Outdoor Playground" [level=3] [ref=e535]
          - paragraph [ref=e536]: Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.
        - generic [ref=e537]:
          - img [ref=e539]
          - heading "Art & Craft Room" [level=3] [ref=e545]
          - paragraph [ref=e546]: Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.
        - generic [ref=e547]:
          - img [ref=e549]
          - heading "Music & Dance Studio" [level=3] [ref=e553]
          - paragraph [ref=e554]: Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.
        - generic [ref=e555]:
          - img [ref=e557]
          - heading "Library & Story Zone" [level=3] [ref=e560]
          - paragraph [ref=e561]: Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.
        - generic [ref=e562]:
          - img [ref=e564]
          - heading "Safety & CCTV" [level=3] [ref=e566]
          - paragraph [ref=e567]: Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.
        - generic [ref=e568]:
          - img [ref=e570]
          - heading "Medical Assistance" [level=3] [ref=e574]
          - paragraph [ref=e575]: On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.
    - generic [ref=e577]:
      - generic [ref=e578]:
        - heading "Announcements & Event Calendar" [level=2] [ref=e579]
        - paragraph [ref=e581]: Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.
      - generic [ref=e582]:
        - generic [ref=e583]:
          - generic [ref=e584] [cursor=pointer]:
            - generic [ref=e585]:
              - generic [ref=e586]: "13"
              - generic [ref=e587]: JUN
            - generic [ref=e588]:
              - generic [ref=e589]: Saturday • 10:00 AM - 02:00 PM
              - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e590]
          - generic [ref=e591] [cursor=pointer]:
            - generic [ref=e592]:
              - generic [ref=e593]: "15"
              - generic [ref=e594]: JUN
            - generic [ref=e595]:
              - generic [ref=e596]: Monday • 09:00 AM - 01:00 PM
              - heading "Active Summer Camp Kickoff" [level=3] [ref=e597]
          - generic [ref=e598] [cursor=pointer]:
            - generic [ref=e599]:
              - generic [ref=e600]: "21"
              - generic [ref=e601]: JUN
            - generic [ref=e602]:
              - generic [ref=e603]: Sunday • 11:00 AM - 01:00 PM
              - heading "Father's Day Painting Workshop" [level=3] [ref=e604]
          - generic [ref=e605] [cursor=pointer]:
            - generic [ref=e606]:
              - generic [ref=e607]: "26"
              - generic [ref=e608]: JUN
            - generic [ref=e609]:
              - generic [ref=e610]: Friday • 02:00 PM - 05:00 PM
              - heading "KG Graduation & Music Show" [level=3] [ref=e611]
        - generic [ref=e613]:
          - generic [ref=e614]:
            - text: Event Details
            - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e615]
            - paragraph [ref=e616]: Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.
            - generic [ref=e617]:
              - generic [ref=e618]:
                - img [ref=e619]
                - generic [ref=e622]:
                  - generic [ref=e623]: Timings
                  - text: 10:00 AM - 02:00 PM
              - generic [ref=e624]:
                - img [ref=e625]
                - generic [ref=e628]:
                  - generic [ref=e629]: Campus Venue
                  - text: Main Campus Reception
          - button "Add to Calendar" [ref=e630] [cursor=pointer]:
            - img [ref=e631]
            - generic [ref=e636]: Add to Calendar
    - generic [ref=e638]:
      - generic [ref=e639]:
        - heading "Daily Activities Timeline" [level=2] [ref=e640]
        - paragraph [ref=e642]: A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.
      - generic [ref=e645]:
        - generic [ref=e646]:
          - generic [ref=e647]: "1"
          - generic [ref=e649]:
            - generic [ref=e650]:
              - generic [ref=e651]: 👋
              - generic [ref=e652]: 08:30 AM - 09:00 AM
            - heading "Morning Welcome & Assembly" [level=3] [ref=e653]
            - paragraph [ref=e654]: Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.
        - generic [ref=e655]:
          - generic [ref=e656]: "2"
          - generic [ref=e658]:
            - generic [ref=e659]:
              - generic [ref=e660]: 🧠
              - generic [ref=e661]: 09:00 AM - 10:30 AM
            - heading "Cognitive Learning Sessions" [level=3] [ref=e662]
            - paragraph [ref=e663]: Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.
        - generic [ref=e664]:
          - generic [ref=e665]: "3"
          - generic [ref=e667]:
            - generic [ref=e668]:
              - generic [ref=e669]: 📚
              - generic [ref=e670]: 10:30 AM - 11:00 AM
            - heading "Story Telling & Vocabulary" [level=3] [ref=e671]
            - paragraph [ref=e672]: Interactive puppet storytelling and role-play sessions that build social vocabulary.
        - generic [ref=e673]:
          - generic [ref=e674]: "4"
          - generic [ref=e676]:
            - generic [ref=e677]:
              - generic [ref=e678]: 🍎
              - generic [ref=e679]: 11:00 AM - 11:30 AM
            - heading "Nutritional Lunch Break" [level=3] [ref=e680]
            - paragraph [ref=e681]: Healthy meals prepared in-house. Teaching table manners and self-feeding habits.
        - generic [ref=e682]:
          - generic [ref=e683]: "5"
          - generic [ref=e685]:
            - generic [ref=e686]:
              - generic [ref=e687]: 🎨
              - generic [ref=e688]: 11:30 AM - 12:30 PM
            - heading "Creative Arts & Music" [level=3] [ref=e689]
            - paragraph [ref=e690]: Messy clay crafting, easel painting, playing instruments, and free-flow dancing.
        - generic [ref=e691]:
          - generic [ref=e692]: "6"
          - generic [ref=e694]:
            - generic [ref=e695]:
              - generic [ref=e696]: 🏃‍♂️
              - generic [ref=e697]: 12:30 PM - 01:30 PM
            - heading "Outdoor Sandbox & Playground" [level=3] [ref=e698]
            - paragraph [ref=e699]: Active cycling, sensory play in sandboxes, water splash play, and slides.
        - generic [ref=e700]:
          - generic [ref=e701]: "7"
          - generic [ref=e703]:
            - generic [ref=e704]:
              - generic [ref=e705]: ✨
              - generic [ref=e706]: 01:30 PM - 02:00 PM
            - heading "Reflection & Goodbye" [level=3] [ref=e707]
            - paragraph [ref=e708]: Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.
    - generic [ref=e710]:
      - generic [ref=e711]:
        - heading "Interactive Gallery" [level=2] [ref=e712]
        - paragraph [ref=e714]: Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.
      - generic [ref=e715]:
        - button "All" [ref=e716]
        - button "Activities" [ref=e717]
        - button "Events" [ref=e718]
        - button "Classrooms" [ref=e719]
        - button "Celebrations" [ref=e720]
        - button "Sports" [ref=e721]
      - generic [ref=e722]:
        - generic [ref=e723] [cursor=pointer]:
          - img "Math Blocks Class" [ref=e724]
          - generic [ref=e726]:
            - generic [ref=e727]:
              - text: Classrooms
              - heading "Math Blocks Class" [level=4] [ref=e728]
            - img [ref=e730]
        - generic [ref=e735] [cursor=pointer]:
          - img "Easel Painting Fun" [ref=e736]
          - generic [ref=e738]:
            - generic [ref=e739]:
              - text: Activities
              - heading "Easel Painting Fun" [level=4] [ref=e740]
            - img [ref=e742]
        - generic [ref=e747] [cursor=pointer]:
          - img "Soccer Outdoor Training" [ref=e748]
          - generic [ref=e750]:
            - generic [ref=e751]:
              - text: Sports
              - heading "Soccer Outdoor Training" [level=4] [ref=e752]
            - img [ref=e754]
        - generic [ref=e759] [cursor=pointer]:
          - img "Balloon Party Celebration" [ref=e760]
          - generic [ref=e762]:
            - generic [ref=e763]:
              - text: Celebrations
              - heading "Balloon Party Celebration" [level=4] [ref=e764]
            - img [ref=e766]
        - generic [ref=e771] [cursor=pointer]:
          - img "Interactive Museum Visit" [ref=e772]
          - generic [ref=e774]:
            - generic [ref=e775]:
              - text: Events
              - heading "Interactive Museum Visit" [level=4] [ref=e776]
            - img [ref=e778]
        - generic [ref=e783] [cursor=pointer]:
          - img "Creative Reading Circles" [ref=e784]
          - generic [ref=e786]:
            - generic [ref=e787]:
              - text: Classrooms
              - heading "Creative Reading Circles" [level=4] [ref=e788]
            - img [ref=e790]
        - generic [ref=e795] [cursor=pointer]:
          - img "Hula Hoop Gym Class" [ref=e796]
          - generic [ref=e798]:
            - generic [ref=e799]:
              - text: Sports
              - heading "Hula Hoop Gym Class" [level=4] [ref=e800]
            - img [ref=e802]
        - generic [ref=e807] [cursor=pointer]:
          - img "Colorful Confetti Celebration" [ref=e808]
          - generic [ref=e810]:
            - generic [ref=e811]:
              - text: Celebrations
              - heading "Colorful Confetti Celebration" [level=4] [ref=e812]
            - img [ref=e814]
        - generic [ref=e819] [cursor=pointer]:
          - img "Sensory Learning Toys" [ref=e820]
          - generic [ref=e822]:
            - generic [ref=e823]:
              - text: Activities
              - heading "Sensory Learning Toys" [level=4] [ref=e824]
            - img [ref=e826]
    - generic [ref=e832]:
      - generic [ref=e833]:
        - heading "Virtual School Tour" [level=2] [ref=e834]
        - paragraph [ref=e836]: Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.
      - generic [ref=e837]:
        - img "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview" [ref=e838]
        - generic [ref=e839]:
          - button "Play Virtual Tour" [ref=e840] [cursor=pointer]:
            - img [ref=e842]
          - generic [ref=e844]: Play Virtual Tour
    - generic [ref=e846]:
      - generic [ref=e847]:
        - heading "Parent Testimonials" [level=2] [ref=e848]
        - paragraph [ref=e850]: Read how families experience the love, learning, and progress at HoneyKidz.
      - generic [ref=e851]:
        - generic:
          - img
        - generic [ref=e853]:
          - generic [ref=e854]:
            - img [ref=e855]
            - img [ref=e857]
            - img [ref=e859]
            - img [ref=e861]
            - img [ref=e863]
          - blockquote [ref=e865]: "\"HoneyKidz has been an absolute blessing for Leo. His vocabulary has blossomed, and he rushes to get ready for school every morning! The teachers genuinely care for each toddler's growth.\""
          - generic [ref=e866]: 👩‍🦰
          - generic [ref=e867]:
            - heading "Sarah Jenkins" [level=4] [ref=e868]
            - paragraph [ref=e869]: Mother of Leo (Nursery)
        - generic [ref=e870]:
          - button "Previous Testimonial" [ref=e871]:
            - img [ref=e872]
          - generic [ref=e874]:
            - button "Go to testimonial 1" [ref=e875]
            - button "Go to testimonial 2" [ref=e876]
            - button "Go to testimonial 3" [ref=e877]
            - button "Go to testimonial 4" [ref=e878]
          - button "Next Testimonial" [ref=e879]:
            - img [ref=e880]
    - generic [ref=e883]:
      - generic [ref=e884]:
        - heading "Our Pride & Achievements" [level=2] [ref=e885]
        - paragraph [ref=e887]: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
      - generic [ref=e888]:
        - generic [ref=e889]:
          - generic [ref=e890]: ❤️
          - heading "39%" [level=3] [ref=e891]:
            - generic [ref=e892]: 39%
          - paragraph [ref=e893]: Parent Satisfaction
        - generic [ref=e894]:
          - generic [ref=e895]: 🧪
          - heading "9+" [level=3] [ref=e896]:
            - generic [ref=e897]: 9+
          - paragraph [ref=e898]: Creative Labs & Studios
        - generic [ref=e899]:
          - generic [ref=e900]: 🎓
          - heading "39+" [level=3] [ref=e901]:
            - generic [ref=e902]: 39+
          - paragraph [ref=e903]: Preschool Alumni Kids
        - generic [ref=e904]:
          - generic [ref=e905]: 🛡️
          - heading "0" [level=3] [ref=e906]
          - paragraph [ref=e907]: Safety Incidents
      - generic [ref=e908]:
        - heading "Prestigious Awards & Certifications" [level=3] [ref=e909]
        - generic [ref=e910]:
          - generic [ref=e911]:
            - img [ref=e913]
            - generic [ref=e920]: "2024"
            - heading "Early Education Excellence Award" [level=4] [ref=e921]
            - paragraph [ref=e922]: Awarded by the Global Care Association for interactive play curriculum.
          - generic [ref=e923]:
            - img [ref=e925]
            - generic [ref=e928]: "2025"
            - heading "Gold Safety & Hygiene Certification" [level=4] [ref=e929]
            - paragraph [ref=e930]: Certified with 5-star ranking for fully children-proof infrastructure.
          - generic [ref=e931]:
            - img [ref=e933]
            - generic [ref=e935]: "2026"
            - heading "Top 10 International Preschools Rank" [level=4] [ref=e936]
            - paragraph [ref=e937]: Recognized as a leading bilingual early preschool by Education Today.
    - generic [ref=e939]:
      - generic [ref=e940]:
        - heading "Admission Process" [level=2] [ref=e941]
        - paragraph [ref=e943]: Four simple, stress-free steps to enroll your child into the HoneyKidz family.
      - generic [ref=e944]:
        - generic [ref=e946]:
          - generic [ref=e947]: "01"
          - img [ref=e949]
          - heading "Submit Enquiry" [level=3] [ref=e956]
          - paragraph [ref=e957]: Fill out our quick online enquiry form below with your basic contact information and child details.
        - generic [ref=e958]:
          - generic [ref=e959]: "02"
          - img [ref=e961]
          - heading "Schedule Visit" [level=3] [ref=e966]
          - paragraph [ref=e967]: Book a school tour online or coordinate with our team to explore classrooms and meet teachers.
        - generic [ref=e968]:
          - generic [ref=e969]: "03"
          - img [ref=e971]
          - heading "Meet Our Team" [level=3] [ref=e976]
          - paragraph [ref=e977]: Discuss your child's habits, interests, and developmental milestones with our expert counselors.
        - generic [ref=e978]:
          - generic [ref=e979]: "04"
          - img [ref=e981]
          - heading "Confirm Admission" [level=3] [ref=e984]
          - paragraph [ref=e985]: Submit the registration forms, complete tuition verification, and secure your toddler's slot.
      - paragraph [ref=e987]: Need help? Contact our Admissions Office directly.
    - generic [ref=e989]:
      - generic [ref=e990]:
        - heading "Frequently Asked Questions" [level=2] [ref=e991]
        - paragraph [ref=e993]: Got questions? We've compiled quick answers to the most common queries from parents.
      - generic [ref=e994]:
        - button "What age groups do you accept?" [ref=e996] [cursor=pointer]:
          - generic [ref=e997]:
            - img [ref=e998]
            - generic [ref=e1002]: What age groups do you accept?
          - img [ref=e1004]
        - button "What are the school timings?" [ref=e1007] [cursor=pointer]:
          - generic [ref=e1008]:
            - img [ref=e1009]
            - generic [ref=e1013]: What are the school timings?
          - img [ref=e1015]
        - button "How can I apply for admission?" [ref=e1018] [cursor=pointer]:
          - generic [ref=e1019]:
            - img [ref=e1020]
            - generic [ref=e1024]: How can I apply for admission?
          - img [ref=e1026]
        - button "Is safe transportation available?" [ref=e1029] [cursor=pointer]:
          - generic [ref=e1030]:
            - img [ref=e1031]
            - generic [ref=e1035]: Is safe transportation available?
          - img [ref=e1037]
        - button "What is the teacher-to-child ratio?" [ref=e1040] [cursor=pointer]:
          - generic [ref=e1041]:
            - img [ref=e1042]
            - generic [ref=e1046]: What is the teacher-to-child ratio?
          - img [ref=e1048]
        - button "Are meals provided on campus?" [ref=e1051] [cursor=pointer]:
          - generic [ref=e1052]:
            - img [ref=e1053]
            - generic [ref=e1057]: Are meals provided on campus?
          - img [ref=e1059]
    - generic [ref=e1063]:
      - generic [ref=e1064]:
        - generic [ref=e1065]:
          - img [ref=e1066]
          - generic [ref=e1071]: Admission is open
        - heading "Admission Enquiry" [level=2] [ref=e1072]
        - paragraph [ref=e1074]: Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.
        - generic [ref=e1075]:
          - generic [ref=e1076]:
            - generic [ref=e1077]: 📞
            - generic [ref=e1078]: "Admissions: +1 (555) 123-4567"
          - generic [ref=e1079]:
            - generic [ref=e1080]: 📧
            - generic [ref=e1081]: admissions@honeykidz.edu
          - generic [ref=e1082]:
            - generic [ref=e1083]: 🕒
            - generic [ref=e1084]: "Mon - Sat: 08:00 AM - 04:00 PM"
      - generic [ref=e1087]:
        - generic [ref=e1088]:
          - generic [ref=e1089]:
            - generic [ref=e1090]: Parent's Full Name *
            - textbox [ref=e1091]
          - generic [ref=e1092]:
            - generic [ref=e1093]: Child's Name *
            - textbox [ref=e1094]
        - generic [ref=e1095]:
          - generic [ref=e1096]:
            - generic [ref=e1097]: Child's Age (Years) *
            - spinbutton [ref=e1098]
          - generic [ref=e1099]:
            - generic [ref=e1100]: Phone Number *
            - textbox "e.g. 5551234567" [ref=e1101]
        - generic [ref=e1102]:
          - generic [ref=e1103]: Email Address *
          - textbox [ref=e1104]
        - generic [ref=e1105]:
          - generic [ref=e1106]:
            - generic [ref=e1107]: Program Interested In *
            - combobox [ref=e1108]:
              - option "Select a Program" [selected]
              - option "Play Group"
              - option "Nursery"
              - option "Junior KG"
              - option "Senior KG"
              - option "Activity Classes"
              - option "Summer Camp"
          - generic [ref=e1109]:
            - generic [ref=e1110]: Preferred Visit Date *
            - textbox [ref=e1111]
        - generic [ref=e1112]:
          - generic [ref=e1113]: Your Message (Optional)
          - textbox [ref=e1114]
        - button "Submit Enquiry" [ref=e1115] [cursor=pointer]:
          - img [ref=e1116]
          - generic [ref=e1119]: Submit Enquiry
    - generic [ref=e1121]:
      - generic [ref=e1122]:
        - heading "Contact HoneyKidz" [level=2] [ref=e1123]
        - paragraph [ref=e1125]: Plan a visit, drop a message, or connect with our campus managers directly.
      - generic [ref=e1126]:
        - generic [ref=e1127]:
          - img [ref=e1129]
          - heading "Our Campus Address" [level=3] [ref=e1132]
          - paragraph [ref=e1133]: 123 Joyful Lane, Honey Valley
          - paragraph [ref=e1134]: San Francisco, CA 94102
        - generic [ref=e1135]:
          - img [ref=e1137]
          - heading "Phone Contacts" [level=3] [ref=e1139]
          - paragraph [ref=e1140]: "Office: +1 (555) 123-4567"
          - paragraph [ref=e1141]: "Direct: +1 (555) 987-6543"
        - generic [ref=e1142]:
          - img [ref=e1144]
          - heading "Email Enquiries" [level=3] [ref=e1147]
          - paragraph [ref=e1148]: hello@honeykidz.edu
          - paragraph [ref=e1149]: admissions@honeykidz.edu
        - generic [ref=e1150]:
          - img [ref=e1152]
          - heading "Operating Hours" [level=3] [ref=e1155]
          - paragraph [ref=e1156]: "Mon - Fri: 08:00 AM - 04:00 PM"
          - paragraph [ref=e1157]: "Saturday: 09:00 AM - 01:00 PM"
      - generic [ref=e1158]:
        - iframe [ref=e1160]:
          
        - generic [ref=e1161]:
          - generic [ref=e1162]:
            - heading "Join Our Community" [level=3] [ref=e1163]
            - paragraph [ref=e1164]: We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.
          - generic [ref=e1165]:
            - link "Facebook Link" [ref=e1166] [cursor=pointer]:
              - /url: https://facebook.com
              - img [ref=e1167]
            - link "Instagram Link" [ref=e1169] [cursor=pointer]:
              - /url: https://instagram.com
              - img [ref=e1170]
            - link "Twitter Link" [ref=e1174] [cursor=pointer]:
              - /url: https://twitter.com
              - img [ref=e1175]
            - link "Youtube Link" [ref=e1177] [cursor=pointer]:
              - /url: https://youtube.com
              - img [ref=e1178]
          - generic [ref=e1180]: "#HoneyKidzMoments"
  - contentinfo [ref=e1181]:
    - generic [ref=e1182]:
      - generic [ref=e1183]:
        - generic [ref=e1184]:
          - link "🐝 HoneyKidz" [ref=e1185] [cursor=pointer]:
            - /url: "#home"
            - generic [ref=e1187]: 🐝
            - generic [ref=e1188]: HoneyKidz
          - paragraph [ref=e1189]: Nurturing creativity, confidence, and curiosity through joyful learning.
          - button "Online Admission" [ref=e1190]:
            - img [ref=e1191]
            - generic [ref=e1193]: Online Admission
        - generic [ref=e1194]:
          - heading "Quick Links" [level=3] [ref=e1195]
          - list [ref=e1196]:
            - listitem [ref=e1197]:
              - link "Home" [ref=e1198] [cursor=pointer]:
                - /url: "#home"
            - listitem [ref=e1199]:
              - link "About Us" [ref=e1200] [cursor=pointer]:
                - /url: "#about"
            - listitem [ref=e1201]:
              - link "Facilities" [ref=e1202] [cursor=pointer]:
                - /url: "#facilities"
            - listitem [ref=e1203]:
              - link "Gallery" [ref=e1204] [cursor=pointer]:
                - /url: "#gallery"
            - listitem [ref=e1205]:
              - link "Virtual Tour" [ref=e1206] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=e1207]:
              - link "Testimonials" [ref=e1208] [cursor=pointer]:
                - /url: "#testimonials"
            - listitem [ref=e1209]:
              - link "FAQ" [ref=e1210] [cursor=pointer]:
                - /url: "#faq"
            - listitem [ref=e1211]:
              - link "Contact" [ref=e1212] [cursor=pointer]:
                - /url: "#contact"
        - generic [ref=e1213]:
          - heading "Our Programs" [level=3] [ref=e1214]
          - list [ref=e1215]:
            - listitem [ref=e1216]:
              - link "Play Group" [ref=e1217] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1218]:
              - link "Nursery Class" [ref=e1219] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1220]:
              - link "Junior KG" [ref=e1221] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1222]:
              - link "Senior KG" [ref=e1223] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1224]:
              - link "Activity Classes" [ref=e1225] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1226]:
              - link "Summer Camp" [ref=e1227] [cursor=pointer]:
                - /url: "#programs"
        - generic [ref=e1228]:
          - heading "Newsletter" [level=3] [ref=e1229]
          - paragraph [ref=e1230]: Stay updated on event calendars and parenting workshops.
          - generic [ref=e1231]:
            - textbox "Enter your email" [ref=e1232]
            - button [ref=e1233]:
              - img [ref=e1234]
      - generic [ref=e1237]:
        - generic [ref=e1238]: © 2026 HoneyKidz. All Rights Reserved.
        - generic [ref=e1240]: Designed with love by HoneyKidz Dev Team.
  - button "Contact us on WhatsApp" [ref=e1242] [cursor=pointer]:
    - generic: Chat with us! 💬
    - img [ref=e1243]
```

# Test source

```ts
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
> 336 |     await expect(page.locator('header svg.lucide-sun')).toBeVisible();
      |                                                         ^ Error: expect(locator).toBeVisible() failed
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
```