# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 1: Feature Coverage (50 Tests) >> Test 18: Verify scrolling down the page retains the navbar at the top (sticky position)
- Location: tests\honeykidz.spec.js:155:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 41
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
        - button "Switch to dark mode" [ref=e47]:
          - img [ref=e48]
        - button "Enroll Now" [ref=e50]:
          - generic [ref=e51]:
            - img [ref=e52]
            - text: Enroll Now
  - main [ref=e55]:
    - generic [ref=e56]:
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
      - generic [ref=e57]:
        - generic [ref=e58]:
          - generic [ref=e59]:
            - generic [ref=e60]:
              - img [ref=e61]
              - generic [ref=e66]: HoneyKidz Preschool & Activity Center
            - heading "Where Little Minds Grow Big Dreams" [level=1] [ref=e67]:
              - text: Where Little Minds Grow
              - generic [ref=e68]:
                - text: Big Dreams
                - img [ref=e69]
            - paragraph [ref=e71]: Nurturing creativity, confidence, and curiosity through joyful early learning.
            - generic [ref=e72]:
              - button "Enroll Now" [ref=e73]:
                - img [ref=e74]
                - generic [ref=e76]: Enroll Now
              - button "Book a School Tour" [ref=e77]:
                - img [ref=e78]
                - generic [ref=e83]: Book a School Tour
          - generic [ref=e85]:
            - generic [ref=e89]:
              - generic [ref=e90]: 🎨
              - img [ref=e92]
              - generic [ref=e112]:
                - img [ref=e113]
                - generic [ref=e118]: Joyful Learning!
            - generic [ref=e119]:
              - generic [ref=e120]: 🧸
              - generic [ref=e121]: Playful
            - generic [ref=e122]:
              - generic [ref=e123]: 📚
              - generic [ref=e124]: Trustworthy
        - generic [ref=e126]:
          - generic [ref=e127]:
            - generic [ref=e128]: 👶
            - heading "315+" [level=3] [ref=e129]:
              - generic [ref=e130]: 315+
            - paragraph [ref=e131]: Happy Students
          - generic [ref=e132]:
            - generic [ref=e133]: 👩‍🏫
            - heading "50+" [level=3] [ref=e134]:
              - generic [ref=e135]: 50+
            - paragraph [ref=e136]: Qualified Teachers
          - generic [ref=e137]:
            - generic [ref=e138]: 🎓
            - heading "10+" [level=3] [ref=e139]:
              - generic [ref=e140]: 10+
            - paragraph [ref=e141]: Years Experience
      - generic:
        - img
    - generic [ref=e143]:
      - generic [ref=e144]:
        - heading "About HoneyKidz" [level=2] [ref=e145]
        - paragraph [ref=e147]: Where learning meets laughter and kids grow in a loving, warm, and secure environment.
      - generic [ref=e148]:
        - generic [ref=e149]:
          - heading "Welcome to HoneyKidz Preschool" [level=3] [ref=e150]
          - paragraph [ref=e151]: At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.
          - paragraph [ref=e152]: With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.
          - generic [ref=e153]:
            - generic [ref=e154]:
              - img [ref=e156]
              - heading "Our Mission" [level=4] [ref=e158]
              - paragraph [ref=e159]: To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.
            - generic [ref=e160]:
              - img [ref=e162]
              - heading "Our Vision" [level=4] [ref=e166]
              - paragraph [ref=e167]: To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.
        - generic [ref=e171]:
          - generic [ref=e172]:
            - generic [ref=e173] [cursor=pointer]: 🎨🧩🧸
            - generic [ref=e174]: Active Toddler Class
          - generic [ref=e175]:
            - generic [ref=e176]: 100%
            - generic [ref=e177]:
              - heading "Child Development Centered" [level=5] [ref=e178]
              - paragraph [ref=e179]: Inquiry-led play style
      - generic [ref=e180]:
        - generic [ref=e181]:
          - heading "Why Choose HoneyKidz?" [level=3] [ref=e182]
          - paragraph [ref=e183]: We offer more than just daycare. We provide a launchpad for your child's future.
        - generic [ref=e184]:
          - generic [ref=e185]:
            - img [ref=e187]
            - heading "100% Safe & Secure" [level=4] [ref=e189]
            - paragraph [ref=e190]: CCTV-monitored classrooms, childproof facilities, and trained medical support.
          - generic [ref=e191]:
            - img [ref=e193]
            - heading "Play-Based Curriculum" [level=4] [ref=e197]
            - paragraph [ref=e198]: Inquiry-led international teaching methods blending STEM with arts and active play.
          - generic [ref=e199]:
            - img [ref=e201]
            - heading "Certified Educators" [level=4] [ref=e206]
            - paragraph [ref=e207]: Highly qualified, warm-hearted, and CPR-certified child care specialists.
          - generic [ref=e208]:
            - img [ref=e210]
            - heading "Holistic Development" [level=4] [ref=e213]
            - paragraph [ref=e214]: Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.
      - generic [ref=e216]:
        - generic [ref=e218]:
          - img [ref=e219]
          - generic [ref=e221]: 👩‍💼
        - generic [ref=e222]:
          - heading "Message from the Founder" [level=3] [ref=e223]
          - blockquote [ref=e224]: "\"Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.\""
          - generic [ref=e225]:
            - heading "Dr. Clara Honey" [level=4] [ref=e226]
            - paragraph [ref=e227]: Founder & Executive Director, Ph.D. in Child Development
    - generic [ref=e229]:
      - generic [ref=e230]:
        - heading "Our Academic Programs" [level=2] [ref=e231]
        - paragraph [ref=e233]: Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.
      - generic [ref=e234]:
        - generic [ref=e235]:
          - generic [ref=e237]:
            - generic [ref=e238]:
              - img [ref=e240]
              - heading "Play Group" [level=3] [ref=e251]
            - generic [ref=e252]:
              - generic [ref=e253]: "Age: 1.5 - 2.5 Years"
              - generic [ref=e254]: "Duration: 3 Hours / Day"
            - list [ref=e255]:
              - listitem [ref=e256]:
                - img [ref=e258]
                - generic [ref=e260]: Sensory Development
              - listitem [ref=e261]:
                - img [ref=e263]
                - generic [ref=e265]: Basic Socialization
              - listitem [ref=e266]:
                - img [ref=e268]
                - generic [ref=e270]: Storytelling & Rhymes
              - listitem [ref=e271]:
                - img [ref=e273]
                - generic [ref=e275]: Fine Motor Activities
          - button "Enroll Now" [ref=e277]:
            - generic [ref=e278]: Enroll Now
            - img [ref=e279]
        - generic [ref=e282]:
          - generic [ref=e284]:
            - generic [ref=e285]:
              - img [ref=e287]
              - heading "Nursery" [level=3] [ref=e295]
            - generic [ref=e296]:
              - generic [ref=e297]: "Age: 2.5 - 3.5 Years"
              - generic [ref=e298]: "Duration: 3.5 Hours / Day"
            - list [ref=e299]:
              - listitem [ref=e300]:
                - img [ref=e302]
                - generic [ref=e304]: Language & Phonics
              - listitem [ref=e305]:
                - img [ref=e307]
                - generic [ref=e309]: Creative Arts & Crafts
              - listitem [ref=e310]:
                - img [ref=e312]
                - generic [ref=e314]: Pre-writing Skills
              - listitem [ref=e315]:
                - img [ref=e317]
                - generic [ref=e319]: Basic Numeracy Intro
          - button "Enroll Now" [ref=e321]:
            - generic [ref=e322]: Enroll Now
            - img [ref=e323]
        - generic [ref=e326]:
          - generic [ref=e328]:
            - generic [ref=e329]:
              - img [ref=e331]
              - heading "Junior KG" [level=3] [ref=e340]
            - generic [ref=e341]:
              - generic [ref=e342]: "Age: 3.5 - 4.5 Years"
              - generic [ref=e343]: "Duration: 4 Hours / Day"
            - list [ref=e344]:
              - listitem [ref=e345]:
                - img [ref=e347]
                - generic [ref=e349]: Structured Literacy
              - listitem [ref=e350]:
                - img [ref=e352]
                - generic [ref=e354]: Mathematical Thinking
              - listitem [ref=e355]:
                - img [ref=e357]
                - generic [ref=e359]: EVS / Science Intro
              - listitem [ref=e360]:
                - img [ref=e362]
                - generic [ref=e364]: Bilingual Expression
          - button "Enroll Now" [ref=e366]:
            - generic [ref=e367]: Enroll Now
            - img [ref=e368]
        - generic [ref=e371]:
          - generic [ref=e373]:
            - generic [ref=e374]:
              - img [ref=e376]
              - heading "Senior KG" [level=3] [ref=e382]
            - generic [ref=e383]:
              - generic [ref=e384]: "Age: 4.5 - 5.5 Years"
              - generic [ref=e385]: "Duration: 4 Hours / Day"
            - list [ref=e386]:
              - listitem [ref=e387]:
                - img [ref=e389]
                - generic [ref=e391]: Advanced Phonics
              - listitem [ref=e392]:
                - img [ref=e394]
                - generic [ref=e396]: Problem Solving Labs
              - listitem [ref=e397]:
                - img [ref=e399]
                - generic [ref=e401]: Global Citizenship
              - listitem [ref=e402]:
                - img [ref=e404]
                - generic [ref=e406]: Primary Prep Program
          - button "Enroll Now" [ref=e408]:
            - generic [ref=e409]: Enroll Now
            - img [ref=e410]
        - generic [ref=e413]:
          - generic [ref=e415]:
            - generic [ref=e416]:
              - img [ref=e418]
              - heading "Activity Classes" [level=3] [ref=e425]
            - generic [ref=e426]:
              - generic [ref=e427]: "Age: 3.0 - 10.0 Years"
              - generic [ref=e428]: "Duration: Flexible / Evenings"
            - list [ref=e429]:
              - listitem [ref=e430]:
                - img [ref=e432]
                - generic [ref=e434]: Music, Dance & Rhythm
              - listitem [ref=e435]:
                - img [ref=e437]
                - generic [ref=e439]: Keyboard & Piano Intro
              - listitem [ref=e440]:
                - img [ref=e442]
                - generic [ref=e444]: Speech & Drama
              - listitem [ref=e445]:
                - img [ref=e447]
                - generic [ref=e449]: Robotics & Coding Basics
          - button "Enroll Now" [ref=e451]:
            - generic [ref=e452]: Enroll Now
            - img [ref=e453]
        - generic [ref=e456]:
          - generic [ref=e458]:
            - generic [ref=e459]:
              - img [ref=e461]
              - heading "Summer Camp" [level=3] [ref=e466]
            - generic [ref=e467]:
              - generic [ref=e468]: "Age: 2.0 - 12.0 Years"
              - generic [ref=e469]: "Duration: 4 Weeks / Seasonal"
            - list [ref=e470]:
              - listitem [ref=e471]:
                - img [ref=e473]
                - generic [ref=e475]: Outdoor Adventure Labs
              - listitem [ref=e476]:
                - img [ref=e478]
                - generic [ref=e480]: Puppet Making & Arts
              - listitem [ref=e481]:
                - img [ref=e483]
                - generic [ref=e485]: Swimming & Splash Play
              - listitem [ref=e486]:
                - img [ref=e488]
                - generic [ref=e490]: Interactive Science Magic
          - button "Enroll Now" [ref=e492]:
            - generic [ref=e493]: Enroll Now
            - img [ref=e494]
    - generic [ref=e498]:
      - generic [ref=e499]:
        - heading "Premium Facilities" [level=2] [ref=e500]
        - paragraph [ref=e502]: Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.
      - generic [ref=e503]:
        - generic [ref=e504]:
          - img [ref=e506]
          - heading "Smart Classrooms" [level=3] [ref=e509]
          - paragraph [ref=e510]: Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.
        - generic [ref=e511]:
          - img [ref=e513]
          - heading "Indoor Play Area" [level=3] [ref=e518]
          - paragraph [ref=e519]: Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.
        - generic [ref=e520]:
          - img [ref=e522]
          - heading "Outdoor Playground" [level=3] [ref=e527]
          - paragraph [ref=e528]: Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.
        - generic [ref=e529]:
          - img [ref=e531]
          - heading "Art & Craft Room" [level=3] [ref=e537]
          - paragraph [ref=e538]: Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.
        - generic [ref=e539]:
          - img [ref=e541]
          - heading "Music & Dance Studio" [level=3] [ref=e545]
          - paragraph [ref=e546]: Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.
        - generic [ref=e547]:
          - img [ref=e549]
          - heading "Library & Story Zone" [level=3] [ref=e552]
          - paragraph [ref=e553]: Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.
        - generic [ref=e554]:
          - img [ref=e556]
          - heading "Safety & CCTV" [level=3] [ref=e558]
          - paragraph [ref=e559]: Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.
        - generic [ref=e560]:
          - img [ref=e562]
          - heading "Medical Assistance" [level=3] [ref=e566]
          - paragraph [ref=e567]: On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.
    - generic [ref=e569]:
      - generic [ref=e570]:
        - heading "Announcements & Event Calendar" [level=2] [ref=e571]
        - paragraph [ref=e573]: Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.
      - generic [ref=e574]:
        - generic [ref=e575]:
          - generic [ref=e576] [cursor=pointer]:
            - generic [ref=e577]:
              - generic [ref=e578]: "13"
              - generic [ref=e579]: JUN
            - generic [ref=e580]:
              - generic [ref=e581]: Saturday • 10:00 AM - 02:00 PM
              - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e582]
          - generic [ref=e583] [cursor=pointer]:
            - generic [ref=e584]:
              - generic [ref=e585]: "15"
              - generic [ref=e586]: JUN
            - generic [ref=e587]:
              - generic [ref=e588]: Monday • 09:00 AM - 01:00 PM
              - heading "Active Summer Camp Kickoff" [level=3] [ref=e589]
          - generic [ref=e590] [cursor=pointer]:
            - generic [ref=e591]:
              - generic [ref=e592]: "21"
              - generic [ref=e593]: JUN
            - generic [ref=e594]:
              - generic [ref=e595]: Sunday • 11:00 AM - 01:00 PM
              - heading "Father's Day Painting Workshop" [level=3] [ref=e596]
          - generic [ref=e597] [cursor=pointer]:
            - generic [ref=e598]:
              - generic [ref=e599]: "26"
              - generic [ref=e600]: JUN
            - generic [ref=e601]:
              - generic [ref=e602]: Friday • 02:00 PM - 05:00 PM
              - heading "KG Graduation & Music Show" [level=3] [ref=e603]
        - generic [ref=e605]:
          - generic [ref=e606]:
            - text: Event Details
            - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e607]
            - paragraph [ref=e608]: Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.
            - generic [ref=e609]:
              - generic [ref=e610]:
                - img [ref=e611]
                - generic [ref=e614]:
                  - generic [ref=e615]: Timings
                  - text: 10:00 AM - 02:00 PM
              - generic [ref=e616]:
                - img [ref=e617]
                - generic [ref=e620]:
                  - generic [ref=e621]: Campus Venue
                  - text: Main Campus Reception
          - button "Add to Calendar" [ref=e622] [cursor=pointer]:
            - img [ref=e623]
            - generic [ref=e628]: Add to Calendar
    - generic [ref=e630]:
      - generic [ref=e631]:
        - heading "Daily Activities Timeline" [level=2] [ref=e632]
        - paragraph [ref=e634]: A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.
      - generic [ref=e637]:
        - generic [ref=e638]:
          - generic [ref=e639]: "1"
          - generic [ref=e641]:
            - generic [ref=e642]:
              - generic [ref=e643]: 👋
              - generic [ref=e644]: 08:30 AM - 09:00 AM
            - heading "Morning Welcome & Assembly" [level=3] [ref=e645]
            - paragraph [ref=e646]: Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.
        - generic [ref=e647]:
          - generic [ref=e648]: "2"
          - generic [ref=e650]:
            - generic [ref=e651]:
              - generic [ref=e652]: 🧠
              - generic [ref=e653]: 09:00 AM - 10:30 AM
            - heading "Cognitive Learning Sessions" [level=3] [ref=e654]
            - paragraph [ref=e655]: Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.
        - generic [ref=e656]:
          - generic [ref=e657]: "3"
          - generic [ref=e659]:
            - generic [ref=e660]:
              - generic [ref=e661]: 📚
              - generic [ref=e662]: 10:30 AM - 11:00 AM
            - heading "Story Telling & Vocabulary" [level=3] [ref=e663]
            - paragraph [ref=e664]: Interactive puppet storytelling and role-play sessions that build social vocabulary.
        - generic [ref=e665]:
          - generic [ref=e666]: "4"
          - generic [ref=e668]:
            - generic [ref=e669]:
              - generic [ref=e670]: 🍎
              - generic [ref=e671]: 11:00 AM - 11:30 AM
            - heading "Nutritional Lunch Break" [level=3] [ref=e672]
            - paragraph [ref=e673]: Healthy meals prepared in-house. Teaching table manners and self-feeding habits.
        - generic [ref=e674]:
          - generic [ref=e675]: "5"
          - generic [ref=e677]:
            - generic [ref=e678]:
              - generic [ref=e679]: 🎨
              - generic [ref=e680]: 11:30 AM - 12:30 PM
            - heading "Creative Arts & Music" [level=3] [ref=e681]
            - paragraph [ref=e682]: Messy clay crafting, easel painting, playing instruments, and free-flow dancing.
        - generic [ref=e683]:
          - generic [ref=e684]: "6"
          - generic [ref=e686]:
            - generic [ref=e687]:
              - generic [ref=e688]: 🏃‍♂️
              - generic [ref=e689]: 12:30 PM - 01:30 PM
            - heading "Outdoor Sandbox & Playground" [level=3] [ref=e690]
            - paragraph [ref=e691]: Active cycling, sensory play in sandboxes, water splash play, and slides.
        - generic [ref=e692]:
          - generic [ref=e693]: "7"
          - generic [ref=e695]:
            - generic [ref=e696]:
              - generic [ref=e697]: ✨
              - generic [ref=e698]: 01:30 PM - 02:00 PM
            - heading "Reflection & Goodbye" [level=3] [ref=e699]
            - paragraph [ref=e700]: Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.
    - generic [ref=e702]:
      - generic [ref=e703]:
        - heading "Interactive Gallery" [level=2] [ref=e704]
        - paragraph [ref=e706]: Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.
      - generic [ref=e707]:
        - button "All" [ref=e708]
        - button "Activities" [ref=e709]
        - button "Events" [ref=e710]
        - button "Classrooms" [ref=e711]
        - button "Celebrations" [ref=e712]
        - button "Sports" [ref=e713]
      - generic [ref=e714]:
        - generic [ref=e715] [cursor=pointer]:
          - img "Math Blocks Class" [ref=e716]
          - generic [ref=e718]:
            - generic [ref=e719]:
              - text: Classrooms
              - heading "Math Blocks Class" [level=4] [ref=e720]
            - img [ref=e722]
        - generic [ref=e727] [cursor=pointer]:
          - img "Easel Painting Fun" [ref=e728]
          - generic [ref=e730]:
            - generic [ref=e731]:
              - text: Activities
              - heading "Easel Painting Fun" [level=4] [ref=e732]
            - img [ref=e734]
        - generic [ref=e739] [cursor=pointer]:
          - img "Soccer Outdoor Training" [ref=e740]
          - generic [ref=e742]:
            - generic [ref=e743]:
              - text: Sports
              - heading "Soccer Outdoor Training" [level=4] [ref=e744]
            - img [ref=e746]
        - generic [ref=e751] [cursor=pointer]:
          - img "Balloon Party Celebration" [ref=e752]
          - generic [ref=e754]:
            - generic [ref=e755]:
              - text: Celebrations
              - heading "Balloon Party Celebration" [level=4] [ref=e756]
            - img [ref=e758]
        - generic [ref=e763] [cursor=pointer]:
          - img "Interactive Museum Visit" [ref=e764]
          - generic [ref=e766]:
            - generic [ref=e767]:
              - text: Events
              - heading "Interactive Museum Visit" [level=4] [ref=e768]
            - img [ref=e770]
        - generic [ref=e775] [cursor=pointer]:
          - img "Creative Reading Circles" [ref=e776]
          - generic [ref=e778]:
            - generic [ref=e779]:
              - text: Classrooms
              - heading "Creative Reading Circles" [level=4] [ref=e780]
            - img [ref=e782]
        - generic [ref=e787] [cursor=pointer]:
          - img "Hula Hoop Gym Class" [ref=e788]
          - generic [ref=e790]:
            - generic [ref=e791]:
              - text: Sports
              - heading "Hula Hoop Gym Class" [level=4] [ref=e792]
            - img [ref=e794]
        - generic [ref=e799] [cursor=pointer]:
          - img "Colorful Confetti Celebration" [ref=e800]
          - generic [ref=e802]:
            - generic [ref=e803]:
              - text: Celebrations
              - heading "Colorful Confetti Celebration" [level=4] [ref=e804]
            - img [ref=e806]
        - generic [ref=e811] [cursor=pointer]:
          - img "Sensory Learning Toys" [ref=e812]
          - generic [ref=e814]:
            - generic [ref=e815]:
              - text: Activities
              - heading "Sensory Learning Toys" [level=4] [ref=e816]
            - img [ref=e818]
    - generic [ref=e824]:
      - generic [ref=e825]:
        - heading "Virtual School Tour" [level=2] [ref=e826]
        - paragraph [ref=e828]: Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.
      - generic [ref=e829]:
        - img "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview" [ref=e830]
        - generic [ref=e831]:
          - button "Play Virtual Tour" [ref=e832] [cursor=pointer]:
            - img [ref=e834]
          - generic [ref=e836]: Play Virtual Tour
    - generic [ref=e838]:
      - generic [ref=e839]:
        - heading "Parent Testimonials" [level=2] [ref=e840]
        - paragraph [ref=e842]: Read how families experience the love, learning, and progress at HoneyKidz.
      - generic [ref=e843]:
        - generic:
          - img
        - generic [ref=e845]:
          - generic [ref=e846]:
            - img [ref=e847]
            - img [ref=e849]
            - img [ref=e851]
            - img [ref=e853]
            - img [ref=e855]
          - blockquote [ref=e857]: "\"HoneyKidz has been an absolute blessing for Leo. His vocabulary has blossomed, and he rushes to get ready for school every morning! The teachers genuinely care for each toddler's growth.\""
          - generic [ref=e858]: 👩‍🦰
          - generic [ref=e859]:
            - heading "Sarah Jenkins" [level=4] [ref=e860]
            - paragraph [ref=e861]: Mother of Leo (Nursery)
        - generic [ref=e862]:
          - button "Previous Testimonial" [ref=e863]:
            - img [ref=e864]
          - generic [ref=e866]:
            - button "Go to testimonial 1" [ref=e867]
            - button "Go to testimonial 2" [ref=e868]
            - button "Go to testimonial 3" [ref=e869]
            - button "Go to testimonial 4" [ref=e870]
          - button "Next Testimonial" [ref=e871]:
            - img [ref=e872]
    - generic [ref=e875]:
      - generic [ref=e876]:
        - heading "Our Pride & Achievements" [level=2] [ref=e877]
        - paragraph [ref=e879]: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
      - generic [ref=e880]:
        - generic [ref=e881]:
          - generic [ref=e882]: ❤️
          - heading "62%" [level=3] [ref=e883]:
            - generic [ref=e884]: 62%
          - paragraph [ref=e885]: Parent Satisfaction
        - generic [ref=e886]:
          - generic [ref=e887]: 🧪
          - heading "11+" [level=3] [ref=e888]:
            - generic [ref=e889]: 11+
          - paragraph [ref=e890]: Creative Labs & Studios
        - generic [ref=e891]:
          - generic [ref=e892]: 🎓
          - heading "62+" [level=3] [ref=e893]:
            - generic [ref=e894]: 62+
          - paragraph [ref=e895]: Preschool Alumni Kids
        - generic [ref=e896]:
          - generic [ref=e897]: 🛡️
          - heading "0" [level=3] [ref=e898]
          - paragraph [ref=e899]: Safety Incidents
      - generic [ref=e900]:
        - heading "Prestigious Awards & Certifications" [level=3] [ref=e901]
        - generic [ref=e902]:
          - generic [ref=e903]:
            - img [ref=e905]
            - generic [ref=e912]: "2024"
            - heading "Early Education Excellence Award" [level=4] [ref=e913]
            - paragraph [ref=e914]: Awarded by the Global Care Association for interactive play curriculum.
          - generic [ref=e915]:
            - img [ref=e917]
            - generic [ref=e920]: "2025"
            - heading "Gold Safety & Hygiene Certification" [level=4] [ref=e921]
            - paragraph [ref=e922]: Certified with 5-star ranking for fully children-proof infrastructure.
          - generic [ref=e923]:
            - img [ref=e925]
            - generic [ref=e927]: "2026"
            - heading "Top 10 International Preschools Rank" [level=4] [ref=e928]
            - paragraph [ref=e929]: Recognized as a leading bilingual early preschool by Education Today.
    - generic [ref=e931]:
      - generic [ref=e932]:
        - heading "Admission Process" [level=2] [ref=e933]
        - paragraph [ref=e935]: Four simple, stress-free steps to enroll your child into the HoneyKidz family.
      - generic [ref=e936]:
        - generic [ref=e938]:
          - generic [ref=e939]: "01"
          - img [ref=e941]
          - heading "Submit Enquiry" [level=3] [ref=e948]
          - paragraph [ref=e949]: Fill out our quick online enquiry form below with your basic contact information and child details.
        - generic [ref=e950]:
          - generic [ref=e951]: "02"
          - img [ref=e953]
          - heading "Schedule Visit" [level=3] [ref=e958]
          - paragraph [ref=e959]: Book a school tour online or coordinate with our team to explore classrooms and meet teachers.
        - generic [ref=e960]:
          - generic [ref=e961]: "03"
          - img [ref=e963]
          - heading "Meet Our Team" [level=3] [ref=e968]
          - paragraph [ref=e969]: Discuss your child's habits, interests, and developmental milestones with our expert counselors.
        - generic [ref=e970]:
          - generic [ref=e971]: "04"
          - img [ref=e973]
          - heading "Confirm Admission" [level=3] [ref=e976]
          - paragraph [ref=e977]: Submit the registration forms, complete tuition verification, and secure your toddler's slot.
      - paragraph [ref=e979]: Need help? Contact our Admissions Office directly.
    - generic [ref=e981]:
      - generic [ref=e982]:
        - heading "Frequently Asked Questions" [level=2] [ref=e983]
        - paragraph [ref=e985]: Got questions? We've compiled quick answers to the most common queries from parents.
      - generic [ref=e986]:
        - button "What age groups do you accept?" [ref=e988] [cursor=pointer]:
          - generic [ref=e989]:
            - img [ref=e990]
            - generic [ref=e994]: What age groups do you accept?
          - img [ref=e996]
        - button "What are the school timings?" [ref=e999] [cursor=pointer]:
          - generic [ref=e1000]:
            - img [ref=e1001]
            - generic [ref=e1005]: What are the school timings?
          - img [ref=e1007]
        - button "How can I apply for admission?" [ref=e1010] [cursor=pointer]:
          - generic [ref=e1011]:
            - img [ref=e1012]
            - generic [ref=e1016]: How can I apply for admission?
          - img [ref=e1018]
        - button "Is safe transportation available?" [ref=e1021] [cursor=pointer]:
          - generic [ref=e1022]:
            - img [ref=e1023]
            - generic [ref=e1027]: Is safe transportation available?
          - img [ref=e1029]
        - button "What is the teacher-to-child ratio?" [ref=e1032] [cursor=pointer]:
          - generic [ref=e1033]:
            - img [ref=e1034]
            - generic [ref=e1038]: What is the teacher-to-child ratio?
          - img [ref=e1040]
        - button "Are meals provided on campus?" [ref=e1043] [cursor=pointer]:
          - generic [ref=e1044]:
            - img [ref=e1045]
            - generic [ref=e1049]: Are meals provided on campus?
          - img [ref=e1051]
    - generic [ref=e1055]:
      - generic [ref=e1056]:
        - generic [ref=e1057]:
          - img [ref=e1058]
          - generic [ref=e1063]: Admission is open
        - heading "Admission Enquiry" [level=2] [ref=e1064]
        - paragraph [ref=e1066]: Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.
        - generic [ref=e1067]:
          - generic [ref=e1068]:
            - generic [ref=e1069]: 📞
            - generic [ref=e1070]: "Admissions: +1 (555) 123-4567"
          - generic [ref=e1071]:
            - generic [ref=e1072]: 📧
            - generic [ref=e1073]: admissions@honeykidz.edu
          - generic [ref=e1074]:
            - generic [ref=e1075]: 🕒
            - generic [ref=e1076]: "Mon - Sat: 08:00 AM - 04:00 PM"
      - generic [ref=e1079]:
        - generic [ref=e1080]:
          - generic [ref=e1081]:
            - generic [ref=e1082]: Parent's Full Name *
            - textbox [ref=e1083]
          - generic [ref=e1084]:
            - generic [ref=e1085]: Child's Name *
            - textbox [ref=e1086]
        - generic [ref=e1087]:
          - generic [ref=e1088]:
            - generic [ref=e1089]: Child's Age (Years) *
            - spinbutton [ref=e1090]
          - generic [ref=e1091]:
            - generic [ref=e1092]: Phone Number *
            - textbox "e.g. 5551234567" [ref=e1093]
        - generic [ref=e1094]:
          - generic [ref=e1095]: Email Address *
          - textbox [ref=e1096]
        - generic [ref=e1097]:
          - generic [ref=e1098]:
            - generic [ref=e1099]: Program Interested In *
            - combobox [ref=e1100]:
              - option "Select a Program" [selected]
              - option "Play Group"
              - option "Nursery"
              - option "Junior KG"
              - option "Senior KG"
              - option "Activity Classes"
              - option "Summer Camp"
          - generic [ref=e1101]:
            - generic [ref=e1102]: Preferred Visit Date *
            - textbox [ref=e1103]
        - generic [ref=e1104]:
          - generic [ref=e1105]: Your Message (Optional)
          - textbox [ref=e1106]
        - button "Submit Enquiry" [ref=e1107] [cursor=pointer]:
          - img [ref=e1108]
          - generic [ref=e1111]: Submit Enquiry
    - generic [ref=e1113]:
      - generic [ref=e1114]:
        - heading "Contact HoneyKidz" [level=2] [ref=e1115]
        - paragraph [ref=e1117]: Plan a visit, drop a message, or connect with our campus managers directly.
      - generic [ref=e1118]:
        - generic [ref=e1119]:
          - img [ref=e1121]
          - heading "Our Campus Address" [level=3] [ref=e1124]
          - paragraph [ref=e1125]: 123 Joyful Lane, Honey Valley
          - paragraph [ref=e1126]: San Francisco, CA 94102
        - generic [ref=e1127]:
          - img [ref=e1129]
          - heading "Phone Contacts" [level=3] [ref=e1131]
          - paragraph [ref=e1132]: "Office: +1 (555) 123-4567"
          - paragraph [ref=e1133]: "Direct: +1 (555) 987-6543"
        - generic [ref=e1134]:
          - img [ref=e1136]
          - heading "Email Enquiries" [level=3] [ref=e1139]
          - paragraph [ref=e1140]: hello@honeykidz.edu
          - paragraph [ref=e1141]: admissions@honeykidz.edu
        - generic [ref=e1142]:
          - img [ref=e1144]
          - heading "Operating Hours" [level=3] [ref=e1147]
          - paragraph [ref=e1148]: "Mon - Fri: 08:00 AM - 04:00 PM"
          - paragraph [ref=e1149]: "Saturday: 09:00 AM - 01:00 PM"
      - generic [ref=e1150]:
        - iframe [ref=e1152]:
          
        - generic [ref=e1153]:
          - generic [ref=e1154]:
            - heading "Join Our Community" [level=3] [ref=e1155]
            - paragraph [ref=e1156]: We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.
          - generic [ref=e1157]:
            - link "Facebook Link" [ref=e1158] [cursor=pointer]:
              - /url: https://facebook.com
              - img [ref=e1159]
            - link "Instagram Link" [ref=e1161] [cursor=pointer]:
              - /url: https://instagram.com
              - img [ref=e1162]
            - link "Twitter Link" [ref=e1166] [cursor=pointer]:
              - /url: https://twitter.com
              - img [ref=e1167]
            - link "Youtube Link" [ref=e1169] [cursor=pointer]:
              - /url: https://youtube.com
              - img [ref=e1170]
          - generic [ref=e1172]: "#HoneyKidzMoments"
  - contentinfo [ref=e1173]:
    - generic [ref=e1174]:
      - generic [ref=e1175]:
        - generic [ref=e1176]:
          - link "🐝 HoneyKidz" [ref=e1177] [cursor=pointer]:
            - /url: "#home"
            - generic [ref=e1179]: 🐝
            - generic [ref=e1180]: HoneyKidz
          - paragraph [ref=e1181]: Nurturing creativity, confidence, and curiosity through joyful learning.
          - button "Online Admission" [ref=e1182]:
            - img [ref=e1183]
            - generic [ref=e1185]: Online Admission
        - generic [ref=e1186]:
          - heading "Quick Links" [level=3] [ref=e1187]
          - list [ref=e1188]:
            - listitem [ref=e1189]:
              - link "Home" [ref=e1190] [cursor=pointer]:
                - /url: "#home"
            - listitem [ref=e1191]:
              - link "About Us" [ref=e1192] [cursor=pointer]:
                - /url: "#about"
            - listitem [ref=e1193]:
              - link "Facilities" [ref=e1194] [cursor=pointer]:
                - /url: "#facilities"
            - listitem [ref=e1195]:
              - link "Gallery" [ref=e1196] [cursor=pointer]:
                - /url: "#gallery"
            - listitem [ref=e1197]:
              - link "Virtual Tour" [ref=e1198] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=e1199]:
              - link "Testimonials" [ref=e1200] [cursor=pointer]:
                - /url: "#testimonials"
            - listitem [ref=e1201]:
              - link "FAQ" [ref=e1202] [cursor=pointer]:
                - /url: "#faq"
            - listitem [ref=e1203]:
              - link "Contact" [ref=e1204] [cursor=pointer]:
                - /url: "#contact"
        - generic [ref=e1205]:
          - heading "Our Programs" [level=3] [ref=e1206]
          - list [ref=e1207]:
            - listitem [ref=e1208]:
              - link "Play Group" [ref=e1209] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1210]:
              - link "Nursery Class" [ref=e1211] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1212]:
              - link "Junior KG" [ref=e1213] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1214]:
              - link "Senior KG" [ref=e1215] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1216]:
              - link "Activity Classes" [ref=e1217] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1218]:
              - link "Summer Camp" [ref=e1219] [cursor=pointer]:
                - /url: "#programs"
        - generic [ref=e1220]:
          - heading "Newsletter" [level=3] [ref=e1221]
          - paragraph [ref=e1222]: Stay updated on event calendars and parenting workshops.
          - generic [ref=e1223]:
            - textbox "Enter your email" [ref=e1224]
            - button [ref=e1225]:
              - img [ref=e1226]
      - generic [ref=e1229]:
        - generic [ref=e1230]: © 2026 HoneyKidz. All Rights Reserved.
        - generic [ref=e1232]: Designed with love by HoneyKidz Dev Team.
  - button "Contact us on WhatsApp" [ref=e1234] [cursor=pointer]:
    - generic: Chat with us! 💬
    - img [ref=e1235]
```

# Test source

```ts
  59  |     const logoColor = await page.locator('header span.text-honey').evaluate(el => getComputedStyle(el).color);
  60  |     expect(logoColor).toBe('rgb(255, 193, 7)');
  61  |   });
  62  | 
  63  |   test('Test 4: Verify Sky Blue hex color is applied on decorative accents', async ({ page }) => {
  64  |     const skyAcc = page.locator('.bg-sky').first();
  65  |     await expect(skyAcc).toBeVisible();
  66  |     const skyBg = await skyAcc.evaluate(el => getComputedStyle(el).backgroundColor);
  67  |     expect(skyBg).toBe('rgb(79, 195, 247)');
  68  |   });
  69  | 
  70  |   test('Test 5: Verify Mint Green background is displayed on successful modal alerts', async ({ page }) => {
  71  |     // Fill out form correctly
  72  |     await page.fill('input[name="parentName"]', 'Sarah Miller');
  73  |     await page.fill('input[name="childName"]', 'Emma Miller');
  74  |     await page.fill('input[name="childAge"]', '4');
  75  |     await page.fill('input[name="phone"]', '1234567890');
  76  |     await page.fill('input[name="email"]', 'sarah@example.com');
  77  |     await page.selectOption('select[name="program"]', 'Play Group');
  78  |     
  79  |     const tomorrow = new Date();
  80  |     tomorrow.setDate(tomorrow.getDate() + 1);
  81  |     await page.fill('input[name="visitDate"]', tomorrow.toISOString().split('T')[0]);
  82  |     await page.fill('textarea[name="message"]', 'Looking forward to meeting you.');
  83  |     
  84  |     await page.click('button[type="submit"]');
  85  |     
  86  |     // Check for success modal checkmark containing mint green styles
  87  |     const modalCheck = page.locator('svg.text-mint, .text-mint').first();
  88  |     await expect(modalCheck).toBeVisible({ timeout: 5000 });
  89  |   });
  90  | 
  91  |   // Feature 2: SVG Integrations (5 tests)
  92  |   test('Test 6: Verify sun SVG element is present in the document', async ({ page }) => {
  93  |     const sunSvg = page.locator('svg').filter({ has: page.locator('path[d*="M12 6.5"]') }).first();
  94  |     await expect(sunSvg).toBeVisible();
  95  |   });
  96  | 
  97  |   test('Test 7: Verify cloud SVGs (two instances) are loaded in the DOM', async ({ page }) => {
  98  |     const cloudCount = await page.locator('svg').filter({ has: page.locator('path[d*="M78 50h-3c-1.3-8.8"]') }).count();
  99  |     expect(cloudCount).toBeGreaterThanOrEqual(1);
  100 |   });
  101 | 
  102 |   test('Test 8: Verify balloon SVGs (two instances) are rendered inside the Hero background', async ({ page }) => {
  103 |     const balloonCount = await page.locator('svg').filter({ has: page.locator('path[d*="M12 2a6 6 0 0 0-6 6c0 3.61"]') }).count();
  104 |     expect(balloonCount).toBeGreaterThanOrEqual(1);
  105 |   });
  106 | 
  107 |   test('Test 9: Verify wave separator SVG exists at the bottom of the Hero section', async ({ page }) => {
  108 |     const waveSeparator = page.locator('svg[viewBox="0 0 1200 120"]');
  109 |     await expect(waveSeparator).toBeVisible();
  110 |   });
  111 | 
  112 |   test('Test 10: Verify underline SVG path is rendered underneath the headline span', async ({ page }) => {
  113 |     const underlineSvg = page.locator('svg[viewBox="0 0 100 10"]');
  114 |     await expect(underlineSvg).toBeVisible();
  115 |   });
  116 | 
  117 |   // Feature 3: Card/Button/Section Rounding (5 tests)
  118 |   test('Test 11: Verify Hero statistics cards have a border-radius of 24px (rounded-3xl)', async ({ page }) => {
  119 |     const radius = await page.locator('#home .rounded-3xl').first().evaluate(el => getComputedStyle(el).borderRadius);
  120 |     expect(radius).toBe('24px');
  121 |   });
  122 | 
  123 |   test('Test 12: Verify Admission Process step cards have a border-radius of 24px (rounded-3xl)', async ({ page }) => {
  124 |     const radius = await page.locator('section:has-text("Admission Process") .rounded-3xl, section:has-text("Paso a Paso") .rounded-3xl').first().evaluate(el => getComputedStyle(el).borderRadius);
  125 |     expect(radius).toBe('24px');
  126 |   });
  127 | 
  128 |   test('Test 13: Verify Gallery grid items are rounded with rounded-3xl (24px)', async ({ page }) => {
  129 |     const radius = await page.locator('#gallery .rounded-3xl').first().evaluate(el => getComputedStyle(el).borderRadius);
  130 |     expect(radius).toBe('24px');
  131 |   });
  132 | 
  133 |   test('Test 14: Verify Testimonial card container has a border-radius of 40px (rounded-[2.5rem])', async ({ page }) => {
  134 |     const radius = await page.locator('#testimonials .rounded-\\[2\\.5rem\\]').evaluate(el => getComputedStyle(el).borderRadius);
  135 |     expect(radius).toBe('40px');
  136 |   });
  137 | 
  138 |   test('Test 15: Verify Enquiry Form card container is styled with rounded-[2.5rem] (40px)', async ({ page }) => {
  139 |     const radius = await page.locator('#enquiry .rounded-\\[2\\.5rem\\]').evaluate(el => getComputedStyle(el).borderRadius);
  140 |     expect(radius).toBe('40px');
  141 |   });
  142 | 
  143 |   // Feature 4: Sticky Navbar (5 tests)
  144 |   test('Test 16: Verify navbar is visible at the top of the viewport on initial page load', async ({ page }) => {
  145 |     await expect(page.locator('header')).toBeVisible();
  146 |   });
  147 | 
  148 |   test('Test 17: Verify navbar header contains logo, desktop links, theme selector, language switcher, and CTAs', async ({ page }) => {
  149 |     const header = page.locator('header');
  150 |     await expect(header.locator('a[href="#home"]').first()).toBeVisible();
  151 |     await expect(header.locator('nav').first()).toBeVisible();
  152 |     await expect(header.locator('button').first()).toBeVisible();
  153 |   });
  154 | 
  155 |   test('Test 18: Verify scrolling down the page retains the navbar at the top (sticky position)', async ({ page }) => {
  156 |     await page.evaluate(() => window.scrollTo(0, 300));
  157 |     await page.waitForTimeout(100);
  158 |     const box = await page.locator('header').boundingBox();
> 159 |     expect(box.y).toBe(0);
      |                   ^ Error: expect(received).toBe(expected) // Object.is equality
  160 |   });
  161 | 
  162 |   test('Test 19: Verify scrolled navbar applies glassmorphism styles (glass class)', async ({ page }) => {
  163 |     await page.evaluate(() => window.scrollTo(0, 300));
  164 |     await page.waitForTimeout(100);
  165 |     await expect(page.locator('header')).toHaveClass(/glass/);
  166 |   });
  167 | 
  168 |   test('Test 20: Verify navbar links have valid anchor href attributes', async ({ page }) => {
  169 |     const links = await page.locator('header nav a').evaluateAll(els => els.map(el => el.getAttribute('href')));
  170 |     for (const href of links) {
  171 |       expect(href.startsWith('#')).toBe(true);
  172 |     }
  173 |   });
  174 | 
  175 |   // Feature 5: Mobile Drawer (5 tests)
  176 |   test('Test 21: Verify hamburger menu button is visible on mobile viewport sizes', async ({ page }) => {
  177 |     await page.setViewportSize({ width: 375, height: 667 });
  178 |     await expect(page.locator('header button[aria-label="Toggle menu"]')).toBeVisible();
  179 |   });
  180 | 
  181 |   test('Test 22: Verify mobile drawer is hidden by default on mobile', async ({ page }) => {
  182 |     await page.setViewportSize({ width: 375, height: 667 });
  183 |     const drawer = page.locator('header .xl\\:hidden').nth(1);
  184 |     await expect(drawer).not.toBeVisible();
  185 |   });
  186 | 
  187 |   test('Test 23: Verify clicking hamburger menu opens the mobile drawer menu', async ({ page }) => {
  188 |     await page.setViewportSize({ width: 375, height: 667 });
  189 |     await page.click('header button[aria-label="Toggle menu"]');
  190 |     await page.waitForTimeout(300);
  191 |     await expect(page.locator('header .xl\\:hidden').last()).toBeVisible();
  192 |   });
  193 | 
  194 |   test('Test 24: Verify mobile drawer contains vertical menu links', async ({ page }) => {
  195 |     await page.setViewportSize({ width: 375, height: 667 });
  196 |     await page.click('header button[aria-label="Toggle menu"]');
  197 |     await page.waitForTimeout(300);
  198 |     const links = page.locator('header .xl\\:hidden a');
  199 |     expect(await links.count()).toBeGreaterThan(0);
  200 |   });
  201 | 
  202 |   test('Test 25: Verify clicking the close X button collapses the mobile drawer', async ({ page }) => {
  203 |     await page.setViewportSize({ width: 375, height: 667 });
  204 |     await page.click('header button[aria-label="Toggle menu"]'); // Open
  205 |     await page.waitForTimeout(300);
  206 |     await page.click('header button[aria-label="Toggle menu"]'); // Close
  207 |     await page.waitForTimeout(300);
  208 |     const drawer = page.locator('header .xl\\:hidden').nth(1);
  209 |     await expect(drawer).not.toBeVisible();
  210 |   });
  211 | 
  212 |   // Feature 6: Sliders/Carousels (5 tests)
  213 |   test('Test 26: Verify first testimonial item is displayed on initial render', async ({ page }) => {
  214 |     const review = page.locator('#testimonials blockquote');
  215 |     await expect(review).toBeVisible();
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
```