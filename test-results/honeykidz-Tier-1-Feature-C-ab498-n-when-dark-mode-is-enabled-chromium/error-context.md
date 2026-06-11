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
      - navigation [ref=e34]:
        - link "Home" [ref=e35] [cursor=pointer]:
          - /url: "#home"
        - link "About" [ref=e36] [cursor=pointer]:
          - /url: "#about"
        - link "Programs" [ref=e37] [cursor=pointer]:
          - /url: "#programs"
        - link "Facilities" [ref=e38] [cursor=pointer]:
          - /url: "#facilities"
        - link "Timeline" [ref=e39] [cursor=pointer]:
          - /url: "#timeline"
        - link "Gallery" [ref=e40] [cursor=pointer]:
          - /url: "#gallery"
        - link "Tour" [ref=e41] [cursor=pointer]:
          - /url: "#tour"
        - link "Testimonials" [ref=e42] [cursor=pointer]:
          - /url: "#testimonials"
        - link "FAQ" [ref=e43] [cursor=pointer]:
          - /url: "#faq"
        - link "Contact" [ref=e44] [cursor=pointer]:
          - /url: "#contact"
      - generic [ref=e45]:
        - button "Switch to light mode" [active] [ref=e46]:
          - img [ref=e47]
        - button "Enroll Now" [ref=e53]:
          - generic [ref=e54]:
            - img [ref=e55]
            - text: Enroll Now
  - main [ref=e58]:
    - generic [ref=e59]:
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
      - generic [ref=e60]:
        - generic [ref=e61]:
          - generic [ref=e62]:
            - generic [ref=e63]:
              - img [ref=e64]
              - generic [ref=e67]: HoneyKidz Preschool & Activity Center
            - heading "Where Little Minds Grow Big Dreams" [level=1] [ref=e68]:
              - text: Where Little Minds Grow
              - generic [ref=e69]:
                - text: Big Dreams
                - img [ref=e70]
            - paragraph [ref=e72]: Nurturing creativity, confidence, and curiosity through joyful early learning.
            - generic [ref=e73]:
              - button "Enroll Now" [ref=e74]:
                - img [ref=e75]
                - generic [ref=e77]: Enroll Now
              - button "Book a School Tour" [ref=e78]:
                - img [ref=e79]
                - generic [ref=e81]: Book a School Tour
          - generic [ref=e83]:
            - generic [ref=e87]:
              - generic [ref=e88]: 🎨
              - img [ref=e90]
              - generic [ref=e110]:
                - img [ref=e111]
                - generic [ref=e114]: Joyful Learning!
            - generic [ref=e115]:
              - generic [ref=e116]: 🧸
              - generic [ref=e117]: Playful
            - generic [ref=e118]:
              - generic [ref=e119]: 📚
              - generic [ref=e120]: Trustworthy
        - generic [ref=e122]:
          - generic [ref=e123]:
            - generic [ref=e124]: 👶
            - heading "140+" [level=3] [ref=e125]:
              - generic [ref=e126]: 140+
            - paragraph [ref=e127]: Happy Students
          - generic [ref=e128]:
            - generic [ref=e129]: 👩‍🏫
            - heading "28+" [level=3] [ref=e130]:
              - generic [ref=e131]: 28+
            - paragraph [ref=e132]: Qualified Teachers
          - generic [ref=e133]:
            - generic [ref=e134]: 🎓
            - heading "10+" [level=3] [ref=e135]:
              - generic [ref=e136]: 10+
            - paragraph [ref=e137]: Years Experience
      - generic:
        - img
    - generic [ref=e139]:
      - generic [ref=e140]:
        - heading "About HoneyKidz" [level=2] [ref=e141]
        - paragraph [ref=e143]: Where learning meets laughter and kids grow in a loving, warm, and secure environment.
      - generic [ref=e144]:
        - generic [ref=e145]:
          - heading "Welcome to HoneyKidz Preschool" [level=3] [ref=e146]
          - paragraph [ref=e147]: At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.
          - paragraph [ref=e148]: With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.
          - generic [ref=e149]:
            - generic [ref=e150]:
              - img [ref=e152]
              - heading "Our Mission" [level=4] [ref=e154]
              - paragraph [ref=e155]: To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.
            - generic [ref=e156]:
              - img [ref=e158]
              - heading "Our Vision" [level=4] [ref=e162]
              - paragraph [ref=e163]: To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.
        - generic [ref=e167]:
          - generic [ref=e168]:
            - generic [ref=e169] [cursor=pointer]: 🎨🧩🧸
            - generic [ref=e170]: Active Toddler Class
          - generic [ref=e171]:
            - generic [ref=e172]: 100%
            - generic [ref=e173]:
              - heading "Child Development Centered" [level=5] [ref=e174]
              - paragraph [ref=e175]: Inquiry-led play style
      - generic [ref=e176]:
        - generic [ref=e177]:
          - heading "Why Choose HoneyKidz?" [level=3] [ref=e178]
          - paragraph [ref=e179]: We offer more than just daycare. We provide a launchpad for your child's future.
        - generic [ref=e180]:
          - generic [ref=e181]:
            - img [ref=e183]
            - heading "100% Safe & Secure" [level=4] [ref=e185]
            - paragraph [ref=e186]: CCTV-monitored classrooms, childproof facilities, and trained medical support.
          - generic [ref=e187]:
            - img [ref=e189]
            - heading "Play-Based Curriculum" [level=4] [ref=e192]
            - paragraph [ref=e193]: Inquiry-led international teaching methods blending STEM with arts and active play.
          - generic [ref=e194]:
            - img [ref=e196]
            - heading "Certified Educators" [level=4] [ref=e201]
            - paragraph [ref=e202]: Highly qualified, warm-hearted, and CPR-certified child care specialists.
          - generic [ref=e203]:
            - img [ref=e205]
            - heading "Holistic Development" [level=4] [ref=e208]
            - paragraph [ref=e209]: Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.
      - generic [ref=e211]:
        - generic [ref=e213]:
          - img [ref=e214]
          - generic [ref=e216]: 👩‍💼
        - generic [ref=e217]:
          - heading "Message from the Founder" [level=3] [ref=e218]
          - blockquote [ref=e219]: "\"Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.\""
          - generic [ref=e220]:
            - heading "Dr. Clara Honey" [level=4] [ref=e221]
            - paragraph [ref=e222]: Founder & Executive Director, Ph.D. in Child Development
    - generic [ref=e224]:
      - generic [ref=e225]:
        - heading "Our Academic Programs" [level=2] [ref=e226]
        - paragraph [ref=e228]: Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.
      - generic [ref=e229]:
        - generic [ref=e230]:
          - generic [ref=e232]:
            - generic [ref=e233]:
              - img [ref=e235]
              - heading "Play Group" [level=3] [ref=e246]
            - generic [ref=e247]:
              - generic [ref=e248]: "Age: 1.5 - 2.5 Years"
              - generic [ref=e249]: "Duration: 3 Hours / Day"
            - list [ref=e250]:
              - listitem [ref=e251]:
                - img [ref=e253]
                - generic [ref=e255]: Sensory Development
              - listitem [ref=e256]:
                - img [ref=e258]
                - generic [ref=e260]: Basic Socialization
              - listitem [ref=e261]:
                - img [ref=e263]
                - generic [ref=e265]: Storytelling & Rhymes
              - listitem [ref=e266]:
                - img [ref=e268]
                - generic [ref=e270]: Fine Motor Activities
          - button "Enroll Now" [ref=e272]:
            - generic [ref=e273]: Enroll Now
            - img [ref=e274]
        - generic [ref=e276]:
          - generic [ref=e278]:
            - generic [ref=e279]:
              - img [ref=e281]
              - heading "Nursery" [level=3] [ref=e289]
            - generic [ref=e290]:
              - generic [ref=e291]: "Age: 2.5 - 3.5 Years"
              - generic [ref=e292]: "Duration: 3.5 Hours / Day"
            - list [ref=e293]:
              - listitem [ref=e294]:
                - img [ref=e296]
                - generic [ref=e298]: Language & Phonics
              - listitem [ref=e299]:
                - img [ref=e301]
                - generic [ref=e303]: Creative Arts & Crafts
              - listitem [ref=e304]:
                - img [ref=e306]
                - generic [ref=e308]: Pre-writing Skills
              - listitem [ref=e309]:
                - img [ref=e311]
                - generic [ref=e313]: Basic Numeracy Intro
          - button "Enroll Now" [ref=e315]:
            - generic [ref=e316]: Enroll Now
            - img [ref=e317]
        - generic [ref=e319]:
          - generic [ref=e321]:
            - generic [ref=e322]:
              - img [ref=e324]
              - heading "Junior KG" [level=3] [ref=e333]
            - generic [ref=e334]:
              - generic [ref=e335]: "Age: 3.5 - 4.5 Years"
              - generic [ref=e336]: "Duration: 4 Hours / Day"
            - list [ref=e337]:
              - listitem [ref=e338]:
                - img [ref=e340]
                - generic [ref=e342]: Structured Literacy
              - listitem [ref=e343]:
                - img [ref=e345]
                - generic [ref=e347]: Mathematical Thinking
              - listitem [ref=e348]:
                - img [ref=e350]
                - generic [ref=e352]: EVS / Science Intro
              - listitem [ref=e353]:
                - img [ref=e355]
                - generic [ref=e357]: Bilingual Expression
          - button "Enroll Now" [ref=e359]:
            - generic [ref=e360]: Enroll Now
            - img [ref=e361]
        - generic [ref=e363]:
          - generic [ref=e365]:
            - generic [ref=e366]:
              - img [ref=e368]
              - heading "Senior KG" [level=3] [ref=e374]
            - generic [ref=e375]:
              - generic [ref=e376]: "Age: 4.5 - 5.5 Years"
              - generic [ref=e377]: "Duration: 4 Hours / Day"
            - list [ref=e378]:
              - listitem [ref=e379]:
                - img [ref=e381]
                - generic [ref=e383]: Advanced Phonics
              - listitem [ref=e384]:
                - img [ref=e386]
                - generic [ref=e388]: Problem Solving Labs
              - listitem [ref=e389]:
                - img [ref=e391]
                - generic [ref=e393]: Global Citizenship
              - listitem [ref=e394]:
                - img [ref=e396]
                - generic [ref=e398]: Primary Prep Program
          - button "Enroll Now" [ref=e400]:
            - generic [ref=e401]: Enroll Now
            - img [ref=e402]
        - generic [ref=e404]:
          - generic [ref=e406]:
            - generic [ref=e407]:
              - img [ref=e409]
              - heading "Activity Classes" [level=3] [ref=e416]
            - generic [ref=e417]:
              - generic [ref=e418]: "Age: 3.0 - 10.0 Years"
              - generic [ref=e419]: "Duration: Flexible / Evenings"
            - list [ref=e420]:
              - listitem [ref=e421]:
                - img [ref=e423]
                - generic [ref=e425]: Music, Dance & Rhythm
              - listitem [ref=e426]:
                - img [ref=e428]
                - generic [ref=e430]: Keyboard & Piano Intro
              - listitem [ref=e431]:
                - img [ref=e433]
                - generic [ref=e435]: Speech & Drama
              - listitem [ref=e436]:
                - img [ref=e438]
                - generic [ref=e440]: Robotics & Coding Basics
          - button "Enroll Now" [ref=e442]:
            - generic [ref=e443]: Enroll Now
            - img [ref=e444]
        - generic [ref=e446]:
          - generic [ref=e448]:
            - generic [ref=e449]:
              - img [ref=e451]
              - heading "Summer Camp" [level=3] [ref=e456]
            - generic [ref=e457]:
              - generic [ref=e458]: "Age: 2.0 - 12.0 Years"
              - generic [ref=e459]: "Duration: 4 Weeks / Seasonal"
            - list [ref=e460]:
              - listitem [ref=e461]:
                - img [ref=e463]
                - generic [ref=e465]: Outdoor Adventure Labs
              - listitem [ref=e466]:
                - img [ref=e468]
                - generic [ref=e470]: Puppet Making & Arts
              - listitem [ref=e471]:
                - img [ref=e473]
                - generic [ref=e475]: Swimming & Splash Play
              - listitem [ref=e476]:
                - img [ref=e478]
                - generic [ref=e480]: Interactive Science Magic
          - button "Enroll Now" [ref=e482]:
            - generic [ref=e483]: Enroll Now
            - img [ref=e484]
    - generic [ref=e487]:
      - generic [ref=e488]:
        - heading "Premium Facilities" [level=2] [ref=e489]
        - paragraph [ref=e491]: Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.
      - generic [ref=e492]:
        - generic [ref=e493]:
          - img [ref=e495]
          - heading "Smart Classrooms" [level=3] [ref=e498]
          - paragraph [ref=e499]: Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.
        - generic [ref=e500]:
          - img [ref=e502]
          - heading "Indoor Play Area" [level=3] [ref=e505]
          - paragraph [ref=e506]: Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.
        - generic [ref=e507]:
          - img [ref=e509]
          - heading "Outdoor Playground" [level=3] [ref=e512]
          - paragraph [ref=e513]: Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.
        - generic [ref=e514]:
          - img [ref=e516]
          - heading "Art & Craft Room" [level=3] [ref=e522]
          - paragraph [ref=e523]: Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.
        - generic [ref=e524]:
          - img [ref=e526]
          - heading "Music & Dance Studio" [level=3] [ref=e530]
          - paragraph [ref=e531]: Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.
        - generic [ref=e532]:
          - img [ref=e534]
          - heading "Library & Story Zone" [level=3] [ref=e536]
          - paragraph [ref=e537]: Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.
        - generic [ref=e538]:
          - img [ref=e540]
          - heading "Safety & CCTV" [level=3] [ref=e542]
          - paragraph [ref=e543]: Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.
        - generic [ref=e544]:
          - img [ref=e546]
          - heading "Medical Assistance" [level=3] [ref=e548]
          - paragraph [ref=e549]: On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.
    - generic [ref=e551]:
      - generic [ref=e552]:
        - heading "Announcements & Event Calendar" [level=2] [ref=e553]
        - paragraph [ref=e555]: Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.
      - generic [ref=e556]:
        - generic [ref=e557]:
          - generic [ref=e558] [cursor=pointer]:
            - generic [ref=e559]:
              - generic [ref=e560]: "13"
              - generic [ref=e561]: JUN
            - generic [ref=e562]:
              - generic [ref=e563]: Saturday • 10:00 AM - 02:00 PM
              - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e564]
          - generic [ref=e565] [cursor=pointer]:
            - generic [ref=e566]:
              - generic [ref=e567]: "15"
              - generic [ref=e568]: JUN
            - generic [ref=e569]:
              - generic [ref=e570]: Monday • 09:00 AM - 01:00 PM
              - heading "Active Summer Camp Kickoff" [level=3] [ref=e571]
          - generic [ref=e572] [cursor=pointer]:
            - generic [ref=e573]:
              - generic [ref=e574]: "21"
              - generic [ref=e575]: JUN
            - generic [ref=e576]:
              - generic [ref=e577]: Sunday • 11:00 AM - 01:00 PM
              - heading "Father's Day Painting Workshop" [level=3] [ref=e578]
          - generic [ref=e579] [cursor=pointer]:
            - generic [ref=e580]:
              - generic [ref=e581]: "26"
              - generic [ref=e582]: JUN
            - generic [ref=e583]:
              - generic [ref=e584]: Friday • 02:00 PM - 05:00 PM
              - heading "KG Graduation & Music Show" [level=3] [ref=e585]
        - generic [ref=e587]:
          - generic [ref=e588]:
            - text: Event Details
            - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e589]
            - paragraph [ref=e590]: Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.
            - generic [ref=e591]:
              - generic [ref=e592]:
                - img [ref=e593]
                - generic [ref=e596]:
                  - generic [ref=e597]: Timings
                  - text: 10:00 AM - 02:00 PM
              - generic [ref=e598]:
                - img [ref=e599]
                - generic [ref=e602]:
                  - generic [ref=e603]: Campus Venue
                  - text: Main Campus Reception
          - button "Add to Calendar" [ref=e604] [cursor=pointer]:
            - img [ref=e605]
            - generic [ref=e607]: Add to Calendar
    - generic [ref=e609]:
      - generic [ref=e610]:
        - heading "Daily Activities Timeline" [level=2] [ref=e611]
        - paragraph [ref=e613]: A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.
      - generic [ref=e616]:
        - generic [ref=e617]:
          - generic [ref=e618]: "1"
          - generic [ref=e620]:
            - generic [ref=e621]:
              - generic [ref=e622]: 👋
              - generic [ref=e623]: 08:30 AM - 09:00 AM
            - heading "Morning Welcome & Assembly" [level=3] [ref=e624]
            - paragraph [ref=e625]: Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.
        - generic [ref=e626]:
          - generic [ref=e627]: "2"
          - generic [ref=e629]:
            - generic [ref=e630]:
              - generic [ref=e631]: 🧠
              - generic [ref=e632]: 09:00 AM - 10:30 AM
            - heading "Cognitive Learning Sessions" [level=3] [ref=e633]
            - paragraph [ref=e634]: Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.
        - generic [ref=e635]:
          - generic [ref=e636]: "3"
          - generic [ref=e638]:
            - generic [ref=e639]:
              - generic [ref=e640]: 📚
              - generic [ref=e641]: 10:30 AM - 11:00 AM
            - heading "Story Telling & Vocabulary" [level=3] [ref=e642]
            - paragraph [ref=e643]: Interactive puppet storytelling and role-play sessions that build social vocabulary.
        - generic [ref=e644]:
          - generic [ref=e645]: "4"
          - generic [ref=e647]:
            - generic [ref=e648]:
              - generic [ref=e649]: 🍎
              - generic [ref=e650]: 11:00 AM - 11:30 AM
            - heading "Nutritional Lunch Break" [level=3] [ref=e651]
            - paragraph [ref=e652]: Healthy meals prepared in-house. Teaching table manners and self-feeding habits.
        - generic [ref=e653]:
          - generic [ref=e654]: "5"
          - generic [ref=e656]:
            - generic [ref=e657]:
              - generic [ref=e658]: 🎨
              - generic [ref=e659]: 11:30 AM - 12:30 PM
            - heading "Creative Arts & Music" [level=3] [ref=e660]
            - paragraph [ref=e661]: Messy clay crafting, easel painting, playing instruments, and free-flow dancing.
        - generic [ref=e662]:
          - generic [ref=e663]: "6"
          - generic [ref=e665]:
            - generic [ref=e666]:
              - generic [ref=e667]: 🏃‍♂️
              - generic [ref=e668]: 12:30 PM - 01:30 PM
            - heading "Outdoor Sandbox & Playground" [level=3] [ref=e669]
            - paragraph [ref=e670]: Active cycling, sensory play in sandboxes, water splash play, and slides.
        - generic [ref=e671]:
          - generic [ref=e672]: "7"
          - generic [ref=e674]:
            - generic [ref=e675]:
              - generic [ref=e676]: ✨
              - generic [ref=e677]: 01:30 PM - 02:00 PM
            - heading "Reflection & Goodbye" [level=3] [ref=e678]
            - paragraph [ref=e679]: Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.
    - generic [ref=e681]:
      - generic [ref=e682]:
        - heading "Interactive Gallery" [level=2] [ref=e683]
        - paragraph [ref=e685]: Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.
      - generic [ref=e686]:
        - button "All" [ref=e687]
        - button "Activities" [ref=e688]
        - button "Events" [ref=e689]
        - button "Classrooms" [ref=e690]
        - button "Celebrations" [ref=e691]
        - button "Sports" [ref=e692]
      - generic [ref=e693]:
        - generic [ref=e694] [cursor=pointer]:
          - img "Math Blocks Class" [ref=e695]
          - generic [ref=e697]:
            - generic [ref=e698]:
              - text: Classrooms
              - heading "Math Blocks Class" [level=4] [ref=e699]
            - img [ref=e701]
        - generic [ref=e704] [cursor=pointer]:
          - img "Easel Painting Fun" [ref=e705]
          - generic [ref=e707]:
            - generic [ref=e708]:
              - text: Activities
              - heading "Easel Painting Fun" [level=4] [ref=e709]
            - img [ref=e711]
        - generic [ref=e714] [cursor=pointer]:
          - img "Soccer Outdoor Training" [ref=e715]
          - generic [ref=e717]:
            - generic [ref=e718]:
              - text: Sports
              - heading "Soccer Outdoor Training" [level=4] [ref=e719]
            - img [ref=e721]
        - generic [ref=e724] [cursor=pointer]:
          - img "Balloon Party Celebration" [ref=e725]
          - generic [ref=e727]:
            - generic [ref=e728]:
              - text: Celebrations
              - heading "Balloon Party Celebration" [level=4] [ref=e729]
            - img [ref=e731]
        - generic [ref=e734] [cursor=pointer]:
          - img "Interactive Museum Visit" [ref=e735]
          - generic [ref=e737]:
            - generic [ref=e738]:
              - text: Events
              - heading "Interactive Museum Visit" [level=4] [ref=e739]
            - img [ref=e741]
        - generic [ref=e744] [cursor=pointer]:
          - img "Creative Reading Circles" [ref=e745]
          - generic [ref=e747]:
            - generic [ref=e748]:
              - text: Classrooms
              - heading "Creative Reading Circles" [level=4] [ref=e749]
            - img [ref=e751]
        - generic [ref=e754] [cursor=pointer]:
          - img "Hula Hoop Gym Class" [ref=e755]
          - generic [ref=e757]:
            - generic [ref=e758]:
              - text: Sports
              - heading "Hula Hoop Gym Class" [level=4] [ref=e759]
            - img [ref=e761]
        - generic [ref=e764] [cursor=pointer]:
          - img "Colorful Confetti Celebration" [ref=e765]
          - generic [ref=e767]:
            - generic [ref=e768]:
              - text: Celebrations
              - heading "Colorful Confetti Celebration" [level=4] [ref=e769]
            - img [ref=e771]
        - generic [ref=e774] [cursor=pointer]:
          - img "Sensory Learning Toys" [ref=e775]
          - generic [ref=e777]:
            - generic [ref=e778]:
              - text: Activities
              - heading "Sensory Learning Toys" [level=4] [ref=e779]
            - img [ref=e781]
    - generic [ref=e785]:
      - generic [ref=e786]:
        - heading "Virtual School Tour" [level=2] [ref=e787]
        - paragraph [ref=e789]: Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.
      - generic [ref=e790]:
        - img "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview" [ref=e791]
        - generic [ref=e792]:
          - button "Play Virtual Tour" [ref=e793] [cursor=pointer]:
            - img [ref=e795]
          - generic [ref=e797]: Play Virtual Tour
    - generic [ref=e799]:
      - generic [ref=e800]:
        - heading "Parent Testimonials" [level=2] [ref=e801]
        - paragraph [ref=e803]: Read how families experience the love, learning, and progress at HoneyKidz.
      - generic [ref=e804]:
        - generic:
          - img
        - generic [ref=e806]:
          - generic [ref=e807]:
            - img [ref=e808]
            - img [ref=e810]
            - img [ref=e812]
            - img [ref=e814]
            - img [ref=e816]
          - blockquote [ref=e818]: "\"We are amazed by the smart classrooms and creative art programs. Emma is not just memorizing; she is learning critical thinking and coding blocks! Highly recommend this premium preschool.\""
          - generic [ref=e819]: 🧔
          - generic [ref=e820]:
            - heading "David Miller" [level=4] [ref=e821]
            - paragraph [ref=e822]: Father of Emma (Senior KG)
        - generic [ref=e823]:
          - button "Previous Testimonial" [ref=e824]:
            - img [ref=e825]
          - generic [ref=e827]:
            - button "Go to testimonial 1" [ref=e828]
            - button "Go to testimonial 2" [ref=e829]
            - button "Go to testimonial 3" [ref=e830]
            - button "Go to testimonial 4" [ref=e831]
          - button "Next Testimonial" [ref=e832]:
            - img [ref=e833]
    - generic [ref=e836]:
      - generic [ref=e837]:
        - heading "Our Pride & Achievements" [level=2] [ref=e838]
        - paragraph [ref=e840]: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
      - generic [ref=e841]:
        - generic [ref=e842]:
          - generic [ref=e843]: ❤️
          - heading "28%" [level=3] [ref=e844]:
            - generic [ref=e845]: 28%
          - paragraph [ref=e846]: Parent Satisfaction
        - generic [ref=e847]:
          - generic [ref=e848]: 🧪
          - heading "15+" [level=3] [ref=e849]:
            - generic [ref=e850]: 15+
          - paragraph [ref=e851]: Creative Labs & Studios
        - generic [ref=e852]:
          - generic [ref=e853]: 🎓
          - heading "28+" [level=3] [ref=e854]:
            - generic [ref=e855]: 28+
          - paragraph [ref=e856]: Preschool Alumni Kids
        - generic [ref=e857]:
          - generic [ref=e858]: 🛡️
          - heading "0" [level=3] [ref=e859]
          - paragraph [ref=e860]: Safety Incidents
      - generic [ref=e861]:
        - heading "Prestigious Awards & Certifications" [level=3] [ref=e862]
        - generic [ref=e863]:
          - generic [ref=e864]:
            - img [ref=e866]
            - generic [ref=e872]: "2024"
            - heading "Early Education Excellence Award" [level=4] [ref=e873]
            - paragraph [ref=e874]: Awarded by the Global Care Association for interactive play curriculum.
          - generic [ref=e875]:
            - img [ref=e877]
            - generic [ref=e880]: "2025"
            - heading "Gold Safety & Hygiene Certification" [level=4] [ref=e881]
            - paragraph [ref=e882]: Certified with 5-star ranking for fully children-proof infrastructure.
          - generic [ref=e883]:
            - img [ref=e885]
            - generic [ref=e887]: "2026"
            - heading "Top 10 International Preschools Rank" [level=4] [ref=e888]
            - paragraph [ref=e889]: Recognized as a leading bilingual early preschool by Education Today.
    - generic [ref=e891]:
      - generic [ref=e892]:
        - heading "Admission Process" [level=2] [ref=e893]
        - paragraph [ref=e895]: Four simple, stress-free steps to enroll your child into the HoneyKidz family.
      - generic [ref=e896]:
        - generic [ref=e898]:
          - generic [ref=e899]: "01"
          - img [ref=e901]
          - heading "Submit Enquiry" [level=3] [ref=e904]
          - paragraph [ref=e905]: Fill out our quick online enquiry form below with your basic contact information and child details.
        - generic [ref=e906]:
          - generic [ref=e907]: "02"
          - img [ref=e909]
          - heading "Schedule Visit" [level=3] [ref=e911]
          - paragraph [ref=e912]: Book a school tour online or coordinate with our team to explore classrooms and meet teachers.
        - generic [ref=e913]:
          - generic [ref=e914]: "03"
          - img [ref=e916]
          - heading "Meet Our Team" [level=3] [ref=e921]
          - paragraph [ref=e922]: Discuss your child's habits, interests, and developmental milestones with our expert counselors.
        - generic [ref=e923]:
          - generic [ref=e924]: "04"
          - img [ref=e926]
          - heading "Confirm Admission" [level=3] [ref=e929]
          - paragraph [ref=e930]: Submit the registration forms, complete tuition verification, and secure your toddler's slot.
      - paragraph [ref=e932]: Need help? Contact our Admissions Office directly.
    - generic [ref=e934]:
      - generic [ref=e935]:
        - heading "Frequently Asked Questions" [level=2] [ref=e936]
        - paragraph [ref=e938]: Got questions? We've compiled quick answers to the most common queries from parents.
      - generic [ref=e939]:
        - button "What age groups do you accept?" [ref=e941] [cursor=pointer]:
          - generic [ref=e942]:
            - img [ref=e943]
            - generic [ref=e946]: What age groups do you accept?
          - img [ref=e948]
        - button "What are the school timings?" [ref=e951] [cursor=pointer]:
          - generic [ref=e952]:
            - img [ref=e953]
            - generic [ref=e956]: What are the school timings?
          - img [ref=e958]
        - button "How can I apply for admission?" [ref=e961] [cursor=pointer]:
          - generic [ref=e962]:
            - img [ref=e963]
            - generic [ref=e966]: How can I apply for admission?
          - img [ref=e968]
        - button "Is safe transportation available?" [ref=e971] [cursor=pointer]:
          - generic [ref=e972]:
            - img [ref=e973]
            - generic [ref=e976]: Is safe transportation available?
          - img [ref=e978]
        - button "What is the teacher-to-child ratio?" [ref=e981] [cursor=pointer]:
          - generic [ref=e982]:
            - img [ref=e983]
            - generic [ref=e986]: What is the teacher-to-child ratio?
          - img [ref=e988]
        - button "Are meals provided on campus?" [ref=e991] [cursor=pointer]:
          - generic [ref=e992]:
            - img [ref=e993]
            - generic [ref=e996]: Are meals provided on campus?
          - img [ref=e998]
    - generic [ref=e1002]:
      - generic [ref=e1003]:
        - generic [ref=e1004]:
          - img [ref=e1005]
          - generic [ref=e1008]: Admission is open
        - heading "Admission Enquiry" [level=2] [ref=e1009]
        - paragraph [ref=e1011]: Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.
        - generic [ref=e1012]:
          - generic [ref=e1013]:
            - generic [ref=e1014]: 📞
            - generic [ref=e1015]: "Admissions: +1 (555) 123-4567"
          - generic [ref=e1016]:
            - generic [ref=e1017]: 📧
            - generic [ref=e1018]: admissions@honeykidz.edu
          - generic [ref=e1019]:
            - generic [ref=e1020]: 🕒
            - generic [ref=e1021]: "Mon - Sat: 08:00 AM - 04:00 PM"
      - generic [ref=e1024]:
        - generic [ref=e1025]:
          - generic [ref=e1026]:
            - generic [ref=e1027]: Parent's Full Name *
            - textbox [ref=e1028]
          - generic [ref=e1029]:
            - generic [ref=e1030]: Child's Name *
            - textbox [ref=e1031]
        - generic [ref=e1032]:
          - generic [ref=e1033]:
            - generic [ref=e1034]: Child's Age (Years) *
            - spinbutton [ref=e1035]
          - generic [ref=e1036]:
            - generic [ref=e1037]: Phone Number *
            - textbox "e.g. 5551234567" [ref=e1038]
        - generic [ref=e1039]:
          - generic [ref=e1040]: Email Address *
          - textbox [ref=e1041]
        - generic [ref=e1042]:
          - generic [ref=e1043]:
            - generic [ref=e1044]: Program Interested In *
            - combobox [ref=e1045]:
              - option "Select a Program" [selected]
              - option "Play Group"
              - option "Nursery"
              - option "Junior KG"
              - option "Senior KG"
              - option "Activity Classes"
              - option "Summer Camp"
          - generic [ref=e1046]:
            - generic [ref=e1047]: Preferred Visit Date *
            - textbox [ref=e1048]
        - generic [ref=e1049]:
          - generic [ref=e1050]: Your Message (Optional)
          - textbox [ref=e1051]
        - button "Submit Enquiry" [ref=e1052] [cursor=pointer]:
          - img [ref=e1053]
          - generic [ref=e1056]: Submit Enquiry
    - generic [ref=e1058]:
      - generic [ref=e1059]:
        - heading "Contact HoneyKidz" [level=2] [ref=e1060]
        - paragraph [ref=e1062]: Plan a visit, drop a message, or connect with our campus managers directly.
      - generic [ref=e1063]:
        - generic [ref=e1064]:
          - img [ref=e1066]
          - heading "Our Campus Address" [level=3] [ref=e1069]
          - paragraph [ref=e1070]: 123 Joyful Lane, Honey Valley
          - paragraph [ref=e1071]: San Francisco, CA 94102
        - generic [ref=e1072]:
          - img [ref=e1074]
          - heading "Phone Contacts" [level=3] [ref=e1076]
          - paragraph [ref=e1077]: "Office: +1 (555) 123-4567"
          - paragraph [ref=e1078]: "Direct: +1 (555) 987-6543"
        - generic [ref=e1079]:
          - img [ref=e1081]
          - heading "Email Enquiries" [level=3] [ref=e1084]
          - paragraph [ref=e1085]: hello@honeykidz.edu
          - paragraph [ref=e1086]: admissions@honeykidz.edu
        - generic [ref=e1087]:
          - img [ref=e1089]
          - heading "Operating Hours" [level=3] [ref=e1092]
          - paragraph [ref=e1093]: "Mon - Fri: 08:00 AM - 04:00 PM"
          - paragraph [ref=e1094]: "Saturday: 09:00 AM - 01:00 PM"
      - generic [ref=e1095]:
        - iframe [ref=e1097]
        - generic [ref=e1098]:
          - generic [ref=e1099]:
            - heading "Join Our Community" [level=3] [ref=e1100]
            - paragraph [ref=e1101]: We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.
          - generic [ref=e1102]:
            - link "Facebook Link" [ref=e1103] [cursor=pointer]:
              - /url: https://facebook.com
              - img [ref=e1104]
            - link "Instagram Link" [ref=e1106] [cursor=pointer]:
              - /url: https://instagram.com
              - img [ref=e1107]
            - link "Twitter Link" [ref=e1110] [cursor=pointer]:
              - /url: https://twitter.com
              - img [ref=e1111]
            - link "Youtube Link" [ref=e1113] [cursor=pointer]:
              - /url: https://youtube.com
              - img [ref=e1114]
          - generic [ref=e1116]: "#HoneyKidzMoments"
  - contentinfo [ref=e1117]:
    - generic [ref=e1118]:
      - generic [ref=e1119]:
        - generic [ref=e1120]:
          - link "🐝 HoneyKidz" [ref=e1121] [cursor=pointer]:
            - /url: "#home"
            - generic [ref=e1123]: 🐝
            - generic [ref=e1124]: HoneyKidz
          - paragraph [ref=e1125]: Nurturing creativity, confidence, and curiosity through joyful learning.
          - button "Online Admission" [ref=e1126]:
            - img [ref=e1127]
            - generic [ref=e1129]: Online Admission
        - generic [ref=e1130]:
          - heading "Quick Links" [level=3] [ref=e1131]
          - list [ref=e1132]:
            - listitem [ref=e1133]:
              - link "Home" [ref=e1134] [cursor=pointer]:
                - /url: "#home"
            - listitem [ref=e1135]:
              - link "About Us" [ref=e1136] [cursor=pointer]:
                - /url: "#about"
            - listitem [ref=e1137]:
              - link "Facilities" [ref=e1138] [cursor=pointer]:
                - /url: "#facilities"
            - listitem [ref=e1139]:
              - link "Gallery" [ref=e1140] [cursor=pointer]:
                - /url: "#gallery"
            - listitem [ref=e1141]:
              - link "Virtual Tour" [ref=e1142] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=e1143]:
              - link "Testimonials" [ref=e1144] [cursor=pointer]:
                - /url: "#testimonials"
            - listitem [ref=e1145]:
              - link "FAQ" [ref=e1146] [cursor=pointer]:
                - /url: "#faq"
            - listitem [ref=e1147]:
              - link "Contact" [ref=e1148] [cursor=pointer]:
                - /url: "#contact"
        - generic [ref=e1149]:
          - heading "Our Programs" [level=3] [ref=e1150]
          - list [ref=e1151]:
            - listitem [ref=e1152]:
              - link "Play Group" [ref=e1153] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1154]:
              - link "Nursery Class" [ref=e1155] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1156]:
              - link "Junior KG" [ref=e1157] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1158]:
              - link "Senior KG" [ref=e1159] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1160]:
              - link "Activity Classes" [ref=e1161] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1162]:
              - link "Summer Camp" [ref=e1163] [cursor=pointer]:
                - /url: "#programs"
        - generic [ref=e1164]:
          - heading "Newsletter" [level=3] [ref=e1165]
          - paragraph [ref=e1166]: Stay updated on event calendars and parenting workshops.
          - generic [ref=e1167]:
            - textbox "Enter your email" [ref=e1168]
            - button [ref=e1169]:
              - img [ref=e1170]
      - generic [ref=e1173]:
        - generic [ref=e1174]: © 2026 HoneyKidz. All Rights Reserved.
        - generic [ref=e1176]: Designed with love by HoneyKidz Dev Team.
  - button "Contact us on WhatsApp" [ref=e1178] [cursor=pointer]:
    - generic: Chat with us! 💬
    - img [ref=e1179]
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