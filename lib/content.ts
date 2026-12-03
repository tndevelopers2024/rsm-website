/**
 * All website copy lives here so the team can edit content without touching layout.
 * Source: RSM Website Development Brief (draft for review, 24 Nov 2026), the master
 * prompt, and the official PAFLAR congress pages (mypaflar.org).
 * Items marked `pending` are awaiting client confirmation and render with an "Awaiting" tag.
 */

export const site = {
  name: "Rheumatology Society, Mauritius",
  short: "RSM",
  established: "July 2015",
  domain: "rheumatologysociety.org",
  email: "info@rheumatologysociety.org", // proposed: confirm once mailboxes are live
  emailPending: false,
  tagline: "Advancing Rheumatology. Strengthening Care. Shaping the Future.",
};

export type NavChild = { label: string; href: string; desc: string; icon: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
  feature?: { image: "heroTeam" | "heroPanel" | "heroSea" | "heroJoint"; kicker: string; title: string; href: string; cta: string };
};

export const nav: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about", desc: "Our purpose, vision and mission", icon: "Building2" },
      { label: "Our Journey", href: "/about#journey", desc: "Milestones since July 2015", icon: "Milestone" },
      { label: "Future Initiatives", href: "/about#initiatives", desc: "Registries, research & the Centre of Excellence", icon: "Sparkles" },
      { label: "The Team", href: "/committee", desc: "Office bearers and members", icon: "Users" },
    ],
    feature: { image: "heroTeam", kicker: "Est. 2015 · Mauritius", title: "A decade of advancing rheumatology care", href: "/about", cta: "Discover the Society" },
  },
  {
    label: "Education",
    href: "/education",
    children: [
      { label: "Education & CPD", href: "/education", desc: "Quarterly CPD and the annual conference", icon: "GraduationCap" },
      { label: "Research & Publications", href: "/research", desc: "Priorities, guidelines and registries", icon: "Microscope" },
      { label: "Patient Awareness", href: "/awareness", desc: "Campaigns and patient advocacy", icon: "HeartHandshake" },
    ],
    feature: { image: "heroPanel", kicker: "Quarterly CPD", title: "Learning that keeps clinical practice current", href: "/education", cta: "View education" },
  },
  { label: "International", href: "/international" },
  {
    label: "PAFLAR 2027",
    href: "/paflar-2027",
    children: [
      { label: "Congress Overview", href: "/paflar-2027", desc: "Theme, organisers and venue", icon: "CalendarDays" },
      { label: "Programme", href: "/paflar-2027/programme", desc: "Workshop and scientific sessions", icon: "ListChecks" },
      { label: "Accommodation", href: "/paflar-2027/accommodation", desc: "Host venue and nearby hotels", icon: "Hotel" },
      { label: "Welcome to Mauritius", href: "/paflar-2027/mauritius", desc: "The island and things to explore", icon: "TreePalm" },
      { label: "Travel & Logistics", href: "/paflar-2027/travel", desc: "Airport, transfers, visas and weather", icon: "Plane" },
      { label: "Registration", href: "/paflar-2027/register", desc: "Fees and online registration", icon: "Ticket" },
      { label: "Sponsorship", href: "/paflar-2027/sponsorship", desc: "Exhibition booths, symposia and branding", icon: "Handshake" },
    ],
    feature: { image: "heroSea", kicker: "7–9 May 2027 · Flic-en-Flac", title: "7th PAFLAR Congress, Mauritius", href: "/paflar-2027", cta: "Explore the congress" },
  },
  { label: "News & Events", href: "/news" },
  { label: "Sponsorship", href: "/paflar-2027/sponsorship" },
];

export const about = {
  title: "A Movement Towards Better Rheumatology Care.",
  whoWeAre: [
    "Established in July 2015, the Rheumatology Society, Mauritius was founded with a broader ambition than simply advancing a medical speciality. It set out to bring healthcare professionals together, strengthen the practice of rheumatology and address the gaps that affect patients’ access to diagnosis, treatment and long-term care.",
    "Over the years, RSM has worked to build connections between medical professionals, institutions and international rheumatology communities. Its efforts have contributed to a more collaborative environment for rheumatology in Africa, while keeping the needs of patients in Mauritius at the centre of its work.",
    "Today, the Society’s priorities extend across three interconnected areas: advancing specialist knowledge, making care more accessible and developing sustainable systems that can support patients over the long term.",
  ],
  visionIntro: [
    "For RSM, advancing rheumatology is not only about improving medical knowledge. It is also about addressing the inequalities, limitations and gaps that patients experience when seeking care.",
    "Our vision is to help create a healthcare environment in which people living with rheumatic diseases receive timely diagnosis, appropriate treatment and continuous support, regardless of their financial circumstances or the healthcare setting they access.",
  ],
  vision:
    "To establish Mauritius as a centre of excellence in rheumatology, recognised for clinical expertise, equitable access to treatment, research, innovation and sustainable patient care.",
  mission:
    "To strengthen rheumatology services through professional education, scientific research, patient advocacy, institutional collaboration and the development of sustainable healthcare systems.",
  mission2: "",
  pillars: [
    { title: "Advancing Medical Excellence", text: "Strengthening specialist knowledge through education, research and international scientific exchange." },
    { title: "Improving Access to Care", text: "Working towards equitable treatment access across public and private healthcare settings." },
    { title: "Building for the Future", text: "Developing the people, partnerships and systems needed for sustainable rheumatology services." },
  ],
  values: [
    { title: "Equity in Access", text: "Breaking down barriers between public and private healthcare so that access to essential treatments is not determined by a patient’s financial position." },
    { title: "Continuity of Care", text: "Promoting long-term patient follow-up and affordable treatment pathways rather than focusing only on immediate medical intervention." },
    { title: "Capacity Building", text: "Supporting the development of specialist expertise and opportunities for rheumatology professionals in both public and private healthcare." },
    { title: "Innovation and Foresight", text: "Preparing for emerging medical needs through research, international collaboration and forward-looking healthcare initiatives." },
  ],
};

export type Milestone = {
  date: string;
  year: string;
  label: string;
  title: string;
  text: string;
  text2?: string;
  pending?: string;
  future?: boolean;
  highlight?: boolean;
};

export const milestones: Milestone[] = [
  {
    date: "July 2015",
    year: "2015",
    label: "Founded",
    title: "The Establishment of RSM",
    text: "The Rheumatology Society, Mauritius was established in July 2015 to strengthen specialist practice, medical education and collaboration in rheumatology.",
  },
  {
    date: "12 October 2017",
    year: "2017",
    label: "Awareness",
    title: "Taking Rheumatic Disease Awareness to the Community",
    text: "RSM collaborated with the Association of Rheumatology Concern (ARC) and the Chinese Universities Graduate Union to organise a World Arthritis Day awareness campaign at the Municipality of Quatre Bornes.",
  },
  {
    date: "6–8 September 2019",
    year: "2019",
    label: "Defining moment",
    title: "A Defining Moment for African Rheumatology",
    text: "Mauritius hosted the 9th AFLAR Conference from 6–8 September 2019. The gathering helped bring together previously fragmented African rheumatology communities, creating opportunities for stronger regional collaboration, scientific exchange and research publications.",
    text2: "This milestone became an important part of RSM’s contribution to African rheumatology and received wider recognition through multiple publications.",
    highlight: true,
  },
  {
    date: "20 May 2023",
    year: "2023",
    label: "Paediatrics",
    title: "Bringing Attention to Childhood Rheumatic Diseases",
    text: "RSM organised an awareness campaign on Juvenile Idiopathic Arthritis, highlighting the importance of recognising and addressing rheumatic conditions in children.",
  },
  {
    date: "2024–2025",
    year: "2024–25",
    label: "Education",
    title: "Strengthening Scientific Learning",
    text: "The Society expanded its educational activities through yearly scientific conferences and quarterly continuing professional development programmes.",
  },
  {
    date: "7–9 May 2027",
    year: "2027",
    label: "Upcoming",
    title: "Shaping the Next Generation of Paediatric Rheumatologists",
    text: "Mauritius will host the 7th PAFLAR Congress, bringing together regional and international experts with the ambition of advancing paediatric rheumatology education and developing a common curriculum for future specialists.",
    future: true,
  },
];

export const initiatives = [
  { key: "registries", title: "Disease Registries", text: "Developing disease registries to improve understanding of local rheumatic disease patterns and support future research, subject to appropriate governance and data protection requirements.", image: "dna" as const },
  { key: "research", title: "Scientific Research", text: "Encouraging collaborative research and scientific publications that contribute to evidence-based rheumatology practice.", image: "microscope" as const },
  { key: "guidelines", title: "Locally Relevant Clinical Guidelines", text: "Supporting the development of clinical guidelines that reflect local healthcare needs and clinical realities.", image: "doctorReading" as const },
  { key: "awareness", title: "Awareness and Patient Advocacy", text: "Expanding awareness initiatives and supporting efforts that help patients better understand their conditions and treatment options.", image: "holdingHands" as const },
  { key: "international", title: "International Collaboration", text: "Strengthening relationships with regional and international medical communities to encourage knowledge exchange and professional development.", image: "audience" as const },
  { key: "coe", title: "A Centre of Excellence in Rheumatology", text: "Exploring the long-term vision of establishing a Centre of Excellence in Mauritius, subject to feasibility, governance and the necessary approvals.", image: "hospital" as const },
];

/* Detailed milestones for the About page journey (content writer copy). */
export const journeyLong = [
  { year: "2015", title: "Establishing a Foundation for Rheumatology.", text: [
    "The Rheumatology Society, Mauritius was established in July 2015 with the aim of strengthening rheumatology as a medical speciality in the country. The Society brought together medical professionals with a shared interest in improving clinical practice, encouraging scientific learning and raising awareness of rheumatic diseases.",
    "Its establishment provided a platform for professional collaboration and laid the foundation for wider engagement with regional and international rheumatology communities.",
  ] },
  { year: "2017", title: "Bringing Rheumatic Diseases into Public Conversation.", text: [
    "Recognising that better patient outcomes begin with greater awareness, RSM participated in a World Arthritis Day awareness campaign on 12 October 2017.",
    "Organised in collaboration with the Association of Rheumatology Concern (ARC) and the Chinese Universities Graduate Union, the campaign took place at the Municipality of Quatre Bornes. The initiative helped bring attention to rheumatic diseases beyond clinical settings and highlighted the importance of public understanding, awareness and early recognition.",
  ] },
  { year: "2019", title: "Mauritius Helps Unite African Rheumatology.", highlight: true, text: [
    "The 9th African League of Associations for Rheumatology (AFLAR) Conference, held in Mauritius from 6\u20138 September 2019, marked a defining moment in RSM\u2019s institutional journey. Before this gathering, rheumatology communities across different parts of Africa, including Southern, Northern, Eastern and Western Africa, often operated through fragmented regional networks.",
    "The conference created an important platform for these communities to come together, exchange scientific knowledge and develop stronger professional relationships. More than a scientific gathering, it helped lay the groundwork for greater continental collaboration, encouraging joint initiatives, research activity and scientific publications.",
  ] },
  { year: "2023", title: "Raising Awareness of Juvenile Idiopathic Arthritis.", text: [
    "Rheumatic diseases do not affect adults alone. Children can also experience chronic inflammatory conditions that require early recognition, specialist assessment and ongoing care.",
    "On 20 May 2023, RSM organised an awareness campaign focused on Juvenile Idiopathic Arthritis (JIA), held at the Hennessy Park Hotel. The initiative highlighted the importance of recognising childhood rheumatic diseases and improving understanding of the challenges faced by young patients and their families.",
    "This work reflects the Society\u2019s broader commitment to ensuring that rheumatology services address the needs of patients across all stages of life.",
  ] },
  { year: "2024\u20132025", title: "Building a Culture of Continuous Professional Development.", text: [
    "As rheumatology continues to evolve, healthcare professionals need regular opportunities to engage with new research, treatments and clinical developments.",
    "RSM strengthened its educational activities through yearly scientific conferences and quarterly continuing professional development (CPD) programmes. These initiatives create opportunities for clinicians and other healthcare professionals to exchange knowledge, discuss emerging developments and strengthen their clinical capabilities.",
  ] },
  { year: "2027", title: "A Shared Educational Future for Paediatric Rheumatology.", future: true, text: [
    "The next major chapter in RSM\u2019s journey will be the 7th PAFLAR Congress, taking place in Mauritius from 7\u20139 May 2027.",
    "Hosted by RSM and the Paediatric Society of Mauritius in collaboration with PAFLAR, the congress will bring together regional and international specialists to discuss the future of paediatric rheumatology.",
    "One of its most important ambitions is to work towards a common curriculum for training the next generation of paediatric rheumatologists across Africa. A shared educational framework could help strengthen specialist training, encourage consistency in clinical learning and support the development of paediatric rheumatology capacity across the region.",
  ] },
];

export const conferences = [
  { code: "AFLAR", name: "African League of Associations for Rheumatology", region: "Africa" },
  { code: "PAFLAR", name: "Paediatric Society of the African League Against Rheumatism", region: "Africa" },
  { code: "IRACON", name: "Indian Rheumatology Association", region: "India" },
  { code: "EULAR", name: "European Alliance of Associations for Rheumatology", region: "Europe" },
  { code: "ACR", name: "American College of Rheumatology", region: "United States" },
  { code: "SFR", name: "Société Française de Rhumatologie", region: "France" },
  { code: "SOFREMIP", name: "Société Francophone pour la Rhumatologie et les Maladies Inflammatoires en Pédiatrie", region: "Francophone" },
  { code: "JIR", name: "Juvenile Inflammatory Rheumatism network", region: "International" },
  { code: "Global Task Force", name: "Global Task Force", region: "International" },
];

export type Member = { name: string; role: string; title: string; place?: string; officer?: boolean; photo?: string };
export const committee: Member[] = [
  { role: "President", name: "Dr Ouma Devi Koussougbo", title: "Consultant Rheumatologist", place: "Victoria Hospital", officer: true, photo: "/images/team/ouma-koussougbo.jpg" },
  { role: "Vice President", name: "Dr Anupa Roshni Ramjutun Karooa", title: "Consultant Rheumatologist", place: "Victoria Hospital", officer: true, photo: "/images/team/anupa-ramjutun-karooa.jpg" },
  { role: "Secretary", name: "Dr Kamini Boodhoo Munnee", title: "Consultant Rheumatologist", place: "Jawaharlal Nehru Hospital", officer: true, photo: "/images/team/kamini-boodhoo-munnee.jpg" },
  { role: "Vice Secretary", name: "Dr Aminah Dauhoo Fokeerbux", title: "Consultant Rheumatologist", place: "Dr A.G. Jeetoo Hospital", officer: true },
  { role: "Treasurer", name: "Dr Meetranand Thakoor", title: "Consultant Rheumatologist", place: "Sir Seewoosagur Ramgoolam National Hospital", officer: true },
  { role: "Vice Treasurer", name: "Dr Aroona Mudhu", title: "Consultant in Physical Medicine", place: "Sir Seewoosagur Ramgoolam National Hospital", officer: true, photo: "/images/team/aroona-mudhu.jpg" },
  { role: "Executive Member", name: "Dr Nazeerah Dowlut", title: "Consultant-in-Charge, Rheumatology", place: "Jawaharlal Nehru Hospital", officer: true },
  { role: "Strategic Advisor", name: "T. Jayakrishnan", title: "Institutional Development, International Relations & Sponsorships", officer: true, photo: "/images/team/t-jayakrishnan.jpg" },
  { role: "Auditor", name: "Dr Manishrai Sookha", title: "Consultant Rheumatologist", place: "Sir Anerood Jugnauth Hospital", officer: true },
  { role: "Member", name: "Dr Helene Bhoyroo Petit", title: "Consultant Rheumatologist", place: "Private Practice" },
  { role: "Member", name: "Dr Veeraj Ramgoolam", title: "Consultant Rheumatologist", place: "Private Practice" },
  { role: "Member", name: "Dr Sherif Umarkhan", title: "Consultant Rheumatologist", place: "Private Practice" },
  { role: "Member", name: "Dr Noorah Soobratty", title: "Consultant Rheumatologist", place: "Private Practice", photo: "/images/team/noorah-soobratty.jpg" },
  { role: "Member", name: "Dr Khrisna Appavoo", title: "Consultant Rheumatologist", place: "Dr A.G. Jeetoo Hospital" },
];

export const initialsOf = (name: string) =>
  name.replace(/^Dr\.?\s+/, "").split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export const news = [
  {
    date: "7–9 May 2027",
    tag: "Congress",
    title: "Mauritius to host the 7th PAFLAR Congress",
    text: "The Rheumatology Society, Mauritius and the Paediatric Society of Mauritius will host the congress in collaboration with PAFLAR, with about 100 delegates, 30 international and 20 local speakers expected. The pre-congress workshop is at Artemis Cascavelle Hospital; the main congress at the Hilton, Flic-en-Flac.",
    href: "/paflar-2027",
    image: "heroSea" as const,
  },
  {
    date: "May 2026",
    tag: "Conference",
    title: "Rheumatology Congress Mauritius 2026",
    text: "The Society's yearly scientific conference brought together local and international faculty for clinical updates in rheumatology.",
    href: "/news",
    image: "audience2" as const,
  },
  {
    date: "Since July 2025",
    tag: "CPD",
    title: "Quarterly CPD programme",
    text: "Quarterly continuing professional development activities for healthcare professionals. Details of forthcoming sessions will be published here.",
    href: "/education",
    image: "classroom" as const,
  },
  {
    date: "20 May 2023",
    tag: "Awareness",
    title: "Juvenile Idiopathic Arthritis awareness campaign",
    text: "An awareness campaign on Juvenile Idiopathic Arthritis, held at the Hennessy Park Hotel.",
    href: "/awareness",
    image: "childPlay" as const,
  },
];

export const gallery = [
  { cat: "Congresses", caption: "AFLAR Congress · 2019", image: "audience" as const },
  { cat: "CPD", caption: "CPD session", image: "talk" as const },
  { cat: "Congresses", caption: "Annual scientific conference", image: "microphone" as const },
  { cat: "Awareness", caption: "World Arthritis Day · Quatre Bornes, 2017", image: "holdingHands" as const },
  { cat: "Awareness", caption: "JIA awareness campaign · 2023", image: "childPlay" as const },
  { cat: "CPD", caption: "Clinical update", image: "presentation" as const },
  { cat: "Media", caption: "Media coverage", image: "audience3" as const },
  { cat: "Congresses", caption: "Scientific exchange", image: "audience2" as const },
  { cat: "CPD", caption: "Workshop", image: "classroom" as const },
];

/* ------------------------------ PAFLAR 2027 ------------------------------ */

export const congress = {
  name: "7th PAFLAR Congress",
  dates: "7–9 May 2027",
  startISO: "2027-05-07T08:00:00+04:00",
  venue: "Hilton Mauritius Resort & Spa",
  workshopVenue: "Artemis Cascavelle Hospital",
  workshopLocation: "Cascavelle, Mauritius",
  stats: [
    { v: "30", k: "International speakers" },
    { v: "20", k: "Local speakers" },
    { v: "~100", k: "Delegates expected" },
  ],
  location: "Flic-en-Flac, Mauritius",
  theme:
    "Shaping the Future of Paediatric Rheumatology in Africa: Precision Medicine, Innovation, and Collaborative Care.",
  themeParts: ["Precision Medicine", "Innovation", "Collaborative Care"],
  organisers: ["Rheumatology Society, Mauritius", "Paediatric Society of Mauritius", "PAFLAR"],
  headline: "Where Global Expertise Meets the Future of Paediatric Rheumatology.",
  sub: "Join the international paediatric rheumatology community in Mauritius for three days of scientific exchange, education and collaboration.",
  intro:
    "The Rheumatology Society, Mauritius and the Paediatric Society of Mauritius, in collaboration with PAFLAR, are hosting the congress: a pre-congress workshop on 7 May 2027 at Artemis Cascavelle Hospital, followed by the main congress on 8–9 May at the Hilton Mauritius Resort & Spa, Flic-en-Flac. It will bring together healthcare professionals, researchers and international faculty to advance education, research and collaborative care in paediatric rheumatology.",
  links: {
    main: "https://mypaflar.org/congress?c=7th-paflar-congress",
    welcome: "https://mypaflar.org/congress-welcome-note",
    accommodation: "https://mypaflar.org/congress-accommodation",
    paflar: "https://mypaflar.org/",
  },
  // The PAFLAR registration link still points to the 2025 Lagos congress; switch `open` on
  // and set `url` once the organisers publish the 2027 registration page.
  registration: { open: true, url: "/paflar-2027/register", email: "paflar2020@gmail.com" },
};

export const paflarThemes = [
  { title: "Better care for children", text: "Better opportunities and care for children living with paediatric rheumatic diseases." },
  { title: "Education & development", text: "Training and professional development for clinicians across the continent." },
  { title: "Scientific research", text: "Generating evidence relevant to children with rheumatic disease in Africa." },
  { title: "Advocacy", text: "Speaking up for children, families and the services they need." },
  { title: "International networking", text: "Connecting paediatric rheumatology professionals across borders." },
  { title: "Access & equity", text: "Working towards fairer access to specialist paediatric rheumatology care." },
];

export const programme = [
  {
    day: "07",
    weekday: "Friday",
    title: "Pre-congress workshop",
    venue: "Artemis Cascavelle Hospital",
    text: "Hands-on workshops: pGALS, musculoskeletal ultrasound, imaging, patient education and laboratory testing.",
    kind: "Workshop",
  },
  {
    day: "08",
    weekday: "Saturday",
    title: "Scientific congress · Day 1",
    venue: "Hilton Mauritius Resort & Spa",
    text: "Frontiers in rheumatology, childhood lupus, juvenile idiopathic arthritis and African research priorities.",
    kind: "Scientific sessions",
  },
  {
    day: "09",
    weekday: "Sunday",
    title: "Scientific congress · Day 2",
    venue: "Hilton Mauritius Resort & Spa",
    text: "Clinical cases, autoinflammatory conditions, care across the lifespan and the future of training.",
    kind: "Scientific sessions",
  },
];

export type Hotel = { name: string; cat: "host" | "lux" | "mid" | "bou" | "apt" };
export const hotels: Hotel[] = [
  { name: "Hilton Mauritius Resort & Spa", cat: "host" },
  { name: "Sugar Beach", cat: "lux" },
  { name: "La Pirogue", cat: "lux" },
  { name: "Sofitel Mauritius L'Impérial Resort & Spa", cat: "lux" },
  { name: "Maradiva Villas Resort", cat: "lux" },
  { name: "Sands Suites Resort & Spa", cat: "lux" },
  { name: "Pearle Beach Resort & Spa", cat: "mid" },
  { name: "Gold Beach Resort & Spa", cat: "mid" },
  { name: "Anelia Resort & Spa", cat: "mid" },
  { name: "Silver Sands", cat: "mid" },
  { name: "Aanari Hotel & Spa", cat: "bou" },
  { name: "Les 2 Canons Boutique Hotel", cat: "bou" },
  { name: "Manisa Hotel", cat: "bou" },
  { name: "Villas Caroline", cat: "apt" },
  { name: "Jet Villa Flic en Flac", cat: "apt" },
];
export const hotelCats: Record<Hotel["cat"], string> = {
  host: "Official host venue",
  lux: "Luxury resorts",
  mid: "Mid-range",
  bou: "Boutique hotels",
  apt: "Villas & apartments",
};

export const explore = [
  { name: "Black River Gorges National Park", time: "≈ 25 min", text: "Trails and rainforest viewpoints in the island's largest national park.", image: "greenMountains" as const },
  { name: "Chamarel & the Seven Coloured Earths", time: "≈ 35 min", text: "Volcanic landscapes, waterfalls, and coffee and rum tastings.", image: "lagoonMountains" as const },
  { name: "Tamarin Bay", time: "≈ 15 min", text: "Early-morning catamaran trips to see dolphins.", image: "ocean" as const },
  { name: "The coastal road", time: "Near the resort", text: "Beachfront cafés, seafood restaurants and sunset lounges.", image: "beachSunset" as const },
];

export const travelFacts = {
  airport: "Sir Seewoosagur Ramgoolam International Airport (MRU)",
  transfer: "50–60 min",
  weather: [
    { k: "Daytime", v: "26–28°C" },
    { k: "Evening", v: "20–22°C" },
    { k: "Lagoon", v: "25–26°C" },
  ],
  packing: [
    "Lightweight professional attire",
    "Smart-casual clothing",
    "Comfortable walking shoes",
    "Sun protection",
    "A light layer for air-conditioned halls",
  ],
};

export const travelFaq = [
  {
    q: "Entry and visa requirements",
    a: "The official PAFLAR guide indicates that most international delegates receive a free visa on arrival for short stays, and that passports must be valid for the whole stay. Requirements vary by nationality.",
    verify: true,
  },
  {
    q: "Mauritius All-in-One Travel Digital Form",
    a: "Delegates are advised to complete the All-in-One Travel Digital Form online before departure and keep the confirmation (QR code or PDF) to hand on arrival.",
    verify: true,
  },
  {
    q: "Currency",
    a: "The local currency is the Mauritian Rupee (MUR). Major credit cards are widely accepted; carry some cash for markets and tipping. A tourism tax is collected by hotels.",
    verify: true,
  },
  {
    q: "Language",
    a: "English is the official language; French and Mauritian Creole are widely spoken.",
  },
  {
    q: "Local connectivity",
    a: "Wi-Fi is available at the host venue. Local SIM cards and eSIMs from Mauritian mobile operators are available on arrival.",
  },
  {
    q: "Power and plug types",
    a: "230V, 50Hz. Outlets accept Type G (UK three-pin) and Type C (European two-pin) plugs. Bring an adaptor if needed.",
  },
  {
    q: "Airport transfers",
    a: "The official guide states that the local organising team will arrange transfers from the airport to Flic-en-Flac, approximately 50–60 minutes by road. Transfer arrangements are subject to confirmation.",
  },
  {
    q: "Local transportation",
    a: "Taxis and private drivers are the most practical way to explore the island. Ask your hotel to arrange trusted transport.",
  },
  {
    q: "Health and wellbeing",
    a: "Drink bottled or filtered water, apply sunscreen often as UV is strong, wear water shoes near coral, and use insect repellent for evening outdoor dining or forest visits.",
  },
];

/* ------------------------------ Event photographs ------------------------------ */
// Client-supplied photographs (public/images/gallery). Captions kept factual.
export type Photo = { src: string; w: number; h: number; caption: string; cat: "Congress" | "Speakers" | "Delegates" | "International" | "Archive" | "AFLAR 2019" };
const g = (n: number, w: number, h: number, caption: string, cat: Photo["cat"]): Photo => ({ src: `/images/gallery/g${String(n).padStart(2, "0")}.jpg`, w, h, caption, cat });

export const photos: Photo[] = [
  g(9, 1280, 960, "Faculty and delegates · Rheumatology Congress Mauritius 2026", "Delegates"),
  g(11, 960, 1280, "Speaker at the 2026 congress", "Speakers"),
  g(2, 1280, 960, "Scientific session in progress", "Congress"),
  g(5, 1280, 960, "Relevance of Autoantibodies in Rheumatology", "Speakers"),
  g(18, 1024, 768, "At the AFLAR stand", "International"),
  g(1, 1280, 960, "International faculty · Madagascar", "Speakers"),
  g(13, 1280, 960, "Guest lecture", "Speakers"),
  g(16, 1080, 487, "A full house for the scientific programme", "Congress"),
  g(14, 1280, 960, "Session chairs", "Speakers"),
  g(20, 1080, 810, "With colleagues at an international congress", "International"),
  g(8, 1280, 960, "B Cell Depletion in Rheumatology", "Speakers"),
  g(6, 1280, 960, "Organising team and faculty", "Delegates"),
  g(10, 1280, 960, "Congress delegates", "Delegates"),
  g(3, 1280, 960, "Speakers and organisers", "Delegates"),
  g(4, 1280, 960, "Presentation session", "Speakers"),
  g(12, 1280, 576, "Clinical domains of psoriatic disease", "Speakers"),
  g(15, 1280, 576, "Society meeting delegates", "Delegates"),
  g(7, 1280, 960, "Clinical update", "Congress"),
  g(17, 1280, 960, "Group photograph", "Delegates"),
  g(19, 960, 720, "From the Society's archive", "Archive"),
];

/* ------------------------------ PAFLAR 2027 sponsorship ------------------------------ */
export const sponsorship = {
  intro:
    "The Rheumatology Society (Mauritius) and the Paediatric Society of Mauritius are hosting the PAFLAR Congress in collaboration with PAFLAR, on 8–9 May 2027 at the Hilton Mauritius Resort & Spa, Flic-en-Flac, preceded by a full-day pre-congress workshop on 7 May 2027 at Artemis Cascavelle Hospital. Around 100 delegates and 50 speakers from Africa, Europe, India, the USA and Canada are expected. We welcome educational and commercial support from organisations that share our commitment to paediatric rheumatology.",
  stats: [
    { v: "30", k: "International speakers" },
    { v: "20", k: "Local speakers" },
    { v: "~100", k: "Delegates expected" },
    { v: "3", k: "Days, incl. pre-congress workshop" },
  ],
  booths: [
    {
      tier: "Platinum", price: "USD 5,000", area: "24 m²", position: "Maximum visibility at the entrance",
      guide: "Advert on back cover and logo on front cover of the congress guide", flyers: "Up to 5 flyers in congress bags", screen: "Adverts on screen during breaks",
    },
    {
      tier: "Gold", price: "USD 3,500", area: "18 m²", position: "Placed after Platinum booths",
      guide: "Advert on the inside back cover of the congress guide", flyers: "Up to 3 flyers in congress bags", screen: "Adverts on screen during breaks",
    },
    {
      tier: "Silver", price: "USD 2,500", area: "15 m²", position: "Standard placement",
      guide: "Advert on one inside page of the congress guide", flyers: "Up to 3 flyers in congress bags", screen: "Adverts on screen during breaks",
    },
  ],
  symposia: [
    { k: "Lunch Symposium", price: "USD 10,000", items: ["Lunch break for delegates", "90-minute talk", "Promotion of company logo / image"] },
    { k: "Dinner Symposium", price: "USD 15,000", items: ["Dinner for delegates", "90-minute talk", "Promotion of company logo / image"] },
  ],
  education: [
    { k: "Delegate support", d: "Support local and international delegates to attend: air fare, registration and hotel accommodation for international delegates, and registration for local delegates. A list of international speakers requiring support is available." },
    { k: "Workshop support", d: "Provide refreshments and meals for delegates attending the pre-congress workshop." },
  ],
  branding: [
    { k: "Congress bags", price: "MUR 75,000", d: "120 congress bags with the sponsor's logo on top; PAFLAR, Rheumatology Society and Paediatric Society logos below right. Model and material in preparation." },
    { k: "Conference booklet & abstracts guide", price: "MUR 75,000", d: "Covers the abstracts presented at the congress, with the sponsor's advert placed inside the guide." },
    { k: "IT, hybrid & multimedia", price: "USD 3,000", d: "Support for IT, hybrid conference streaming, multimedia and congress photography." },
  ],
  contacts: [
    { name: "Dr (Mrs) Ouma Devi Koussougbo", role: "Chairperson, PAFLAR 2027", org: "President, Rheumatology Society (Mauritius) · Board member & Treasurer, PAFLAR" },
    { name: "Dr Ryad Joomye", role: "Co-chairperson, PAFLAR 2027", org: "President, Paediatric Society of Mauritius" },
    { name: "Dr Meetranand Thakoor", role: "Local contact", org: "Treasurer, Rheumatology Society (Mauritius)" },
  ],
  secretariat: "paflar2020@gmail.com",
};

/** Registration button target: the official page once open, otherwise an email to register interest. */
export const registerHref = congress.registration.open
  ? congress.registration.url
  : `mailto:${congress.registration.email}?subject=${encodeURIComponent("PAFLAR 2027 – register my interest")}`;
export const registerLabel = congress.registration.open ? "Register now" : "Register interest";

/* AFLAR 2019, 9th African League of Associations for Rheumatology congress, Hilton Mauritius (6–8 Sept 2019). */
export const aflarPhotos: Photo[] = [
  { src: "/images/aflar2019/a01.jpg", w: 1800, h: 1201, caption: "Opening address at AFLAR 2019, Hilton Mauritius · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a02.jpg", w: 1800, h: 1201, caption: "Faculty on stage · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a03.jpg", w: 1800, h: 1201, caption: "Delegates of the 9th AFLAR Congress · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a04.jpg", w: 1800, h: 1201, caption: "Faculty and organisers · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a05.jpg", w: 1800, h: 1201, caption: "Welcome evening by the pool · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a06.jpg", w: 1800, h: 1201, caption: "Cultural performance at the welcome evening · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a07.jpg", w: 1800, h: 1201, caption: "Delegates at the welcome evening · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a08.jpg", w: 1800, h: 1201, caption: "Plenary lecture · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a09.jpg", w: 1800, h: 1201, caption: "Scientific session in the ballroom · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a11.jpg", w: 1800, h: 1201, caption: "A full ballroom for the scientific programme · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a12.jpg", w: 1800, h: 1201, caption: "Question from the floor · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a13.jpg", w: 1800, h: 1201, caption: "Plenary lecture · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a14.jpg", w: 1800, h: 1201, caption: "Delegates in session · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a15.jpg", w: 1800, h: 1202, caption: "Speaker at the Rheumatology Society podium · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a16.jpg", w: 1204, h: 1800, caption: "Presentation by a local speaker · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a17.jpg", w: 1800, h: 1201, caption: "Discussion between sessions · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a18.jpg", w: 1800, h: 1201, caption: "Delegates in discussion · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a19.jpg", w: 1800, h: 1201, caption: "Speaker presenting regional data · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a20.jpg", w: 1800, h: 1201, caption: "Garden networking evening · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a21.jpg", w: 1800, h: 1201, caption: "Colleagues at the networking evening · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a22.jpg", w: 1800, h: 1201, caption: "Delegates from across Africa · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a23.jpg", w: 1800, h: 1202, caption: "Networking in the gardens · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a24.jpg", w: 1800, h: 1201, caption: "Lecture · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a25.jpg", w: 1800, h: 1201, caption: "Speakers after their session · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a26.jpg", w: 1800, h: 1201, caption: "Congress dinner · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a27.jpg", w: 1800, h: 1201, caption: "Congress dinner · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a28.jpg", w: 1800, h: 1201, caption: "Congress dinner at the Hilton · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a29.jpg", w: 1800, h: 1201, caption: "Delegates at the congress dinner · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a30.jpg", w: 1800, h: 1201, caption: "Guest lecture · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a31.jpg", w: 1800, h: 1201, caption: "AWIR session · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a32.jpg", w: 1800, h: 1201, caption: "Women in rheumatology session · AFLAR 2019", cat: "AFLAR 2019" },
  { src: "/images/aflar2019/a33.jpg", w: 1800, h: 540, caption: "AFLAR 2019 group photograph · AFLAR 2019", cat: "AFLAR 2019" },
];

/* Participant & admin portal (separate Vercel project). */
export const PORTAL_URL = (process.env.NEXT_PUBLIC_PORTAL_URL || "https://app.rheumatologysociety.org").replace(/\/$/, "");
