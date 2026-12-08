export type SystemStatus = 'live' | 'build';

export const EMPLOYER = {
  name: 'Tamnet Systems',
  href: 'https://www.tamnet.co.ke/',
  place: 'Kisii, Kenya',
  since: 'May 2025',
} as const;

export const REFEREE = {
  name: 'Benard Kinara',
  role: 'Director',
  phone: '+254 703 196 760',
  tel: 'tel:+254703196760',
} as const;

export const LIVE_SCHOOLS: readonly string[] = [
  'Kisii School',
  'Ringa Boys High School',
  'Sawagongo High School',
  'Cardinal Otunga High School',
];

/** Where Denis went to high school — not a system deployment. */
export const HIGH_SCHOOL = 'Chinga Boys High School';

export interface CaseDetail {
  readonly note: string;
  readonly bullets: readonly string[];
}

export interface SystemItem {
  readonly id: string;
  readonly name: string;
  readonly org: string;
  readonly place: string;
  readonly status: SystemStatus;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly icon: 'library' | 'store';
  readonly employer: typeof EMPLOYER | null;
  readonly detail: CaseDetail;
}

export const SYSTEMS: readonly SystemItem[] = [
  {
    id: 'school-library',
    name: 'School library system',
    org: 'Tamnet Systems',
    place: 'Kisii',
    status: 'live',
    summary:
      'I built this at Tamnet Systems during my attachment. It handles the book register, students, borrowing and overdue lists. The dashboard at Cardinal Otunga shows 1,765 books, 4,941 students and 14,726 active borrowings. I installed the same system at Kisii School, Ringa Boys and Sawagongo.',
    tags: ['Books', 'Borrowing', 'Students', 'Reports'],
    icon: 'library',
    employer: EMPLOYER,
    detail: {
      note: 'I built these during my industrial attachment at Tamnet Systems, where I have worked since May 2025. Mr Benard Kinara can confirm the work.',
      bullets: LIVE_SCHOOLS.map((school) => `Live at ${school}`),
    },
  },
  {
    id: 'store',
    name: 'School Stores System',
    org: 'My own build',
    place: 'Actively developed',
    status: 'build',
    summary:
      "I'm building a stores and accounting system for schools. It covers stock, suppliers, purchases, issues, requisitions, budgets, payments and assets. I built a desktop client, a server that runs on the school network, and a web client.",
    tags: ['Inventory', 'Accounting', 'Assets', 'Client / server'],
    icon: 'store',
    employer: null,
    detail: {
      note: "I started this from scratch and I'm still working on it. It's a stores system for school operations, not a retail checkout app.",
      bullets: [
        'I track stock, categories, suppliers, purchases and deliveries',
        'I handle issues, requisitions and approvals',
        'I record budgets, transactions, payments and spending',
        'I keep an asset register with depreciation',
        'I log every action and give each user the right access level',
      ],
    },
  },
];

export const STORE_FACTS: readonly { readonly title: string; readonly body: string }[] = [
  {
    title: 'Inventory and stock',
    body: 'I record each item, its category and where it sits in the store. I track quantities and adjustments so the office can see when stock is low.',
  },
  {
    title: 'Purchasing and suppliers',
    body: 'I keep supplier details in one place and record what was ordered, what arrived and which contract it came under.',
  },
  {
    title: 'Issues and requisitions',
    body: 'I handle issue notes to departments and requisition requests, with an approval step before anything leaves the store.',
  },
  {
    title: 'Accounting',
    body: 'I track each budget, what has been allocated and what has been spent. Payments and transactions are tied to the stock movements they pay for.',
  },
  {
    title: 'Assets',
    body: 'I keep a register of school assets, who holds them and how their value changes over time.',
  },
  {
    title: 'Audit and access',
    body: 'I log every action in the system and give each person the right access, whether they are a super admin, administrator, store manager or auditor.',
  },
];

export const STORE_ARCHITECTURE: readonly { readonly title: string; readonly body: string }[] = [
  {
    title: 'Desktop client',
    body: 'I built a Tauri desktop app for the stores office. It runs in client mode and connects to the server on the school network.',
  },
  {
    title: 'Server',
    body: 'I wrote the server in Rust with Axum. It hosts the shared SQLite database and serves every connected client.',
  },
  {
    title: 'Discovery and sync',
    body: 'I added mDNS and UDP broadcast so clients find the server on their own. JWT login, WebSocket updates and sync logs keep everyone current.',
  },
  {
    title: 'Web client',
    body: 'I built a browser client as well, so the store can be opened from any machine that cannot install the desktop app.',
  },
];

export interface DemoProject {
  readonly name: string;
  readonly url: string;
  readonly label: string;
  readonly detail: string;
}

/** URLs checked over HTTPS on 27 Nov 2026. Descriptions use only what the live pages show. */
export const DEMOS: readonly DemoProject[] = [
  {
    name: 'Tamnet Fleet',
    url: 'https://tamnet-bus-system.netlify.app/',
    label: 'Fleet',
    detail: 'I built a fleet system demo for Tamnet.',
  },
  {
    name: 'M-Pesa Payment',
    url: 'https://mpesa-stk-push.netlify.app/',
    label: 'Payments',
    detail: 'I built an STK push demo: enter a phone number and amount, then pay.',
  },
  {
    name: 'LawFirm OS',
    url: 'https://law-firm-ms-dennis.netlify.app/',
    label: 'Management',
    detail: 'I built a system for tracking cases, clients and practice areas at a law firm.',
  },
  {
    name: 'GlobalPathways',
    url: 'https://globalspathways.com/',
    label: 'Careers',
    detail: 'I built a site for a career placement and global mobility advisory service.',
  },
  {
    name: 'SafariPoints KE',
    url: 'https://safaripoints.netlify.app/',
    label: 'Travel',
    detail: 'I built this travel demo for the Kenyan market.',
  },
];

export interface StackGroup {
  readonly kicker: string;
  readonly items: readonly { readonly name: string; readonly hot?: boolean }[];
}

/** From the skills section of the CV. */
export const STACK: readonly StackGroup[] = [
  {
    kicker: 'Languages',
    items: [
      { name: 'Rust', hot: true },
      { name: 'Python', hot: true },
      { name: 'JavaScript / TypeScript' },
      { name: 'Kotlin' },
      { name: 'SQL' },
    ],
  },
  {
    kicker: 'Machine learning',
    items: [
      { name: 'WhisperX' },
      { name: 'GPT-SoVITS' },
      { name: 'PyAnnote' },
      { name: 'Demucs' },
      { name: 'EfficientNet' },
      { name: 'Groq' },
      { name: 'Azure AI' },
      { name: 'NVIDIA NIM' },
      { name: 'DeepSeek' },
    ],
  },
  {
    kicker: 'Frameworks & tools',
    items: [
      { name: 'Tauri' },
      { name: 'Node.js' },
      { name: 'React' },
      { name: 'FastAPI' },
      { name: 'Android SDK' },
      { name: 'Docker' },
      { name: 'Git' },
      { name: 'Linux' },
    ],
  },
  {
    kicker: 'Infrastructure',
    items: [
      { name: 'WebRTC' },
      { name: 'PostgreSQL' },
      { name: 'Redis' },
      { name: 'Supabase' },
      { name: 'Neon' },
      { name: 'Tinybird' },
    ],
  },
  {
    kicker: 'Payments',
    items: [
      { name: 'M-Pesa Daraja API', hot: true },
      { name: 'Paystack' },
      { name: 'Stripe' },
      { name: 'Square' },
    ],
  },
  {
    kicker: 'AI providers',
    items: [
      { name: 'Claude API' },
      { name: 'Groq' },
      { name: 'GitHub Models' },
      { name: 'Azure AI' },
      { name: 'NVIDIA NIM' },
      { name: 'DeepSeek' },
    ],
  },
  {
    kicker: 'Security',
    items: [
      { name: 'Burp Suite', hot: true },
      { name: 'Client-side code review' },
      { name: 'SQL injection testing' },
      { name: 'Authorised security testing' },
    ],
  },
];

export const SECURITY_NOTE = {
  title: 'Security testing',
  body:
    'I have done authorised security reviews on private systems. In one engagement I used Burp Suite '
    + 'to test a client application and found that database commands were exposed in client-side '
    + 'JavaScript, which allowed queries and updates to be run directly against the database. I '
    + 'reported the finding through a responsible disclosure process. The work was under NDA, so I '
    + 'cannot name the client or share the technical detail.',
} as const;

export const PLATFORMS_NOTE = {
  title: 'Working environments',
  body:
    'I use Arch Linux on my second machine and work comfortably in a Linux environment. My main '
    + 'machine runs Windows because most of the schools and institutions I build for standardise '
    + 'on Windows.',
} as const;

export interface TimelineEntry {
  readonly year: string;
  readonly title: string;
  readonly body: string;
}

export const TIMELINE: readonly TimelineEntry[] = [
  {
    year: '2022',
    title: 'First paid jobs',
    body: 'I took freelance jobs while I was at university, building systems for schools and SACCOs including Kisii School, Ringa High School and Kereri Girls High School.',
  },
  {
    year: '2023',
    title: 'AI and SaaS work',
    body: 'I took on AI and SaaS projects alongside the freelance systems work I was already doing.',
  },
  {
    year: 'May 2025',
    title: 'Tamnet Systems',
    body: 'I joined Tamnet in Kisii as a developer and ML engineer. I work on the school library systems, backend services with M-Pesa payments, and model training. I am still here.',
  },
  {
    year: '2026',
    title: 'Finished Kisii University',
    body: 'BSc Software Engineering / Information Systems. My final year project was document forgery detection with EfficientNet-B4 and GradCAM.',
  },
  {
    year: '2026',
    title: 'Other things',
    body: 'I built ENTITY and OmniVoice Studio. OmniVoice went to the AMD Hackathon ACT II. I am still studying at the University of the People.',
  },
  {
    year: 'Also',
    title: 'Security reviews',
    body: 'I have done authorised testing on private systems under NDA. In one review I found database commands exposed in client-side JavaScript and reported them responsibly.',
  },
];

export const CONTACT = {
  name: 'Denis Ndirangu Kariuki',
  role: 'Software Developer & ML Engineer',
  phone: '+254 792 508 277',
  phoneRaw: '+254792508277',
  tel: 'tel:+254792508277',
  whatsapp:
    'https://wa.me/254792508277?text=Hi%20Denis%2C%20I%20saw%20your%20site%20and%20want%20to%20discuss%20a%20system',
  email: 'kariukidennis782@gmail.com',
  location: 'Nairobi / Kisii, Kenya',
  cv: './Denis_Kariuki_CV.pdf',
} as const;

export const NAV_ITEMS = [
  { id: 'systems', label: 'Systems' },
  { id: 'demos', label: 'Live demos' },
  { id: 'store', label: 'Store system' },
  { id: 'stack', label: 'Stack' },
  { id: 'path', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;
