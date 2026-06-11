# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 3: Cross-Feature Interaction (10 Tests) >> Test 106: Form Success Modal & Theme Contrast: Submit form; verify success modal appears and has high contrast in both themes
- Location: tests\honeykidz.spec.js:843:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('select[name="program"]')
    - locator resolved to <select name="program" class="w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium border-slate-200 dark:border-slate-700 focus:border-honey">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    37 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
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
        - button "Switch to dark mode" [ref=e46]:
          - img [ref=e47]
        - button "Enroll Now" [ref=e49]:
          - generic [ref=e50]:
            - img [ref=e51]
            - text: Enroll Now
  - main [ref=e54]:
    - generic [ref=e55]:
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
      - generic [ref=e56]:
        - generic [ref=e57]:
          - generic [ref=e58]:
            - generic [ref=e59]:
              - img [ref=e60]
              - generic [ref=e63]: HoneyKidz Preschool & Activity Center
            - heading "Where Little Minds Grow Big Dreams" [level=1] [ref=e64]:
              - text: Where Little Minds Grow
              - generic [ref=e65]:
                - text: Big Dreams
                - img [ref=e66]
            - paragraph [ref=e68]: Nurturing creativity, confidence, and curiosity through joyful early learning.
            - generic [ref=e69]:
              - button "Enroll Now" [ref=e70]:
                - img [ref=e71]
                - generic [ref=e73]: Enroll Now
              - button "Book a School Tour" [ref=e74]:
                - img [ref=e75]
                - generic [ref=e77]: Book a School Tour
          - generic [ref=e79]:
            - generic [ref=e83]:
              - generic [ref=e84]: 🎨
              - img [ref=e86]
              - generic [ref=e106]:
                - img [ref=e107]
                - generic [ref=e110]: Joyful Learning!
            - generic [ref=e111]:
              - generic [ref=e112]: 🧸
              - generic [ref=e113]: Playful
            - generic [ref=e114]:
              - generic [ref=e115]: 📚
              - generic [ref=e116]: Trustworthy
        - generic [ref=e118]:
          - generic [ref=e119]:
            - generic [ref=e120]: 👶
            - heading "500+" [level=3] [ref=e121]:
              - generic [ref=e122]: 500+
            - paragraph [ref=e123]: Happy Students
          - generic [ref=e124]:
            - generic [ref=e125]: 👩‍🏫
            - heading "50+" [level=3] [ref=e126]:
              - generic [ref=e127]: 50+
            - paragraph [ref=e128]: Qualified Teachers
          - generic [ref=e129]:
            - generic [ref=e130]: 🎓
            - heading "10+" [level=3] [ref=e131]:
              - generic [ref=e132]: 10+
            - paragraph [ref=e133]: Years Experience
      - generic:
        - img
    - generic [ref=e135]:
      - generic [ref=e136]:
        - heading "About HoneyKidz" [level=2] [ref=e137]
        - paragraph [ref=e139]: Where learning meets laughter and kids grow in a loving, warm, and secure environment.
      - generic [ref=e140]:
        - generic [ref=e141]:
          - heading "Welcome to HoneyKidz Preschool" [level=3] [ref=e142]
          - paragraph [ref=e143]: At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.
          - paragraph [ref=e144]: With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.
          - generic [ref=e145]:
            - generic [ref=e146]:
              - img [ref=e148]
              - heading "Our Mission" [level=4] [ref=e150]
              - paragraph [ref=e151]: To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.
            - generic [ref=e152]:
              - img [ref=e154]
              - heading "Our Vision" [level=4] [ref=e158]
              - paragraph [ref=e159]: To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.
        - generic [ref=e163]:
          - generic [ref=e164]:
            - generic [ref=e165] [cursor=pointer]: 🎨🧩🧸
            - generic [ref=e166]: Active Toddler Class
          - generic [ref=e167]:
            - generic [ref=e168]: 100%
            - generic [ref=e169]:
              - heading "Child Development Centered" [level=5] [ref=e170]
              - paragraph [ref=e171]: Inquiry-led play style
      - generic [ref=e172]:
        - generic [ref=e173]:
          - heading "Why Choose HoneyKidz?" [level=3] [ref=e174]
          - paragraph [ref=e175]: We offer more than just daycare. We provide a launchpad for your child's future.
        - generic [ref=e176]:
          - generic [ref=e177]:
            - img [ref=e179]
            - heading "100% Safe & Secure" [level=4] [ref=e181]
            - paragraph [ref=e182]: CCTV-monitored classrooms, childproof facilities, and trained medical support.
          - generic [ref=e183]:
            - img [ref=e185]
            - heading "Play-Based Curriculum" [level=4] [ref=e188]
            - paragraph [ref=e189]: Inquiry-led international teaching methods blending STEM with arts and active play.
          - generic [ref=e190]:
            - img [ref=e192]
            - heading "Certified Educators" [level=4] [ref=e197]
            - paragraph [ref=e198]: Highly qualified, warm-hearted, and CPR-certified child care specialists.
          - generic [ref=e199]:
            - img [ref=e201]
            - heading "Holistic Development" [level=4] [ref=e204]
            - paragraph [ref=e205]: Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.
      - generic [ref=e207]:
        - generic [ref=e209]:
          - img [ref=e210]
          - generic [ref=e212]: 👩‍💼
        - generic [ref=e213]:
          - heading "Message from the Founder" [level=3] [ref=e214]
          - blockquote [ref=e215]: "\"Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.\""
          - generic [ref=e216]:
            - heading "Dr. Clara Honey" [level=4] [ref=e217]
            - paragraph [ref=e218]: Founder & Executive Director, Ph.D. in Child Development
    - generic [ref=e220]:
      - generic [ref=e221]:
        - heading "Our Academic Programs" [level=2] [ref=e222]
        - paragraph [ref=e224]: Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.
      - generic [ref=e225]:
        - generic [ref=e226]:
          - generic [ref=e228]:
            - generic [ref=e229]:
              - img [ref=e231]
              - heading "Play Group" [level=3] [ref=e242]
            - generic [ref=e243]:
              - generic [ref=e244]: "Age: 1.5 - 2.5 Years"
              - generic [ref=e245]: "Duration: 3 Hours / Day"
            - list [ref=e246]:
              - listitem [ref=e247]:
                - img [ref=e249]
                - generic [ref=e251]: Sensory Development
              - listitem [ref=e252]:
                - img [ref=e254]
                - generic [ref=e256]: Basic Socialization
              - listitem [ref=e257]:
                - img [ref=e259]
                - generic [ref=e261]: Storytelling & Rhymes
              - listitem [ref=e262]:
                - img [ref=e264]
                - generic [ref=e266]: Fine Motor Activities
          - button "Enroll Now" [ref=e268]:
            - generic [ref=e269]: Enroll Now
            - img [ref=e270]
        - generic [ref=e272]:
          - generic [ref=e274]:
            - generic [ref=e275]:
              - img [ref=e277]
              - heading "Nursery" [level=3] [ref=e285]
            - generic [ref=e286]:
              - generic [ref=e287]: "Age: 2.5 - 3.5 Years"
              - generic [ref=e288]: "Duration: 3.5 Hours / Day"
            - list [ref=e289]:
              - listitem [ref=e290]:
                - img [ref=e292]
                - generic [ref=e294]: Language & Phonics
              - listitem [ref=e295]:
                - img [ref=e297]
                - generic [ref=e299]: Creative Arts & Crafts
              - listitem [ref=e300]:
                - img [ref=e302]
                - generic [ref=e304]: Pre-writing Skills
              - listitem [ref=e305]:
                - img [ref=e307]
                - generic [ref=e309]: Basic Numeracy Intro
          - button "Enroll Now" [ref=e311]:
            - generic [ref=e312]: Enroll Now
            - img [ref=e313]
        - generic [ref=e315]:
          - generic [ref=e317]:
            - generic [ref=e318]:
              - img [ref=e320]
              - heading "Junior KG" [level=3] [ref=e329]
            - generic [ref=e330]:
              - generic [ref=e331]: "Age: 3.5 - 4.5 Years"
              - generic [ref=e332]: "Duration: 4 Hours / Day"
            - list [ref=e333]:
              - listitem [ref=e334]:
                - img [ref=e336]
                - generic [ref=e338]: Structured Literacy
              - listitem [ref=e339]:
                - img [ref=e341]
                - generic [ref=e343]: Mathematical Thinking
              - listitem [ref=e344]:
                - img [ref=e346]
                - generic [ref=e348]: EVS / Science Intro
              - listitem [ref=e349]:
                - img [ref=e351]
                - generic [ref=e353]: Bilingual Expression
          - button "Enroll Now" [ref=e355]:
            - generic [ref=e356]: Enroll Now
            - img [ref=e357]
        - generic [ref=e359]:
          - generic [ref=e361]:
            - generic [ref=e362]:
              - img [ref=e364]
              - heading "Senior KG" [level=3] [ref=e370]
            - generic [ref=e371]:
              - generic [ref=e372]: "Age: 4.5 - 5.5 Years"
              - generic [ref=e373]: "Duration: 4 Hours / Day"
            - list [ref=e374]:
              - listitem [ref=e375]:
                - img [ref=e377]
                - generic [ref=e379]: Advanced Phonics
              - listitem [ref=e380]:
                - img [ref=e382]
                - generic [ref=e384]: Problem Solving Labs
              - listitem [ref=e385]:
                - img [ref=e387]
                - generic [ref=e389]: Global Citizenship
              - listitem [ref=e390]:
                - img [ref=e392]
                - generic [ref=e394]: Primary Prep Program
          - button "Enroll Now" [ref=e396]:
            - generic [ref=e397]: Enroll Now
            - img [ref=e398]
        - generic [ref=e400]:
          - generic [ref=e402]:
            - generic [ref=e403]:
              - img [ref=e405]
              - heading "Activity Classes" [level=3] [ref=e412]
            - generic [ref=e413]:
              - generic [ref=e414]: "Age: 3.0 - 10.0 Years"
              - generic [ref=e415]: "Duration: Flexible / Evenings"
            - list [ref=e416]:
              - listitem [ref=e417]:
                - img [ref=e419]
                - generic [ref=e421]: Music, Dance & Rhythm
              - listitem [ref=e422]:
                - img [ref=e424]
                - generic [ref=e426]: Keyboard & Piano Intro
              - listitem [ref=e427]:
                - img [ref=e429]
                - generic [ref=e431]: Speech & Drama
              - listitem [ref=e432]:
                - img [ref=e434]
                - generic [ref=e436]: Robotics & Coding Basics
          - button "Enroll Now" [ref=e438]:
            - generic [ref=e439]: Enroll Now
            - img [ref=e440]
        - generic [ref=e442]:
          - generic [ref=e444]:
            - generic [ref=e445]:
              - img [ref=e447]
              - heading "Summer Camp" [level=3] [ref=e452]
            - generic [ref=e453]:
              - generic [ref=e454]: "Age: 2.0 - 12.0 Years"
              - generic [ref=e455]: "Duration: 4 Weeks / Seasonal"
            - list [ref=e456]:
              - listitem [ref=e457]:
                - img [ref=e459]
                - generic [ref=e461]: Outdoor Adventure Labs
              - listitem [ref=e462]:
                - img [ref=e464]
                - generic [ref=e466]: Puppet Making & Arts
              - listitem [ref=e467]:
                - img [ref=e469]
                - generic [ref=e471]: Swimming & Splash Play
              - listitem [ref=e472]:
                - img [ref=e474]
                - generic [ref=e476]: Interactive Science Magic
          - button "Enroll Now" [ref=e478]:
            - generic [ref=e479]: Enroll Now
            - img [ref=e480]
    - generic [ref=e483]:
      - generic [ref=e484]:
        - heading "Premium Facilities" [level=2] [ref=e485]
        - paragraph [ref=e487]: Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.
      - generic [ref=e488]:
        - generic [ref=e489]:
          - img [ref=e491]
          - heading "Smart Classrooms" [level=3] [ref=e494]
          - paragraph [ref=e495]: Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.
        - generic [ref=e496]:
          - img [ref=e498]
          - heading "Indoor Play Area" [level=3] [ref=e501]
          - paragraph [ref=e502]: Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.
        - generic [ref=e503]:
          - img [ref=e505]
          - heading "Outdoor Playground" [level=3] [ref=e508]
          - paragraph [ref=e509]: Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.
        - generic [ref=e510]:
          - img [ref=e512]
          - heading "Art & Craft Room" [level=3] [ref=e518]
          - paragraph [ref=e519]: Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.
        - generic [ref=e520]:
          - img [ref=e522]
          - heading "Music & Dance Studio" [level=3] [ref=e526]
          - paragraph [ref=e527]: Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.
        - generic [ref=e528]:
          - img [ref=e530]
          - heading "Library & Story Zone" [level=3] [ref=e532]
          - paragraph [ref=e533]: Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.
        - generic [ref=e534]:
          - img [ref=e536]
          - heading "Safety & CCTV" [level=3] [ref=e538]
          - paragraph [ref=e539]: Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.
        - generic [ref=e540]:
          - img [ref=e542]
          - heading "Medical Assistance" [level=3] [ref=e544]
          - paragraph [ref=e545]: On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.
    - generic [ref=e547]:
      - generic [ref=e548]:
        - heading "Announcements & Event Calendar" [level=2] [ref=e549]
        - paragraph [ref=e551]: Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.
      - generic [ref=e552]:
        - generic [ref=e553]:
          - generic [ref=e554] [cursor=pointer]:
            - generic [ref=e555]:
              - generic [ref=e556]: "13"
              - generic [ref=e557]: JUN
            - generic [ref=e558]:
              - generic [ref=e559]: Saturday • 10:00 AM - 02:00 PM
              - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e560]
          - generic [ref=e561] [cursor=pointer]:
            - generic [ref=e562]:
              - generic [ref=e563]: "15"
              - generic [ref=e564]: JUN
            - generic [ref=e565]:
              - generic [ref=e566]: Monday • 09:00 AM - 01:00 PM
              - heading "Active Summer Camp Kickoff" [level=3] [ref=e567]
          - generic [ref=e568] [cursor=pointer]:
            - generic [ref=e569]:
              - generic [ref=e570]: "21"
              - generic [ref=e571]: JUN
            - generic [ref=e572]:
              - generic [ref=e573]: Sunday • 11:00 AM - 01:00 PM
              - heading "Father's Day Painting Workshop" [level=3] [ref=e574]
          - generic [ref=e575] [cursor=pointer]:
            - generic [ref=e576]:
              - generic [ref=e577]: "26"
              - generic [ref=e578]: JUN
            - generic [ref=e579]:
              - generic [ref=e580]: Friday • 02:00 PM - 05:00 PM
              - heading "KG Graduation & Music Show" [level=3] [ref=e581]
        - generic [ref=e583]:
          - generic [ref=e584]:
            - text: Event Details
            - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e585]
            - paragraph [ref=e586]: Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.
            - generic [ref=e587]:
              - generic [ref=e588]:
                - img [ref=e589]
                - generic [ref=e592]:
                  - generic [ref=e593]: Timings
                  - text: 10:00 AM - 02:00 PM
              - generic [ref=e594]:
                - img [ref=e595]
                - generic [ref=e598]:
                  - generic [ref=e599]: Campus Venue
                  - text: Main Campus Reception
          - button "Add to Calendar" [ref=e600] [cursor=pointer]:
            - img [ref=e601]
            - generic [ref=e603]: Add to Calendar
    - generic [ref=e605]:
      - generic [ref=e606]:
        - heading "Daily Activities Timeline" [level=2] [ref=e607]
        - paragraph [ref=e609]: A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.
      - generic [ref=e612]:
        - generic [ref=e613]:
          - generic [ref=e614]: "1"
          - generic [ref=e616]:
            - generic [ref=e617]:
              - generic [ref=e618]: 👋
              - generic [ref=e619]: 08:30 AM - 09:00 AM
            - heading "Morning Welcome & Assembly" [level=3] [ref=e620]
            - paragraph [ref=e621]: Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.
        - generic [ref=e622]:
          - generic [ref=e623]: "2"
          - generic [ref=e625]:
            - generic [ref=e626]:
              - generic [ref=e627]: 🧠
              - generic [ref=e628]: 09:00 AM - 10:30 AM
            - heading "Cognitive Learning Sessions" [level=3] [ref=e629]
            - paragraph [ref=e630]: Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.
        - generic [ref=e631]:
          - generic [ref=e632]: "3"
          - generic [ref=e634]:
            - generic [ref=e635]:
              - generic [ref=e636]: 📚
              - generic [ref=e637]: 10:30 AM - 11:00 AM
            - heading "Story Telling & Vocabulary" [level=3] [ref=e638]
            - paragraph [ref=e639]: Interactive puppet storytelling and role-play sessions that build social vocabulary.
        - generic [ref=e640]:
          - generic [ref=e641]: "4"
          - generic [ref=e643]:
            - generic [ref=e644]:
              - generic [ref=e645]: 🍎
              - generic [ref=e646]: 11:00 AM - 11:30 AM
            - heading "Nutritional Lunch Break" [level=3] [ref=e647]
            - paragraph [ref=e648]: Healthy meals prepared in-house. Teaching table manners and self-feeding habits.
        - generic [ref=e649]:
          - generic [ref=e650]: "5"
          - generic [ref=e652]:
            - generic [ref=e653]:
              - generic [ref=e654]: 🎨
              - generic [ref=e655]: 11:30 AM - 12:30 PM
            - heading "Creative Arts & Music" [level=3] [ref=e656]
            - paragraph [ref=e657]: Messy clay crafting, easel painting, playing instruments, and free-flow dancing.
        - generic [ref=e658]:
          - generic [ref=e659]: "6"
          - generic [ref=e661]:
            - generic [ref=e662]:
              - generic [ref=e663]: 🏃‍♂️
              - generic [ref=e664]: 12:30 PM - 01:30 PM
            - heading "Outdoor Sandbox & Playground" [level=3] [ref=e665]
            - paragraph [ref=e666]: Active cycling, sensory play in sandboxes, water splash play, and slides.
        - generic [ref=e667]:
          - generic [ref=e668]: "7"
          - generic [ref=e670]:
            - generic [ref=e671]:
              - generic [ref=e672]: ✨
              - generic [ref=e673]: 01:30 PM - 02:00 PM
            - heading "Reflection & Goodbye" [level=3] [ref=e674]
            - paragraph [ref=e675]: Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.
    - generic [ref=e677]:
      - generic [ref=e678]:
        - heading "Interactive Gallery" [level=2] [ref=e679]
        - paragraph [ref=e681]: Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.
      - generic [ref=e682]:
        - button "All" [ref=e683]
        - button "Activities" [ref=e684]
        - button "Events" [ref=e685]
        - button "Classrooms" [ref=e686]
        - button "Celebrations" [ref=e687]
        - button "Sports" [ref=e688]
      - generic [ref=e689]:
        - generic [ref=e690] [cursor=pointer]:
          - img "Math Blocks Class" [ref=e691]
          - generic [ref=e693]:
            - generic [ref=e694]:
              - text: Classrooms
              - heading "Math Blocks Class" [level=4] [ref=e695]
            - img [ref=e697]
        - generic [ref=e700] [cursor=pointer]:
          - img "Easel Painting Fun" [ref=e701]
          - generic [ref=e703]:
            - generic [ref=e704]:
              - text: Activities
              - heading "Easel Painting Fun" [level=4] [ref=e705]
            - img [ref=e707]
        - generic [ref=e710] [cursor=pointer]:
          - img "Soccer Outdoor Training" [ref=e711]
          - generic [ref=e713]:
            - generic [ref=e714]:
              - text: Sports
              - heading "Soccer Outdoor Training" [level=4] [ref=e715]
            - img [ref=e717]
        - generic [ref=e720] [cursor=pointer]:
          - img "Balloon Party Celebration" [ref=e721]
          - generic [ref=e723]:
            - generic [ref=e724]:
              - text: Celebrations
              - heading "Balloon Party Celebration" [level=4] [ref=e725]
            - img [ref=e727]
        - generic [ref=e730] [cursor=pointer]:
          - img "Interactive Museum Visit" [ref=e731]
          - generic [ref=e733]:
            - generic [ref=e734]:
              - text: Events
              - heading "Interactive Museum Visit" [level=4] [ref=e735]
            - img [ref=e737]
        - generic [ref=e740] [cursor=pointer]:
          - img "Creative Reading Circles" [ref=e741]
          - generic [ref=e743]:
            - generic [ref=e744]:
              - text: Classrooms
              - heading "Creative Reading Circles" [level=4] [ref=e745]
            - img [ref=e747]
        - generic [ref=e750] [cursor=pointer]:
          - img "Hula Hoop Gym Class" [ref=e751]
          - generic [ref=e753]:
            - generic [ref=e754]:
              - text: Sports
              - heading "Hula Hoop Gym Class" [level=4] [ref=e755]
            - img [ref=e757]
        - generic [ref=e760] [cursor=pointer]:
          - img "Colorful Confetti Celebration" [ref=e761]
          - generic [ref=e763]:
            - generic [ref=e764]:
              - text: Celebrations
              - heading "Colorful Confetti Celebration" [level=4] [ref=e765]
            - img [ref=e767]
        - generic [ref=e770] [cursor=pointer]:
          - img "Sensory Learning Toys" [ref=e771]
          - generic [ref=e773]:
            - generic [ref=e774]:
              - text: Activities
              - heading "Sensory Learning Toys" [level=4] [ref=e775]
            - img [ref=e777]
    - generic [ref=e781]:
      - generic [ref=e782]:
        - heading "Virtual School Tour" [level=2] [ref=e783]
        - paragraph [ref=e785]: Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.
      - generic [ref=e786]:
        - img "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview" [ref=e787]
        - generic [ref=e788]:
          - button "Play Virtual Tour" [ref=e789] [cursor=pointer]:
            - img [ref=e791]
          - generic [ref=e793]: Play Virtual Tour
    - generic [ref=e795]:
      - generic [ref=e796]:
        - heading "Parent Testimonials" [level=2] [ref=e797]
        - paragraph [ref=e799]: Read how families experience the love, learning, and progress at HoneyKidz.
      - generic [ref=e800]:
        - generic:
          - img
        - generic [ref=e802]:
          - generic [ref=e803]:
            - img [ref=e804]
            - img [ref=e806]
            - img [ref=e808]
            - img [ref=e810]
            - img [ref=e812]
          - blockquote [ref=e814]: "\"We are amazed by the smart classrooms and creative art programs. Emma is not just memorizing; she is learning critical thinking and coding blocks! Highly recommend this premium preschool.\""
          - generic [ref=e815]: 🧔
          - generic [ref=e816]:
            - heading "David Miller" [level=4] [ref=e817]
            - paragraph [ref=e818]: Father of Emma (Senior KG)
        - generic [ref=e819]:
          - button "Previous Testimonial" [ref=e820]:
            - img [ref=e821]
          - generic [ref=e823]:
            - button "Go to testimonial 1" [ref=e824]
            - button "Go to testimonial 2" [ref=e825]
            - button "Go to testimonial 3" [ref=e826]
            - button "Go to testimonial 4" [ref=e827]
          - button "Next Testimonial" [ref=e828]:
            - img [ref=e829]
    - generic [ref=e832]:
      - generic [ref=e833]:
        - heading "Our Pride & Achievements" [level=2] [ref=e834]
        - paragraph [ref=e836]: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
      - generic [ref=e837]:
        - generic [ref=e838]:
          - generic [ref=e839]: ❤️
          - heading "100%" [level=3] [ref=e840]:
            - generic [ref=e841]: 100%
          - paragraph [ref=e842]: Parent Satisfaction
        - generic [ref=e843]:
          - generic [ref=e844]: 🧪
          - heading "15+" [level=3] [ref=e845]:
            - generic [ref=e846]: 15+
          - paragraph [ref=e847]: Creative Labs & Studios
        - generic [ref=e848]:
          - generic [ref=e849]: 🎓
          - heading "814+" [level=3] [ref=e850]:
            - generic [ref=e851]: 814+
          - paragraph [ref=e852]: Preschool Alumni Kids
        - generic [ref=e853]:
          - generic [ref=e854]: 🛡️
          - heading "0" [level=3] [ref=e855]
          - paragraph [ref=e856]: Safety Incidents
      - generic [ref=e857]:
        - heading "Prestigious Awards & Certifications" [level=3] [ref=e858]
        - generic [ref=e859]:
          - generic [ref=e860]:
            - img [ref=e862]
            - generic [ref=e868]: "2024"
            - heading "Early Education Excellence Award" [level=4] [ref=e869]
            - paragraph [ref=e870]: Awarded by the Global Care Association for interactive play curriculum.
          - generic [ref=e871]:
            - img [ref=e873]
            - generic [ref=e876]: "2025"
            - heading "Gold Safety & Hygiene Certification" [level=4] [ref=e877]
            - paragraph [ref=e878]: Certified with 5-star ranking for fully children-proof infrastructure.
          - generic [ref=e879]:
            - img [ref=e881]
            - generic [ref=e883]: "2026"
            - heading "Top 10 International Preschools Rank" [level=4] [ref=e884]
            - paragraph [ref=e885]: Recognized as a leading bilingual early preschool by Education Today.
    - generic [ref=e887]:
      - generic [ref=e888]:
        - heading "Admission Process" [level=2] [ref=e889]
        - paragraph [ref=e891]: Four simple, stress-free steps to enroll your child into the HoneyKidz family.
      - generic [ref=e892]:
        - generic [ref=e894]:
          - generic [ref=e895]: "01"
          - img [ref=e897]
          - heading "Submit Enquiry" [level=3] [ref=e900]
          - paragraph [ref=e901]: Fill out our quick online enquiry form below with your basic contact information and child details.
        - generic [ref=e902]:
          - generic [ref=e903]: "02"
          - img [ref=e905]
          - heading "Schedule Visit" [level=3] [ref=e907]
          - paragraph [ref=e908]: Book a school tour online or coordinate with our team to explore classrooms and meet teachers.
        - generic [ref=e909]:
          - generic [ref=e910]: "03"
          - img [ref=e912]
          - heading "Meet Our Team" [level=3] [ref=e917]
          - paragraph [ref=e918]: Discuss your child's habits, interests, and developmental milestones with our expert counselors.
        - generic [ref=e919]:
          - generic [ref=e920]: "04"
          - img [ref=e922]
          - heading "Confirm Admission" [level=3] [ref=e925]
          - paragraph [ref=e926]: Submit the registration forms, complete tuition verification, and secure your toddler's slot.
      - paragraph [ref=e928]: Need help? Contact our Admissions Office directly.
    - generic [ref=e930]:
      - generic [ref=e931]:
        - heading "Frequently Asked Questions" [level=2] [ref=e932]
        - paragraph [ref=e934]: Got questions? We've compiled quick answers to the most common queries from parents.
      - generic [ref=e935]:
        - button "What age groups do you accept?" [ref=e937] [cursor=pointer]:
          - generic [ref=e938]:
            - img [ref=e939]
            - generic [ref=e942]: What age groups do you accept?
          - img [ref=e944]
        - button "What are the school timings?" [ref=e947] [cursor=pointer]:
          - generic [ref=e948]:
            - img [ref=e949]
            - generic [ref=e952]: What are the school timings?
          - img [ref=e954]
        - button "How can I apply for admission?" [ref=e957] [cursor=pointer]:
          - generic [ref=e958]:
            - img [ref=e959]
            - generic [ref=e962]: How can I apply for admission?
          - img [ref=e964]
        - button "Is safe transportation available?" [ref=e967] [cursor=pointer]:
          - generic [ref=e968]:
            - img [ref=e969]
            - generic [ref=e972]: Is safe transportation available?
          - img [ref=e974]
        - button "What is the teacher-to-child ratio?" [ref=e977] [cursor=pointer]:
          - generic [ref=e978]:
            - img [ref=e979]
            - generic [ref=e982]: What is the teacher-to-child ratio?
          - img [ref=e984]
        - button "Are meals provided on campus?" [ref=e987] [cursor=pointer]:
          - generic [ref=e988]:
            - img [ref=e989]
            - generic [ref=e992]: Are meals provided on campus?
          - img [ref=e994]
    - generic [ref=e998]:
      - generic [ref=e999]:
        - generic [ref=e1000]:
          - img [ref=e1001]
          - generic [ref=e1004]: Admission is open
        - heading "Admission Enquiry" [level=2] [ref=e1005]
        - paragraph [ref=e1007]: Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.
        - generic [ref=e1008]:
          - generic [ref=e1009]:
            - generic [ref=e1010]: 📞
            - generic [ref=e1011]: "Admissions: +1 (555) 123-4567"
          - generic [ref=e1012]:
            - generic [ref=e1013]: 📧
            - generic [ref=e1014]: admissions@honeykidz.edu
          - generic [ref=e1015]:
            - generic [ref=e1016]: 🕒
            - generic [ref=e1017]: "Mon - Sat: 08:00 AM - 04:00 PM"
      - generic [ref=e1020]:
        - generic [ref=e1021]:
          - generic [ref=e1022]:
            - generic [ref=e1023]: Parent's Full Name *
            - textbox [ref=e1024]: John Miller
          - generic [ref=e1025]:
            - generic [ref=e1026]: Child's Name *
            - textbox [ref=e1027]: Lisa
        - generic [ref=e1028]:
          - generic [ref=e1029]:
            - generic [ref=e1030]: Child's Age (Years) *
            - spinbutton [ref=e1031]: "6"
          - generic [ref=e1032]:
            - generic [ref=e1033]: Phone Number *
            - textbox "e.g. 5551234567" [ref=e1034]: "1234567890"
        - generic [ref=e1035]:
          - generic [ref=e1036]: Email Address *
          - textbox [active] [ref=e1037]: john@example.com
        - generic [ref=e1038]:
          - generic [ref=e1039]:
            - generic [ref=e1040]: Program Interested In *
            - combobox [ref=e1041]:
              - option "Select a Program" [selected]
              - option "Play Group"
              - option "Nursery"
              - option "Junior KG"
              - option "Senior KG"
              - option "Activity Classes"
              - option "Summer Camp"
          - generic [ref=e1042]:
            - generic [ref=e1043]: Preferred Visit Date *
            - textbox [ref=e1044]
        - generic [ref=e1045]:
          - generic [ref=e1046]: Your Message (Optional)
          - textbox [ref=e1047]
        - button "Submit Enquiry" [ref=e1048] [cursor=pointer]:
          - img [ref=e1049]
          - generic [ref=e1052]: Submit Enquiry
    - generic [ref=e1054]:
      - generic [ref=e1055]:
        - heading "Contact HoneyKidz" [level=2] [ref=e1056]
        - paragraph [ref=e1058]: Plan a visit, drop a message, or connect with our campus managers directly.
      - generic [ref=e1059]:
        - generic [ref=e1060]:
          - img [ref=e1062]
          - heading "Our Campus Address" [level=3] [ref=e1065]
          - paragraph [ref=e1066]: 123 Joyful Lane, Honey Valley
          - paragraph [ref=e1067]: San Francisco, CA 94102
        - generic [ref=e1068]:
          - img [ref=e1070]
          - heading "Phone Contacts" [level=3] [ref=e1072]
          - paragraph [ref=e1073]: "Office: +1 (555) 123-4567"
          - paragraph [ref=e1074]: "Direct: +1 (555) 987-6543"
        - generic [ref=e1075]:
          - img [ref=e1077]
          - heading "Email Enquiries" [level=3] [ref=e1080]
          - paragraph [ref=e1081]: hello@honeykidz.edu
          - paragraph [ref=e1082]: admissions@honeykidz.edu
        - generic [ref=e1083]:
          - img [ref=e1085]
          - heading "Operating Hours" [level=3] [ref=e1088]
          - paragraph [ref=e1089]: "Mon - Fri: 08:00 AM - 04:00 PM"
          - paragraph [ref=e1090]: "Saturday: 09:00 AM - 01:00 PM"
      - generic [ref=e1091]:
        - iframe [ref=e1093]:
          
        - generic [ref=e1094]:
          - generic [ref=e1095]:
            - heading "Join Our Community" [level=3] [ref=e1096]
            - paragraph [ref=e1097]: We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.
          - generic [ref=e1098]:
            - link "Facebook Link" [ref=e1099] [cursor=pointer]:
              - /url: https://facebook.com
              - img [ref=e1100]
            - link "Instagram Link" [ref=e1102] [cursor=pointer]:
              - /url: https://instagram.com
              - img [ref=e1103]
            - link "Twitter Link" [ref=e1106] [cursor=pointer]:
              - /url: https://twitter.com
              - img [ref=e1107]
            - link "Youtube Link" [ref=e1109] [cursor=pointer]:
              - /url: https://youtube.com
              - img [ref=e1110]
          - generic [ref=e1112]: "#HoneyKidzMoments"
  - contentinfo [ref=e1113]:
    - generic [ref=e1114]:
      - generic [ref=e1115]:
        - generic [ref=e1116]:
          - link "🐝 HoneyKidz" [ref=e1117] [cursor=pointer]:
            - /url: "#home"
            - generic [ref=e1119]: 🐝
            - generic [ref=e1120]: HoneyKidz
          - paragraph [ref=e1121]: Nurturing creativity, confidence, and curiosity through joyful learning.
          - button "Online Admission" [ref=e1122]:
            - img [ref=e1123]
            - generic [ref=e1125]: Online Admission
        - generic [ref=e1126]:
          - heading "Quick Links" [level=3] [ref=e1127]
          - list [ref=e1128]:
            - listitem [ref=e1129]:
              - link "Home" [ref=e1130] [cursor=pointer]:
                - /url: "#home"
            - listitem [ref=e1131]:
              - link "About Us" [ref=e1132] [cursor=pointer]:
                - /url: "#about"
            - listitem [ref=e1133]:
              - link "Facilities" [ref=e1134] [cursor=pointer]:
                - /url: "#facilities"
            - listitem [ref=e1135]:
              - link "Gallery" [ref=e1136] [cursor=pointer]:
                - /url: "#gallery"
            - listitem [ref=e1137]:
              - link "Virtual Tour" [ref=e1138] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=e1139]:
              - link "Testimonials" [ref=e1140] [cursor=pointer]:
                - /url: "#testimonials"
            - listitem [ref=e1141]:
              - link "FAQ" [ref=e1142] [cursor=pointer]:
                - /url: "#faq"
            - listitem [ref=e1143]:
              - link "Contact" [ref=e1144] [cursor=pointer]:
                - /url: "#contact"
        - generic [ref=e1145]:
          - heading "Our Programs" [level=3] [ref=e1146]
          - list [ref=e1147]:
            - listitem [ref=e1148]:
              - link "Play Group" [ref=e1149] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1150]:
              - link "Nursery Class" [ref=e1151] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1152]:
              - link "Junior KG" [ref=e1153] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1154]:
              - link "Senior KG" [ref=e1155] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1156]:
              - link "Activity Classes" [ref=e1157] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1158]:
              - link "Summer Camp" [ref=e1159] [cursor=pointer]:
                - /url: "#programs"
        - generic [ref=e1160]:
          - heading "Newsletter" [level=3] [ref=e1161]
          - paragraph [ref=e1162]: Stay updated on event calendars and parenting workshops.
          - generic [ref=e1163]:
            - textbox "Enter your email" [ref=e1164]
            - button [ref=e1165]:
              - img [ref=e1166]
      - generic [ref=e1169]:
        - generic [ref=e1170]: © 2026 HoneyKidz. All Rights Reserved.
        - generic [ref=e1172]: Designed with love by HoneyKidz Dev Team.
  - generic [ref=e1173]:
    - button "Contact us on WhatsApp" [ref=e1174] [cursor=pointer]:
      - generic: Chat with us! 💬
      - img [ref=e1175]
    - button "Scroll to top" [ref=e1177] [cursor=pointer]:
      - img [ref=e1178]
```

# Test source

```ts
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
> 849 |     await page.selectOption('select[name="program"]', 'Nursery Class');
      |                ^ Error: page.selectOption: Test timeout of 30000ms exceeded.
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
  901 |     await expect(page.locator('text=Got questions?')).toBeVisible();
  902 |     
  903 |     // Fill form and submit
  904 |     await page.fill('input[name="parentName"]', 'Alonso Lopez');
  905 |     await page.fill('input[name="childName"]', 'Roberto');
  906 |     await page.fill('input[name="childAge"]', '3');
  907 |     await page.fill('input[name="phone"]', '9876543210');
  908 |     await page.fill('input[name="email"]', 'alonso@example.es');
  909 |     await page.selectOption('select[name="program"]', 'Nursery Class');
  910 |     const tomorrow = new Date();
  911 |     tomorrow.setDate(tomorrow.getDate() + 2);
  912 |     await page.fill('input[name="visitDate"]', tomorrow.toISOString().split('T')[0]);
  913 |     await page.click('button[type="submit"]');
  914 |     
  915 |     // Confirm success modal is shown in English
  916 |     await expect(page.locator('text=Enquiry Submitted!')).toBeVisible({ timeout: 5000 });
  917 |   });
  918 | 
  919 |   test('Test 112: Site Exploration & FAQ Interaction', async ({ page }) => {
  920 |     // Scroll down to FAQs
  921 |     await page.locator('#faq').scrollIntoViewIfNeeded();
  922 |     // Toggle three FAQ items
  923 |     const panels = page.locator('#faq button');
  924 |     await panels.nth(0).click();
  925 |     await page.waitForTimeout(300);
  926 |     await panels.nth(1).click();
  927 |     await page.waitForTimeout(300);
  928 |     await panels.nth(2).click();
  929 |     await page.waitForTimeout(300);
  930 |     
  931 |     // Scroll back to top
  932 |     await page.evaluate(() => window.scrollTo(0, 0));
  933 |     await page.waitForTimeout(100);
  934 |     expect(await page.evaluate(() => window.scrollY)).toBe(0);
  935 |   });
  936 | 
  937 |   test('Test 113: Mobile Browsing & Contact Flow', async ({ page }) => {
  938 |     await page.setViewportSize({ width: 375, height: 667 });
  939 |     // Open drawer
  940 |     await page.click('header button[aria-label="Toggle menu"]');
  941 |     await page.waitForTimeout(300);
  942 |     
  943 |     // Toggle theme to dark
  944 |     await page.click('header button:has(svg.lucide-moon)');
  945 |     
  946 |     // Click Contact link
  947 |     await page.click('header .xl\\:hidden a[href="#contact"]');
  948 |     await page.waitForTimeout(500);
  949 |     
```