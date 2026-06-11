# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: honeykidz.spec.js >> Tier 2: Boundary & Edge Cases (50 Tests) >> Test 96: Verify grid items adapt to 1024px viewport without text overlap
- Location: tests\honeykidz.spec.js:750:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.evaluate: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('section:has-text("Our Programs") h3').first()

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
        - button "Toggle menu" [ref=e38]:
          - img [ref=e39]
  - main [ref=e40]:
    - generic [ref=e41]:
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
      - generic [ref=e42]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - generic [ref=e45]:
              - img [ref=e46]
              - generic [ref=e49]: HoneyKidz Preschool & Activity Center
            - heading "Where Little Minds Grow Big Dreams" [level=1] [ref=e50]:
              - text: Where Little Minds Grow
              - generic [ref=e51]:
                - text: Big Dreams
                - img [ref=e52]
            - paragraph [ref=e54]: Nurturing creativity, confidence, and curiosity through joyful early learning.
            - generic [ref=e55]:
              - button "Enroll Now" [ref=e56]:
                - img [ref=e57]
                - generic [ref=e59]: Enroll Now
              - button "Book a School Tour" [ref=e60]:
                - img [ref=e61]
                - generic [ref=e63]: Book a School Tour
          - generic [ref=e65]:
            - generic [ref=e69]:
              - generic [ref=e70]: 🎨
              - img [ref=e72]
              - generic [ref=e92]:
                - img [ref=e93]
                - generic [ref=e96]: Joyful Learning!
            - generic [ref=e97]:
              - generic [ref=e98]: 🧸
              - generic [ref=e99]: Playful
            - generic [ref=e100]:
              - generic [ref=e101]: 📚
              - generic [ref=e102]: Trustworthy
        - generic [ref=e104]:
          - generic [ref=e105]:
            - generic [ref=e106]: 👶
            - heading "500+" [level=3] [ref=e107]:
              - generic [ref=e108]: 500+
            - paragraph [ref=e109]: Happy Students
          - generic [ref=e110]:
            - generic [ref=e111]: 👩‍🏫
            - heading "50+" [level=3] [ref=e112]:
              - generic [ref=e113]: 50+
            - paragraph [ref=e114]: Qualified Teachers
          - generic [ref=e115]:
            - generic [ref=e116]: 🎓
            - heading "10+" [level=3] [ref=e117]:
              - generic [ref=e118]: 10+
            - paragraph [ref=e119]: Years Experience
      - generic:
        - img
    - generic [ref=e121]:
      - generic [ref=e122]:
        - heading "About HoneyKidz" [level=2] [ref=e123]
        - paragraph [ref=e125]: Where learning meets laughter and kids grow in a loving, warm, and secure environment.
      - generic [ref=e126]:
        - generic [ref=e127]:
          - heading "Welcome to HoneyKidz Preschool" [level=3] [ref=e128]
          - paragraph [ref=e129]: At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.
          - paragraph [ref=e130]: With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.
          - generic [ref=e131]:
            - generic [ref=e132]:
              - img [ref=e134]
              - heading "Our Mission" [level=4] [ref=e136]
              - paragraph [ref=e137]: To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.
            - generic [ref=e138]:
              - img [ref=e140]
              - heading "Our Vision" [level=4] [ref=e144]
              - paragraph [ref=e145]: To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.
        - generic [ref=e149]:
          - generic [ref=e150]:
            - generic [ref=e151] [cursor=pointer]: 🎨🧩🧸
            - generic [ref=e152]: Active Toddler Class
          - generic [ref=e153]:
            - generic [ref=e154]: 100%
            - generic [ref=e155]:
              - heading "Child Development Centered" [level=5] [ref=e156]
              - paragraph [ref=e157]: Inquiry-led play style
      - generic [ref=e158]:
        - generic [ref=e159]:
          - heading "Why Choose HoneyKidz?" [level=3] [ref=e160]
          - paragraph [ref=e161]: We offer more than just daycare. We provide a launchpad for your child's future.
        - generic [ref=e162]:
          - generic [ref=e163]:
            - img [ref=e165]
            - heading "100% Safe & Secure" [level=4] [ref=e167]
            - paragraph [ref=e168]: CCTV-monitored classrooms, childproof facilities, and trained medical support.
          - generic [ref=e169]:
            - img [ref=e171]
            - heading "Play-Based Curriculum" [level=4] [ref=e174]
            - paragraph [ref=e175]: Inquiry-led international teaching methods blending STEM with arts and active play.
          - generic [ref=e176]:
            - img [ref=e178]
            - heading "Certified Educators" [level=4] [ref=e183]
            - paragraph [ref=e184]: Highly qualified, warm-hearted, and CPR-certified child care specialists.
          - generic [ref=e185]:
            - img [ref=e187]
            - heading "Holistic Development" [level=4] [ref=e190]
            - paragraph [ref=e191]: Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.
      - generic [ref=e193]:
        - generic [ref=e195]:
          - img [ref=e196]
          - generic [ref=e198]: 👩‍💼
        - generic [ref=e199]:
          - heading "Message from the Founder" [level=3] [ref=e200]
          - blockquote [ref=e201]: "\"Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.\""
          - generic [ref=e202]:
            - heading "Dr. Clara Honey" [level=4] [ref=e203]
            - paragraph [ref=e204]: Founder & Executive Director, Ph.D. in Child Development
    - generic [ref=e206]:
      - generic [ref=e207]:
        - heading "Our Academic Programs" [level=2] [ref=e208]
        - paragraph [ref=e210]: Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.
      - generic [ref=e211]:
        - generic [ref=e212]:
          - generic [ref=e214]:
            - generic [ref=e215]:
              - img [ref=e217]
              - heading "Play Group" [level=3] [ref=e228]
            - generic [ref=e229]:
              - generic [ref=e230]: "Age: 1.5 - 2.5 Years"
              - generic [ref=e231]: "Duration: 3 Hours / Day"
            - list [ref=e232]:
              - listitem [ref=e233]:
                - img [ref=e235]
                - generic [ref=e237]: Sensory Development
              - listitem [ref=e238]:
                - img [ref=e240]
                - generic [ref=e242]: Basic Socialization
              - listitem [ref=e243]:
                - img [ref=e245]
                - generic [ref=e247]: Storytelling & Rhymes
              - listitem [ref=e248]:
                - img [ref=e250]
                - generic [ref=e252]: Fine Motor Activities
          - button "Enroll Now" [ref=e254]:
            - generic [ref=e255]: Enroll Now
            - img [ref=e256]
        - generic [ref=e258]:
          - generic [ref=e260]:
            - generic [ref=e261]:
              - img [ref=e263]
              - heading "Nursery" [level=3] [ref=e271]
            - generic [ref=e272]:
              - generic [ref=e273]: "Age: 2.5 - 3.5 Years"
              - generic [ref=e274]: "Duration: 3.5 Hours / Day"
            - list [ref=e275]:
              - listitem [ref=e276]:
                - img [ref=e278]
                - generic [ref=e280]: Language & Phonics
              - listitem [ref=e281]:
                - img [ref=e283]
                - generic [ref=e285]: Creative Arts & Crafts
              - listitem [ref=e286]:
                - img [ref=e288]
                - generic [ref=e290]: Pre-writing Skills
              - listitem [ref=e291]:
                - img [ref=e293]
                - generic [ref=e295]: Basic Numeracy Intro
          - button "Enroll Now" [ref=e297]:
            - generic [ref=e298]: Enroll Now
            - img [ref=e299]
        - generic [ref=e301]:
          - generic [ref=e303]:
            - generic [ref=e304]:
              - img [ref=e306]
              - heading "Junior KG" [level=3] [ref=e315]
            - generic [ref=e316]:
              - generic [ref=e317]: "Age: 3.5 - 4.5 Years"
              - generic [ref=e318]: "Duration: 4 Hours / Day"
            - list [ref=e319]:
              - listitem [ref=e320]:
                - img [ref=e322]
                - generic [ref=e324]: Structured Literacy
              - listitem [ref=e325]:
                - img [ref=e327]
                - generic [ref=e329]: Mathematical Thinking
              - listitem [ref=e330]:
                - img [ref=e332]
                - generic [ref=e334]: EVS / Science Intro
              - listitem [ref=e335]:
                - img [ref=e337]
                - generic [ref=e339]: Bilingual Expression
          - button "Enroll Now" [ref=e341]:
            - generic [ref=e342]: Enroll Now
            - img [ref=e343]
        - generic [ref=e345]:
          - generic [ref=e347]:
            - generic [ref=e348]:
              - img [ref=e350]
              - heading "Senior KG" [level=3] [ref=e356]
            - generic [ref=e357]:
              - generic [ref=e358]: "Age: 4.5 - 5.5 Years"
              - generic [ref=e359]: "Duration: 4 Hours / Day"
            - list [ref=e360]:
              - listitem [ref=e361]:
                - img [ref=e363]
                - generic [ref=e365]: Advanced Phonics
              - listitem [ref=e366]:
                - img [ref=e368]
                - generic [ref=e370]: Problem Solving Labs
              - listitem [ref=e371]:
                - img [ref=e373]
                - generic [ref=e375]: Global Citizenship
              - listitem [ref=e376]:
                - img [ref=e378]
                - generic [ref=e380]: Primary Prep Program
          - button "Enroll Now" [ref=e382]:
            - generic [ref=e383]: Enroll Now
            - img [ref=e384]
        - generic [ref=e386]:
          - generic [ref=e388]:
            - generic [ref=e389]:
              - img [ref=e391]
              - heading "Activity Classes" [level=3] [ref=e398]
            - generic [ref=e399]:
              - generic [ref=e400]: "Age: 3.0 - 10.0 Years"
              - generic [ref=e401]: "Duration: Flexible / Evenings"
            - list [ref=e402]:
              - listitem [ref=e403]:
                - img [ref=e405]
                - generic [ref=e407]: Music, Dance & Rhythm
              - listitem [ref=e408]:
                - img [ref=e410]
                - generic [ref=e412]: Keyboard & Piano Intro
              - listitem [ref=e413]:
                - img [ref=e415]
                - generic [ref=e417]: Speech & Drama
              - listitem [ref=e418]:
                - img [ref=e420]
                - generic [ref=e422]: Robotics & Coding Basics
          - button "Enroll Now" [ref=e424]:
            - generic [ref=e425]: Enroll Now
            - img [ref=e426]
        - generic [ref=e428]:
          - generic [ref=e430]:
            - generic [ref=e431]:
              - img [ref=e433]
              - heading "Summer Camp" [level=3] [ref=e438]
            - generic [ref=e439]:
              - generic [ref=e440]: "Age: 2.0 - 12.0 Years"
              - generic [ref=e441]: "Duration: 4 Weeks / Seasonal"
            - list [ref=e442]:
              - listitem [ref=e443]:
                - img [ref=e445]
                - generic [ref=e447]: Outdoor Adventure Labs
              - listitem [ref=e448]:
                - img [ref=e450]
                - generic [ref=e452]: Puppet Making & Arts
              - listitem [ref=e453]:
                - img [ref=e455]
                - generic [ref=e457]: Swimming & Splash Play
              - listitem [ref=e458]:
                - img [ref=e460]
                - generic [ref=e462]: Interactive Science Magic
          - button "Enroll Now" [ref=e464]:
            - generic [ref=e465]: Enroll Now
            - img [ref=e466]
    - generic [ref=e469]:
      - generic [ref=e470]:
        - heading "Premium Facilities" [level=2] [ref=e471]
        - paragraph [ref=e473]: Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.
      - generic [ref=e474]:
        - generic [ref=e475]:
          - img [ref=e477]
          - heading "Smart Classrooms" [level=3] [ref=e480]
          - paragraph [ref=e481]: Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.
        - generic [ref=e482]:
          - img [ref=e484]
          - heading "Indoor Play Area" [level=3] [ref=e487]
          - paragraph [ref=e488]: Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.
        - generic [ref=e489]:
          - img [ref=e491]
          - heading "Outdoor Playground" [level=3] [ref=e494]
          - paragraph [ref=e495]: Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.
        - generic [ref=e496]:
          - img [ref=e498]
          - heading "Art & Craft Room" [level=3] [ref=e504]
          - paragraph [ref=e505]: Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.
        - generic [ref=e506]:
          - img [ref=e508]
          - heading "Music & Dance Studio" [level=3] [ref=e512]
          - paragraph [ref=e513]: Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.
        - generic [ref=e514]:
          - img [ref=e516]
          - heading "Library & Story Zone" [level=3] [ref=e518]
          - paragraph [ref=e519]: Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.
        - generic [ref=e520]:
          - img [ref=e522]
          - heading "Safety & CCTV" [level=3] [ref=e524]
          - paragraph [ref=e525]: Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.
        - generic [ref=e526]:
          - img [ref=e528]
          - heading "Medical Assistance" [level=3] [ref=e530]
          - paragraph [ref=e531]: On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.
    - generic [ref=e533]:
      - generic [ref=e534]:
        - heading "Announcements & Event Calendar" [level=2] [ref=e535]
        - paragraph [ref=e537]: Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.
      - generic [ref=e538]:
        - generic [ref=e539]:
          - generic [ref=e540] [cursor=pointer]:
            - generic [ref=e541]:
              - generic [ref=e542]: "13"
              - generic [ref=e543]: JUN
            - generic [ref=e544]:
              - generic [ref=e545]: Saturday • 10:00 AM - 02:00 PM
              - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e546]
          - generic [ref=e547] [cursor=pointer]:
            - generic [ref=e548]:
              - generic [ref=e549]: "15"
              - generic [ref=e550]: JUN
            - generic [ref=e551]:
              - generic [ref=e552]: Monday • 09:00 AM - 01:00 PM
              - heading "Active Summer Camp Kickoff" [level=3] [ref=e553]
          - generic [ref=e554] [cursor=pointer]:
            - generic [ref=e555]:
              - generic [ref=e556]: "21"
              - generic [ref=e557]: JUN
            - generic [ref=e558]:
              - generic [ref=e559]: Sunday • 11:00 AM - 01:00 PM
              - heading "Father's Day Painting Workshop" [level=3] [ref=e560]
          - generic [ref=e561] [cursor=pointer]:
            - generic [ref=e562]:
              - generic [ref=e563]: "26"
              - generic [ref=e564]: JUN
            - generic [ref=e565]:
              - generic [ref=e566]: Friday • 02:00 PM - 05:00 PM
              - heading "KG Graduation & Music Show" [level=3] [ref=e567]
        - generic [ref=e569]:
          - generic [ref=e570]:
            - text: Event Details
            - heading "HoneyKidz Open House & School Tour" [level=3] [ref=e571]
            - paragraph [ref=e572]: Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.
            - generic [ref=e573]:
              - generic [ref=e574]:
                - img [ref=e575]
                - generic [ref=e578]:
                  - generic [ref=e579]: Timings
                  - text: 10:00 AM - 02:00 PM
              - generic [ref=e580]:
                - img [ref=e581]
                - generic [ref=e584]:
                  - generic [ref=e585]: Campus Venue
                  - text: Main Campus Reception
          - button "Add to Calendar" [ref=e586] [cursor=pointer]:
            - img [ref=e587]
            - generic [ref=e589]: Add to Calendar
    - generic [ref=e591]:
      - generic [ref=e592]:
        - heading "Daily Activities Timeline" [level=2] [ref=e593]
        - paragraph [ref=e595]: A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.
      - generic [ref=e598]:
        - generic [ref=e599]:
          - generic [ref=e600]: "1"
          - generic [ref=e602]:
            - generic [ref=e603]:
              - generic [ref=e604]: 👋
              - generic [ref=e605]: 08:30 AM - 09:00 AM
            - heading "Morning Welcome & Assembly" [level=3] [ref=e606]
            - paragraph [ref=e607]: Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.
        - generic [ref=e608]:
          - generic [ref=e609]: "2"
          - generic [ref=e611]:
            - generic [ref=e612]:
              - generic [ref=e613]: 🧠
              - generic [ref=e614]: 09:00 AM - 10:30 AM
            - heading "Cognitive Learning Sessions" [level=3] [ref=e615]
            - paragraph [ref=e616]: Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.
        - generic [ref=e617]:
          - generic [ref=e618]: "3"
          - generic [ref=e620]:
            - generic [ref=e621]:
              - generic [ref=e622]: 📚
              - generic [ref=e623]: 10:30 AM - 11:00 AM
            - heading "Story Telling & Vocabulary" [level=3] [ref=e624]
            - paragraph [ref=e625]: Interactive puppet storytelling and role-play sessions that build social vocabulary.
        - generic [ref=e626]:
          - generic [ref=e627]: "4"
          - generic [ref=e629]:
            - generic [ref=e630]:
              - generic [ref=e631]: 🍎
              - generic [ref=e632]: 11:00 AM - 11:30 AM
            - heading "Nutritional Lunch Break" [level=3] [ref=e633]
            - paragraph [ref=e634]: Healthy meals prepared in-house. Teaching table manners and self-feeding habits.
        - generic [ref=e635]:
          - generic [ref=e636]: "5"
          - generic [ref=e638]:
            - generic [ref=e639]:
              - generic [ref=e640]: 🎨
              - generic [ref=e641]: 11:30 AM - 12:30 PM
            - heading "Creative Arts & Music" [level=3] [ref=e642]
            - paragraph [ref=e643]: Messy clay crafting, easel painting, playing instruments, and free-flow dancing.
        - generic [ref=e644]:
          - generic [ref=e645]: "6"
          - generic [ref=e647]:
            - generic [ref=e648]:
              - generic [ref=e649]: 🏃‍♂️
              - generic [ref=e650]: 12:30 PM - 01:30 PM
            - heading "Outdoor Sandbox & Playground" [level=3] [ref=e651]
            - paragraph [ref=e652]: Active cycling, sensory play in sandboxes, water splash play, and slides.
        - generic [ref=e653]:
          - generic [ref=e654]: "7"
          - generic [ref=e656]:
            - generic [ref=e657]:
              - generic [ref=e658]: ✨
              - generic [ref=e659]: 01:30 PM - 02:00 PM
            - heading "Reflection & Goodbye" [level=3] [ref=e660]
            - paragraph [ref=e661]: Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.
    - generic [ref=e663]:
      - generic [ref=e664]:
        - heading "Interactive Gallery" [level=2] [ref=e665]
        - paragraph [ref=e667]: Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.
      - generic [ref=e668]:
        - button "All" [ref=e669]
        - button "Activities" [ref=e670]
        - button "Events" [ref=e671]
        - button "Classrooms" [ref=e672]
        - button "Celebrations" [ref=e673]
        - button "Sports" [ref=e674]
      - generic [ref=e675]:
        - generic [ref=e676] [cursor=pointer]:
          - img "Math Blocks Class" [ref=e677]
          - generic [ref=e679]:
            - generic [ref=e680]:
              - text: Classrooms
              - heading "Math Blocks Class" [level=4] [ref=e681]
            - img [ref=e683]
        - generic [ref=e686] [cursor=pointer]:
          - img "Easel Painting Fun" [ref=e687]
          - generic [ref=e689]:
            - generic [ref=e690]:
              - text: Activities
              - heading "Easel Painting Fun" [level=4] [ref=e691]
            - img [ref=e693]
        - generic [ref=e696] [cursor=pointer]:
          - img "Soccer Outdoor Training" [ref=e697]
          - generic [ref=e699]:
            - generic [ref=e700]:
              - text: Sports
              - heading "Soccer Outdoor Training" [level=4] [ref=e701]
            - img [ref=e703]
        - generic [ref=e706] [cursor=pointer]:
          - img "Balloon Party Celebration" [ref=e707]
          - generic [ref=e709]:
            - generic [ref=e710]:
              - text: Celebrations
              - heading "Balloon Party Celebration" [level=4] [ref=e711]
            - img [ref=e713]
        - generic [ref=e716] [cursor=pointer]:
          - img "Interactive Museum Visit" [ref=e717]
          - generic [ref=e719]:
            - generic [ref=e720]:
              - text: Events
              - heading "Interactive Museum Visit" [level=4] [ref=e721]
            - img [ref=e723]
        - generic [ref=e726] [cursor=pointer]:
          - img "Creative Reading Circles" [ref=e727]
          - generic [ref=e729]:
            - generic [ref=e730]:
              - text: Classrooms
              - heading "Creative Reading Circles" [level=4] [ref=e731]
            - img [ref=e733]
        - generic [ref=e736] [cursor=pointer]:
          - img "Hula Hoop Gym Class" [ref=e737]
          - generic [ref=e739]:
            - generic [ref=e740]:
              - text: Sports
              - heading "Hula Hoop Gym Class" [level=4] [ref=e741]
            - img [ref=e743]
        - generic [ref=e746] [cursor=pointer]:
          - img "Colorful Confetti Celebration" [ref=e747]
          - generic [ref=e749]:
            - generic [ref=e750]:
              - text: Celebrations
              - heading "Colorful Confetti Celebration" [level=4] [ref=e751]
            - img [ref=e753]
        - generic [ref=e756] [cursor=pointer]:
          - img "Sensory Learning Toys" [ref=e757]
          - generic [ref=e759]:
            - generic [ref=e760]:
              - text: Activities
              - heading "Sensory Learning Toys" [level=4] [ref=e761]
            - img [ref=e763]
    - generic [ref=e767]:
      - generic [ref=e768]:
        - heading "Virtual School Tour" [level=2] [ref=e769]
        - paragraph [ref=e771]: Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.
      - generic [ref=e772]:
        - img "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview" [ref=e773]
        - generic [ref=e774]:
          - button "Play Virtual Tour" [ref=e775] [cursor=pointer]:
            - img [ref=e777]
          - generic [ref=e779]: Play Virtual Tour
    - generic [ref=e781]:
      - generic [ref=e782]:
        - heading "Parent Testimonials" [level=2] [ref=e783]
        - paragraph [ref=e785]: Read how families experience the love, learning, and progress at HoneyKidz.
      - generic [ref=e786]:
        - generic:
          - img
        - generic [ref=e788]:
          - generic [ref=e789]:
            - img [ref=e790]
            - img [ref=e792]
            - img [ref=e794]
            - img [ref=e796]
            - img [ref=e798]
          - blockquote [ref=e800]: "\"HoneyKidz has been an absolute blessing for Leo. His vocabulary has blossomed, and he rushes to get ready for school every morning! The teachers genuinely care for each toddler's growth.\""
          - generic [ref=e801]: 👩‍🦰
          - generic [ref=e802]:
            - heading "Sarah Jenkins" [level=4] [ref=e803]
            - paragraph [ref=e804]: Mother of Leo (Nursery)
        - generic [ref=e805]:
          - button "Previous Testimonial" [ref=e806]:
            - img [ref=e807]
          - generic [ref=e809]:
            - button "Go to testimonial 1" [ref=e810]
            - button "Go to testimonial 2" [ref=e811]
            - button "Go to testimonial 3" [ref=e812]
            - button "Go to testimonial 4" [ref=e813]
          - button "Next Testimonial" [ref=e814]:
            - img [ref=e815]
    - generic [ref=e818]:
      - generic [ref=e819]:
        - heading "Our Pride & Achievements" [level=2] [ref=e820]
        - paragraph [ref=e822]: Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.
      - generic [ref=e823]:
        - generic [ref=e824]:
          - generic [ref=e825]: ❤️
          - heading "100%" [level=3] [ref=e826]:
            - generic [ref=e827]: 100%
          - paragraph [ref=e828]: Parent Satisfaction
        - generic [ref=e829]:
          - generic [ref=e830]: 🧪
          - heading "15+" [level=3] [ref=e831]:
            - generic [ref=e832]: 15+
          - paragraph [ref=e833]: Creative Labs & Studios
        - generic [ref=e834]:
          - generic [ref=e835]: 🎓
          - heading "201+" [level=3] [ref=e836]:
            - generic [ref=e837]: 201+
          - paragraph [ref=e838]: Preschool Alumni Kids
        - generic [ref=e839]:
          - generic [ref=e840]: 🛡️
          - heading "0" [level=3] [ref=e841]
          - paragraph [ref=e842]: Safety Incidents
      - generic [ref=e843]:
        - heading "Prestigious Awards & Certifications" [level=3] [ref=e844]
        - generic [ref=e845]:
          - generic [ref=e846]:
            - img [ref=e848]
            - generic [ref=e854]: "2024"
            - heading "Early Education Excellence Award" [level=4] [ref=e855]
            - paragraph [ref=e856]: Awarded by the Global Care Association for interactive play curriculum.
          - generic [ref=e857]:
            - img [ref=e859]
            - generic [ref=e862]: "2025"
            - heading "Gold Safety & Hygiene Certification" [level=4] [ref=e863]
            - paragraph [ref=e864]: Certified with 5-star ranking for fully children-proof infrastructure.
          - generic [ref=e865]:
            - img [ref=e867]
            - generic [ref=e869]: "2026"
            - heading "Top 10 International Preschools Rank" [level=4] [ref=e870]
            - paragraph [ref=e871]: Recognized as a leading bilingual early preschool by Education Today.
    - generic [ref=e873]:
      - generic [ref=e874]:
        - heading "Admission Process" [level=2] [ref=e875]
        - paragraph [ref=e877]: Four simple, stress-free steps to enroll your child into the HoneyKidz family.
      - generic [ref=e878]:
        - generic [ref=e880]:
          - generic [ref=e881]: "01"
          - img [ref=e883]
          - heading "Submit Enquiry" [level=3] [ref=e886]
          - paragraph [ref=e887]: Fill out our quick online enquiry form below with your basic contact information and child details.
        - generic [ref=e888]:
          - generic [ref=e889]: "02"
          - img [ref=e891]
          - heading "Schedule Visit" [level=3] [ref=e893]
          - paragraph [ref=e894]: Book a school tour online or coordinate with our team to explore classrooms and meet teachers.
        - generic [ref=e895]:
          - generic [ref=e896]: "03"
          - img [ref=e898]
          - heading "Meet Our Team" [level=3] [ref=e903]
          - paragraph [ref=e904]: Discuss your child's habits, interests, and developmental milestones with our expert counselors.
        - generic [ref=e905]:
          - generic [ref=e906]: "04"
          - img [ref=e908]
          - heading "Confirm Admission" [level=3] [ref=e911]
          - paragraph [ref=e912]: Submit the registration forms, complete tuition verification, and secure your toddler's slot.
      - paragraph [ref=e914]: Need help? Contact our Admissions Office directly.
    - generic [ref=e916]:
      - generic [ref=e917]:
        - heading "Frequently Asked Questions" [level=2] [ref=e918]
        - paragraph [ref=e920]: Got questions? We've compiled quick answers to the most common queries from parents.
      - generic [ref=e921]:
        - button "What age groups do you accept?" [ref=e923] [cursor=pointer]:
          - generic [ref=e924]:
            - img [ref=e925]
            - generic [ref=e928]: What age groups do you accept?
          - img [ref=e930]
        - button "What are the school timings?" [ref=e933] [cursor=pointer]:
          - generic [ref=e934]:
            - img [ref=e935]
            - generic [ref=e938]: What are the school timings?
          - img [ref=e940]
        - button "How can I apply for admission?" [ref=e943] [cursor=pointer]:
          - generic [ref=e944]:
            - img [ref=e945]
            - generic [ref=e948]: How can I apply for admission?
          - img [ref=e950]
        - button "Is safe transportation available?" [ref=e953] [cursor=pointer]:
          - generic [ref=e954]:
            - img [ref=e955]
            - generic [ref=e958]: Is safe transportation available?
          - img [ref=e960]
        - button "What is the teacher-to-child ratio?" [ref=e963] [cursor=pointer]:
          - generic [ref=e964]:
            - img [ref=e965]
            - generic [ref=e968]: What is the teacher-to-child ratio?
          - img [ref=e970]
        - button "Are meals provided on campus?" [ref=e973] [cursor=pointer]:
          - generic [ref=e974]:
            - img [ref=e975]
            - generic [ref=e978]: Are meals provided on campus?
          - img [ref=e980]
    - generic [ref=e984]:
      - generic [ref=e985]:
        - generic [ref=e986]:
          - img [ref=e987]
          - generic [ref=e990]: Admission is open
        - heading "Admission Enquiry" [level=2] [ref=e991]
        - paragraph [ref=e993]: Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.
        - generic [ref=e994]:
          - generic [ref=e995]:
            - generic [ref=e996]: 📞
            - generic [ref=e997]: "Admissions: +1 (555) 123-4567"
          - generic [ref=e998]:
            - generic [ref=e999]: 📧
            - generic [ref=e1000]: admissions@honeykidz.edu
          - generic [ref=e1001]:
            - generic [ref=e1002]: 🕒
            - generic [ref=e1003]: "Mon - Sat: 08:00 AM - 04:00 PM"
      - generic [ref=e1006]:
        - generic [ref=e1007]:
          - generic [ref=e1008]:
            - generic [ref=e1009]: Parent's Full Name *
            - textbox [ref=e1010]
          - generic [ref=e1011]:
            - generic [ref=e1012]: Child's Name *
            - textbox [ref=e1013]
        - generic [ref=e1014]:
          - generic [ref=e1015]:
            - generic [ref=e1016]: Child's Age (Years) *
            - spinbutton [ref=e1017]
          - generic [ref=e1018]:
            - generic [ref=e1019]: Phone Number *
            - textbox "e.g. 5551234567" [ref=e1020]
        - generic [ref=e1021]:
          - generic [ref=e1022]: Email Address *
          - textbox [ref=e1023]
        - generic [ref=e1024]:
          - generic [ref=e1025]:
            - generic [ref=e1026]: Program Interested In *
            - combobox [ref=e1027]:
              - option "Select a Program" [selected]
              - option "Play Group"
              - option "Nursery"
              - option "Junior KG"
              - option "Senior KG"
              - option "Activity Classes"
              - option "Summer Camp"
          - generic [ref=e1028]:
            - generic [ref=e1029]: Preferred Visit Date *
            - textbox [ref=e1030]
        - generic [ref=e1031]:
          - generic [ref=e1032]: Your Message (Optional)
          - textbox [ref=e1033]
        - button "Submit Enquiry" [ref=e1034] [cursor=pointer]:
          - img [ref=e1035]
          - generic [ref=e1038]: Submit Enquiry
    - generic [ref=e1040]:
      - generic [ref=e1041]:
        - heading "Contact HoneyKidz" [level=2] [ref=e1042]
        - paragraph [ref=e1044]: Plan a visit, drop a message, or connect with our campus managers directly.
      - generic [ref=e1045]:
        - generic [ref=e1046]:
          - img [ref=e1048]
          - heading "Our Campus Address" [level=3] [ref=e1051]
          - paragraph [ref=e1052]: 123 Joyful Lane, Honey Valley
          - paragraph [ref=e1053]: San Francisco, CA 94102
        - generic [ref=e1054]:
          - img [ref=e1056]
          - heading "Phone Contacts" [level=3] [ref=e1058]
          - paragraph [ref=e1059]: "Office: +1 (555) 123-4567"
          - paragraph [ref=e1060]: "Direct: +1 (555) 987-6543"
        - generic [ref=e1061]:
          - img [ref=e1063]
          - heading "Email Enquiries" [level=3] [ref=e1066]
          - paragraph [ref=e1067]: hello@honeykidz.edu
          - paragraph [ref=e1068]: admissions@honeykidz.edu
        - generic [ref=e1069]:
          - img [ref=e1071]
          - heading "Operating Hours" [level=3] [ref=e1074]
          - paragraph [ref=e1075]: "Mon - Fri: 08:00 AM - 04:00 PM"
          - paragraph [ref=e1076]: "Saturday: 09:00 AM - 01:00 PM"
      - generic [ref=e1077]:
        - iframe [ref=e1079]
        - generic [ref=e1080]:
          - generic [ref=e1081]:
            - heading "Join Our Community" [level=3] [ref=e1082]
            - paragraph [ref=e1083]: We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.
          - generic [ref=e1084]:
            - link "Facebook Link" [ref=e1085] [cursor=pointer]:
              - /url: https://facebook.com
              - img [ref=e1086]
            - link "Instagram Link" [ref=e1088] [cursor=pointer]:
              - /url: https://instagram.com
              - img [ref=e1089]
            - link "Twitter Link" [ref=e1092] [cursor=pointer]:
              - /url: https://twitter.com
              - img [ref=e1093]
            - link "Youtube Link" [ref=e1095] [cursor=pointer]:
              - /url: https://youtube.com
              - img [ref=e1096]
          - generic [ref=e1098]: "#HoneyKidzMoments"
  - contentinfo [ref=e1099]:
    - generic [ref=e1100]:
      - generic [ref=e1101]:
        - generic [ref=e1102]:
          - link "🐝 HoneyKidz" [ref=e1103] [cursor=pointer]:
            - /url: "#home"
            - generic [ref=e1105]: 🐝
            - generic [ref=e1106]: HoneyKidz
          - paragraph [ref=e1107]: Nurturing creativity, confidence, and curiosity through joyful learning.
          - button "Online Admission" [ref=e1108]:
            - img [ref=e1109]
            - generic [ref=e1111]: Online Admission
        - generic [ref=e1112]:
          - heading "Quick Links" [level=3] [ref=e1113]
          - list [ref=e1114]:
            - listitem [ref=e1115]:
              - link "Home" [ref=e1116] [cursor=pointer]:
                - /url: "#home"
            - listitem [ref=e1117]:
              - link "About Us" [ref=e1118] [cursor=pointer]:
                - /url: "#about"
            - listitem [ref=e1119]:
              - link "Facilities" [ref=e1120] [cursor=pointer]:
                - /url: "#facilities"
            - listitem [ref=e1121]:
              - link "Gallery" [ref=e1122] [cursor=pointer]:
                - /url: "#gallery"
            - listitem [ref=e1123]:
              - link "Virtual Tour" [ref=e1124] [cursor=pointer]:
                - /url: "#tour"
            - listitem [ref=e1125]:
              - link "Testimonials" [ref=e1126] [cursor=pointer]:
                - /url: "#testimonials"
            - listitem [ref=e1127]:
              - link "FAQ" [ref=e1128] [cursor=pointer]:
                - /url: "#faq"
            - listitem [ref=e1129]:
              - link "Contact" [ref=e1130] [cursor=pointer]:
                - /url: "#contact"
        - generic [ref=e1131]:
          - heading "Our Programs" [level=3] [ref=e1132]
          - list [ref=e1133]:
            - listitem [ref=e1134]:
              - link "Play Group" [ref=e1135] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1136]:
              - link "Nursery Class" [ref=e1137] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1138]:
              - link "Junior KG" [ref=e1139] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1140]:
              - link "Senior KG" [ref=e1141] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1142]:
              - link "Activity Classes" [ref=e1143] [cursor=pointer]:
                - /url: "#programs"
            - listitem [ref=e1144]:
              - link "Summer Camp" [ref=e1145] [cursor=pointer]:
                - /url: "#programs"
        - generic [ref=e1146]:
          - heading "Newsletter" [level=3] [ref=e1147]
          - paragraph [ref=e1148]: Stay updated on event calendars and parenting workshops.
          - generic [ref=e1149]:
            - textbox "Enter your email" [ref=e1150]
            - button [ref=e1151]:
              - img [ref=e1152]
      - generic [ref=e1155]:
        - generic [ref=e1156]: © 2026 HoneyKidz. All Rights Reserved.
        - generic [ref=e1158]: Designed with love by HoneyKidz Dev Team.
  - button "Contact us on WhatsApp" [ref=e1160] [cursor=pointer]:
    - generic: Chat with us! 💬
    - img [ref=e1161]
```

# Test source

```ts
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
> 752 |     const textHeight = await page.locator('section:has-text("Our Programs") h3').first().evaluate(el => el.clientHeight);
      |                                                                                          ^ Error: locator.evaluate: Test timeout of 30000ms exceeded.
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
  849 |     await page.selectOption('select[name="program"]', 'Nursery Class');
  850 |     const tomorrow = new Date();
  851 |     tomorrow.setDate(tomorrow.getDate() + 1);
  852 |     await page.fill('input[name="visitDate"]', tomorrow.toISOString().split('T')[0]);
```