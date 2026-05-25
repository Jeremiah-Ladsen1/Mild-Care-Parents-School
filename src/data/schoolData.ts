import { Program, TeamMember, Facility, BlogPost, FAQ, StudentDashboardData } from '../types';

export const SCHOOL_NAME = "Mild Care Parents School Munyonyo";
export const SCHOOL_ADDRESS = "Ggaba-Munyonyo Road, near Speke Resort, Munyonyo, Kampala, Uganda";
export const SCHOOL_EMAIL = "admissions@mildcareparents.ug";
export const SCHOOL_PHONE = "+256 701 445588";
export const SCHOOL_PHONE_ALT = "+256 772 123456";
export const SCHOOL_WHATSAPP = "https://wa.me/256701445588";
export const SCHOOL_HOURS = "Monday - Friday: 7:30 AM - 5:00 PM | Saturday: 9:00 AM - 1:00 PM";

export const PROGRAMS_DATA: Program[] = [
  {
    id: "nursery",
    name: "Nursery Program",
    ageRange: "Ages 2 - 3",
    duration: "Full Days or half days optional",
    teacherRatio: "1:8",
    classSize: 16,
    overview: "Our Nursery program is designed to provide a warm, nurturing, and secure home-away-from-home where toddlers take their first steps into learning through discovery and expressive play.",
    curriculumHighlights: [
      "Sensory integration and child-led exploration",
      "Gross and fine motor skill coordination training",
      "Introduction to phonics and descriptive vocabularies",
      "Socio-emotional group activities and routine awareness"
    ],
    learningDomains: [
      "Cognitive Development & Spatial Concepts",
      "Language, Phonics & Expressive Arts",
      "Physical Growth & Motor Independence",
      "Social Integration & Emotion Regulation"
    ],
    scheduleSnapshot: [
      "08:00 AM - Warm Welcomes & Morning Circles",
      "09:00 AM - Structured Discovery & Phonic Sounds",
      "10:00 AM - Nutritious Snack & Outdoor Sensory Play",
      "11:00 AM - Music, Rythms & Soft Movement Arts",
      "12:30 PM - Balanced Lunch & Nap/Quiet Time",
      "03:00 PM - Afternoon Creative Arts & Play"
    ],
    extracurriculars: ["Baby Ballet", "Water splash play", "Clay modeling", "Storytelling circle"],
    assessmentMethods: ["Observational progress journals", "Sensory developmental checklists", "Parent-Teacher portfolios"],
    fees: {
      tuitionPerTerm: "UGX 950,000",
      registrationFee: "UGX 100,000",
      activityFee: "UGX 150,000",
      mealPlan: "Included (Full balanced meals & fruit baskets)"
    },
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pre-primary",
    name: "Pre-Primary Program",
    ageRange: "Ages 4 - 5",
    duration: "3 Terms per Year",
    teacherRatio: "1:12",
    classSize: 20,
    overview: "Through highly-interactive, inquiry-driven learning pathways, our Pre-Primary class bridges play and school readiness, developing critical competencies in language, soft STEM, and collaborative skills.",
    curriculumHighlights: [
      "Early literacy, conversational English, and letter tracing",
      "Numeracy foundations, spatial patterns, and counting",
      "Elementary scientific inquiry (plants, weather, and animals)",
      "Vibrant music, drama, and team presentation exercises"
    ],
    learningDomains: [
      "Math Foundations & Patterning",
      "Phonics Reading & Early Handwriting",
      "Global/Environmental Values & Citizenship",
      "Cooperative Project Engagement"
    ],
    scheduleSnapshot: [
      "08:00 AM - Morning Assembly & Devotional Values",
      "08:30 AM - Phonics and Early Literacy Skills",
      "10:00 AM - Health Break (Milk & Freshly Baked Snacks)",
      "10:30 AM - Numeracy and Spatial Mathematics",
      "11:30 AM - Hands-on Science Experiments & Nature Trails",
      "01:00 PM - Hot Healthy Lunch & Creative Play",
      "02:30 PM - Drama, Luganda/Local Language Arts, and Music",
      "04:00 PM - Supervised Departure preparation"
    ],
    extracurriculars: ["Intro to Computers", "Junior Swimming", "Tae Kwon Do for Kids", "Creative Painting Classes"],
    assessmentMethods: ["Phonics reading metrics", "Behavioral adaptation indexes", "Termly milestone indicators"],
    fees: {
      tuitionPerTerm: "UGX 1,150,000",
      registrationFee: "UGX 100,000",
      activityFee: "UGX 180,000",
      mealPlan: "Included (Breakfast, Fruit Time & Balanced Lunch)"
    },
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "primary",
    name: "Primary School (Grades 1 - 6)",
    ageRange: "Ages 6 - 12",
    duration: "3 Terms per Year",
    teacherRatio: "1:18",
    classSize: 24,
    overview: "Our Primary school builds robust academic foundations within Uganda's national primary curriculum framework enriched with global educational standards, cultivating critical thinkers, leaders, and ethical achievers.",
    curriculumHighlights: [
      "Core academic disciplines: Mathematics, English, Integrated Science, and Social Studies",
      "ICT and software foundations to build modern computer literacy from Grade 1",
      "Comprehensive co-curricular paths including debating clubs, music ensembles, and swimming",
      "Ethical education, public presentation and self-leadership practices"
    ],
    learningDomains: [
      "Analytic, Arithmetic, and Scientific Inquiry",
      "Linguistic Excellence & Persuasive Writing",
      "Technological Skillsets & Digital Responsibility",
      "Civic Pride, Character, and Moral Integrity"
    ],
    scheduleSnapshot: [
      "07:30 AM - Arrival & Personal Organization",
      "08:00 AM - Assembly, Anthem, and Spiritual Grounding",
      "08:30 AM - Core Academics (Maths & English Sessions)",
      "10:30 AM - Mid-Morning Energetic Refreshment Break",
      "11:00 AM - Science Experiments & Social Studies Labs",
      "01:00 PM - Rich Healthy Lunch & Athletics Club Time",
      "02:00 PM - ICT Lab / Computer Skills or Arts Workshop",
      "03:30 PM - Co-Curricular Clubs (Music, Dance, Chess, Debate)",
      "04:30 PM - Mentoring Review & Dismissal"
    ],
    extracurriculars: ["Debating & Public Speaking Club", "Modern ICT & Coding Hub", "Music Ensemble & Choir", "Chess & Strategy Guild", "Swimming Gala Team", "Athletics Club"],
    assessmentMethods: ["Formative homework tracking", "Mid-term review worksheets", "End-of-term Uganda curriculum diagnostic examinations", "Comprehensive reports on skill application"],
    fees: {
      tuitionPerTerm: "UGX 1,350,000",
      registrationFee: "UGX 100,000",
      activityFee: "UGX 220,000",
      mealPlan: "Included (Daily heavy lunch, morning tea with biscuits & afternoon juice)"
    },
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600"
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: "director",
    name: "Dr. Florence Namubiru",
    role: "School Director & Founder",
    qualifications: "PhD in Early Childhood Development & Education, Makerere University",
    experience: "18+ Years in Educational Leadership",
    bio: "Dr. Florence founded Mild Care Parents School with a vision of creating a high-standard, warm center for early learning that incorporates family values and scientific pedagogy into Ugandan primary education.",
    philosophy: "Every child is an unique bundle of potential. When nested in love, high standards, and creative freedom, they blossom into compassionate leaders.",
    focusArea: "Strategic growth, global teacher training, and curriculum localization.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "headteacher",
    name: "Mr. Arthur Ssemwogerere",
    role: "Headmaster (Primary Section)",
    qualifications: "M.Ed. in Education Administration, Kyambogo University",
    experience: "12 Years in Primary Curriculum Delivery",
    bio: "Mr. Arthur is dedicated to school system perfection. He guides our teaching team toward creative presentation models, ensuring academic benchmarks are met with joy and active critical thinking.",
    philosophy: "True education is not learning facts, but training the mind to think logically, write cleanly, and lead morally.",
    focusArea: "Mathematics foundations, classroom engagement tracking, and athletic co-curriculars.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "nursery_lead",
    name: "Ms. Gloria Mukasa",
    role: "Lead Early Childhood Specialist (Nursery Section)",
    qualifications: "Diploma in Early Childhood Education, Kyambogo University; Montessori Accredited",
    experience: "8 Years in Toddler Emotional Care",
    bio: "Ms. Gloria excels at gentle behavior tracking, phonics games, and sensory craft design, ensuring toddlers feel secure and excited about learning every day.",
    philosophy: "Toddlers do not learn from words alone; they absorb through environment, textures, kind eyes, and hands-on trial-and-error.",
    focusArea: "Montessori system, phonics storytelling, speech coordination, and food allergy safety.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "ict_head",
    name: "Mr. Jonah Bwire",
    role: "Director of ICT & STEM Programs",
    qualifications: "B.Sc. in Computer Science & Information Technology, Makerere University",
    experience: "6 Years in Children's Tech Encirclement",
    bio: "Mr. Jonah orchestrates our modern computer lab, helping primary students code visual animations, program basic robotics, and leverage digital tools with high responsibility.",
    philosophy: "Children of today must not be passive digital screen consumers. They must be empowered creators, developers, and designers of tools.",
    focusArea: "Interactive Scratch programming, digital safety, and LEGO engineering modules.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
  }
];

export const FACILITIES_DATA: Facility[] = [
  {
    id: "classrooms",
    name: "Bright, Airy SMART Classrooms",
    description: "Our classrooms feature ergonomic modular desks, colorful interactive display boards, and spacious layouts designed to stimulate deep collaborative learning while ensuring physical ease.",
    whyItMatters: "Optimal light and space distribution boost the brain's focus, reduce stress, and support dynamic group projects without feeling confined.",
    category: "classroom",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=500"
  },
  {
    id: "play_area",
    name: "Eco-Friendly Outdoor Adventure Zone",
    description: "Equipped with custom premium wooden slides, physical climbing nets, safe tire swings, and rich green grass fields, our playground is a safe haven for active development.",
    whyItMatters: "Gross motor control, vestibular development, and social negotiation are built naturally through outdoors exercise and free cooperative play.",
    category: "recreation",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=500"
  },
  {
    id: "ict_lab",
    name: "Modern ICT Software Hub & Library",
    description: "Features high-grade computers, student tablets, safe learning software, and a combined physical library of hundreds of colorful books from around the globe.",
    whyItMatters: "Fencing early childhood students into digital competence and rich reading environments builds critical global literacies.",
    category: "academic",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=500"
  },
  {
    id: "dining_hall",
    name: "Safe, Hygienic Dining & Nutritious Kitchen",
    description: "Our state-of-the-art kitchen serves freshly sourced, high-nutrient meals prepared by medical-checked chefs. Free of toxic flavorings, loaded with organic vitamins.",
    whyItMatters: "Stable blood sugar and balanced micronutrients are critical to prevent midday energy slumps, maintaining long-term physical immunity.",
    category: "facility",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=500"
  },
  {
    id: "art_studio",
    name: "Arts, Crafts & Clay Studio Zone",
    description: "A bright creative warehouse where kids can paint directly on canvases, manipulate clean sensory sand, mold clay on basic wheels, and practice weaving.",
    whyItMatters: "Unbounded artistic creation nurtures critical fine motor strength, encourages divergent thinking, and fosters spatial problem solving.",
    category: "recreation",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=500"
  },
  {
    id: "swimming_pool",
    name: "Secure Child-Friendly Aquatic Pool",
    description: "Our dedicated shallow swimming pool is equipped with life vests, certified coaches, safe non-slip surrounds, and continuous crystal-clear filtration.",
    whyItMatters: "Water adjustment builds absolute muscle resistance, increases lung volume capacity, and instills lifelong personal aquatic safety.",
    category: "facility",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=500"
  }
];

export const BLOG_DATA: BlogPost[] = [
  {
    id: "ecde-importance",
    title: "Why Early Childhood Education (ECDE) Predicts Lifelong Cognitive Success",
    excerpt: "New neurological studies explore how early neural connections built between ages 2-5 lay the foundation for critical thinking, mathematics fluency, and vocabulary size.",
    content: "When a child interacts with colorful puzzles, listens to rhythmic sounds, and negotiates playground interactions, their brain generates millions of synapses. Studies by Kyambogo University and global institutes demonstrate that a structured Early Childhood Development and Education (ECDE) environment acts as a permanent academic accelerator. For children in Munyonyo and surrounding Kampala suburbs, enrolling in a play-enriched nursery allows them to learn phonemic rules and spatial relations early, leading to higher mathematics scores in Primary national assessments. At Mild Care Parents School, our early courses integrate Montessori techniques with active speech exercises. This approach guarantees that children are not just cramming numbers, but understanding core physical relationships, preparing them seamlessly for Grade 1 and beyond.",
    category: "Tips",
    author: "Dr. Florence Namubiru",
    authorRole: "Director & Early Learner Researcher",
    date: "May 15, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=500",
    tags: ["ECDE", "Brain Development", "Kampala Education", "Montessori"]
  },
  {
    id: "limiting-screentime",
    title: "Ditching the Screen: Play-Based Activities for Creative Kids at Home",
    excerpt: "Practical guidance for Kampala parents struggling to manage their children's digital exposure. Discover simple, high-engagement physical substitutes.",
    content: "As digital devices become common in Kampala households, child development specialists notice an increase in attention lag, sleep delays, and motor stiffness due to screen habituation. Play-based tactile learning is the natural antidote. Instead of handing your toddler a smartphone while returning home on Ggaba-Munyonyo Road, transition them toward sensory interactions. We suggest five constructive activities: first, clay modeling—this strengthens crucial handwriting muscles; second, pattern sorting—use colored bottle caps to teach arithmetic groupings; third, active kitchen baking tasks; fourth, a physical book nook; and fifth, backyard nature tracking. Fostering immediate tactile skills builds focus blocks that are gold when they start writing in classrooms.",
    category: "Tips",
    author: "Ms. Gloria Mukasa",
    authorRole: "Nursery Lead Caregiver",
    date: "April 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=500",
    tags: ["Parenting Guide", "Screen Time", "Creative Play", "Child Psychology"]
  },
  {
    id: "tech-integrated-learning",
    title: "Unveiling Our New Modern ICT Lab and STEM Curriculum for Grades 1-6",
    excerpt: "Mild Care Munyonyo launches an upgraded digital workshop teaching visual programming, primary electronics, and algorithmic logic responsibly.",
    content: "Mild Care Parents School is thrilled to announce the completion of our modern STEM Hub and digital interactive library. Equipped with the latest workstations, safe sandbox software, and physical engineering kits, our students from Grade 1 through Grade 6 will engage in weekly ICT modules. Under the guidance of our STEM director, Arthur and Jonah, children learn visual block programming with Scratch, build safe electrical loops to light LEDs, learn touch typing, and practice healthy digital manners. This setup ensures that Mild Care students stay competitive in Uganda's expanding digital economy, bridging classical literacy with tomorrow's technical problem solving.",
    category: "News",
    author: "Mr. Jonah Bwire",
    authorRole: "Director of ICT",
    date: "March 12, 2026",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=500",
    tags: ["STEM Hub", "ICT Education", "Primary School Uganda", "School Updates"]
  }
];

export const FAQS_DATA: FAQ[] = [
  {
    category: "general",
    question: "What makes Mild Care Parents School Munyonyo unique?",
    answer: "We blend the standardized National Curriculum of Uganda with international early learning methodologies (like Montessori and Inquiry learning). With secure facilities in Munyonyo, a 1:8 nursery student-teacher ratio, modern IT workshops, child-safe swimming sections, and high nutritional standards, we support the physical, mental, and ethical development of your child."
  },
  {
    category: "general",
    question: "Is there a safe school transportation service available?",
    answer: "Yes. We manage a fleet of modern, highly maintained school vans operated by carefully vetted drivers with assistants. We cover Munyonyo, Ggaba, Buziga, Bunga, Kansanga, Kabalagala, Makindye, and surrounding Kampala areas, with real-time pickup updates for parents."
  },
  {
    category: "fees",
    question: "How are the school fees structured and paid?",
    answer: "Fees are termly and cover tuition, learning materials, and balanced nutritional programs (morning health check milk, organic teas, three-course heavy lunches). Registration fees are one-off. Payments can be securely deposited directly to our bank account (Centenary Bank or Stanbic Bank) or via customized school Mobile Money codes. Detailed termly sheets are distributed on the admissions page."
  },
  {
    category: "fees",
    question: "Do you offer discounts for families presenting multiple siblings?",
    answer: "Yes, we support our community! We offer a 10% discount on termly tuition fees for the second sibling, and a 15% discount for the third and subsequent siblings enrolled here concurrently."
  },
  {
    category: "nursery",
    question: "What safety, hygiene and diaper guidance does the Nursery enforce?",
    answer: "Our nursery is a sterile, carpeted, soft zone with deep padding. Cleanliness is maintained hourly. Our nurse and trained assistants support gentle toilet-training transitions, helping toddlers adjust in a stress-free manner. Diaper updates and diet intakes are logged on parent diaries."
  },
  {
    category: "primary",
    question: "How does the primary section prepare students for academic excellence?",
    answer: "Our classrooms focus on analytical problem-solving rather than rote learning. We maintain a strict size limit of 24 students per primary classroom. This guarantees that teachers can monitor progress daily, conduct diagnostic reviews, and provide personalized coaching to prepare students for top performance on national PLE examinations."
  }
];

export const MOCK_DASHBOARD: StudentDashboardData = {
  studentName: "Derrick Mugisha",
  grade: "Primary 2 (Blue Class)",
  term: "Term II, 2026",
  attendance: {
    totalDays: 60,
    present: 58,
    absent: 2
  },
  academicProgress: [
    { subject: "Mathematics and Analytical Patterns", grade: "A (Excellent)", comment: "Shows outstanding speed in triple-digit arithmetic logic.", score: 92 },
    { subject: "English Literacy & Oral Grammar", grade: "A (Excellent)", comment: "Exceptional vocabulary growth. Creative paragraph writing is expressive.", score: 94 },
    { subject: "Integrated Environmental Science", grade: "B+ (Very Good)", comment: "Enthusiastic during soil and plant experiments. Handled labs with care.", score: 87 },
    { subject: "Social, Moral & Character Studies", grade: "A (Excellent)", comment: "Derrick represents classical values; very helpful to peers in class.", score: 96 },
    { subject: "Computer Literacy & Core Coding", grade: "A (Excellent)", comment: "Quickly grasps visual sequencing in Scratch animation logs.", score: 95 }
  ],
  announcements: [
    {
      id: "a1",
      title: "Annual Sports Gala Day (Munyonyo Field)",
      content: "Join us this Friday at 9:00 AM for our annual Sports Day events. Children will participate in relay races, swimming sprints, and football matches. Please dress them in sports kits with correct color bands (Blue, Red, Yellow). High nutritional lunches will be served to all families.",
      date: "May 24, 2026",
      sender: "Mr. Arthur Ssemwogerere (Headmaster)"
    },
    {
      id: "a2",
      title: "Mid-Term Academic Report Released",
      content: "Our online assessment reports are fully populated. Please consult your portal dashboard to view term worksheets. Physical Parent-Teacher consultation day is scheduled for next Friday.",
      date: "May 18, 2026",
      sender: "Office of Registrar"
    }
  ]
};
export const MOCK_LUNCH_MENU = [
  { day: "Monday", meal: "Steamed fresh local Matooke, groundnut paste (G-nut sauce), boiled pumpkin, and fresh sweet bananas." },
  { day: "Tuesday", meal: "Vegetable infused Rice, golden yellow beans stew, steamed cabbages, and juicy watermelon cubes." },
  { day: "Wednesday", meal: "Nutritious Posho made from high-grade maize, fresh rich beef stew, local green amaranth (Dodo), and ripe papaya." },
  { day: "Thursday", meal: "Irish potatoes fingers, roasted peas stew, crisp carrot salad, and organic orange wedges." },
  { day: "Friday", meal: "Steamed sweet potatoes, local chicken light stew, steamed spinach, and sweet Ugandan yellow pineapples." }
];
