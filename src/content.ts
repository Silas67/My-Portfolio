// ─────────────────────────────────────────────────────────────
// Silas — portfolio content. This is the ONLY file you need to
// edit to update the site. Replace every [PLACEHOLDER: …] below.
// ─────────────────────────────────────────────────────────────

export type Category = 'all' | 'product' | 'client' | 'tool';

export interface Project {
  id: string;
  number: string;
  category: Exclude<Category, 'all'>;
  name: string;
  image: string;
  year: string;
  headline: string;
  summary: string;
  context: string;
  role: string;
  problem: string;
  built: string[];
  stack: string[];
  result: string;
  change: string;
  tags: string[];
  linkLabel: string;
  /** Real URL, or '' when the link is still a placeholder. */
  linkUrl: string;
}

// ── Contact + identity ── [PLACEHOLDER] values: replace these.
export const site = {
  name: 'Silas',
  fullName: 'Silas Ejimonye',
  role: 'Full-stack developer',
  location: 'Abuja, Nigeria · Working remotely',
  email: 'chibukesilas@gmail.com',
  whatsapp: 'https://wa.me/2340000000000', // [PLACEHOLDER: WhatsApp number]
  github: 'https://github.com/Silas67',
  linkedin: 'https://www.linkedin.com/in/placeholder', // [PLACEHOLDER: LinkedIn]
  cvUrl: '/resume/ejimonye-silas-chibuike.pdf',
  tawkEmbedUrl: 'https://embed.tawk.to/6b03793019c4583cdb84c065/1k82p2pvi',
};

export const copy = {
  resumeLabel: 'Resume / Portfolio',
  available: 'Open to remote full-time and contract work',
  nowLabel: 'Now',
  now: 'Currently building the Dormot resident platform and deepening security, database design, testing and deployment fundamentals.',
  heroLineA: 'Full-stack developer who ships',
  heroLineB: 'real products for real businesses.',
  intro:
    'I’m Silas, a full-stack developer in Abuja. I build with React, Next.js, TypeScript, Tailwind, Laravel, Supabase and Express — and I ship to production, not just to demos.',
  introStory: [
    'I make your business look premium. And build it to work beautifully.',
    'There’s a person, a dream and a lot of hard work behind every business. I want your website to reflect that care.',
    'I’m Silas, a developer in Abuja. I build with your customers in mind, and I want you to feel proud of what we put into the world.',
  ],
  viewWork: 'View work',
  whatsappCta: 'Message me on WhatsApp',
  download: 'Download resume (.txt)',
  print: 'Print resume / Save PDF',
  downloaded: 'Resume text downloaded',
  downloadFailed: 'Download failed — use Print resume below',
  nav: ['Work', 'How I work', 'About', 'Contact'],
  skip: 'Skip to work',
  selected: 'Selected work',
  selectedSub: 'Five shipped projects. Real users, real businesses.',
  all: 'All', product: 'Product', client: 'Client work', tool: 'Tools',
  resultCount: 'projects',
  caseStudy: 'Read case study',
  close: 'Close case study',
  challenge: 'Problem',
  myRole: 'My role',
  whatBuilt: 'What I built',
  stackLabel: 'Stack',
  outcome: 'Result',
  changeLabel: 'One thing I’d change',
  visitLabel: 'Visit live site',
  repoLabel: 'View repository',
  linkPending: 'Live link available on request',
  howLabel: 'How I work',
  howTitle: 'Understand the business. Build what matters.',
  howBody:
    'Every project starts with the people who will use it and the outcome you need. From the first screen to the production build, I keep the work focused, communicate clearly and pay attention to the details.',
  howAiTitle: 'Faster iteration. Thoughtful decisions.',
  howAiBody:
    'I use AI to explore options and speed up routine work. I review the code, check it against the requirements and take responsibility for what ships.',
  howSteps: [
    ['Understand the brief', 'Get clear on your goals, your users and the constraints. Agree on what a useful result looks like before building.'],
    ['Build with purpose', 'Connect thoughtful design with reliable functionality. Keep the code understandable and share progress as the work takes shape.'],
    ['Review, refine, ship', 'Check the important user journeys, responsive layouts and edge cases. Refine the details, then deploy and hand over clearly.'],
  ] as [string, string][],
  skillsLabel: 'Skills',
  skillGroups: [
    ['Strong', 'React · Next.js · TypeScript · Tailwind CSS · Laravel · Supabase · Express'],
    ['Working knowledge', 'React Native · PostgreSQL · Drizzle · Paystack · Stripe Connect · Cloudflare Workers · Clerk · Vercel'],
    ['Currently learning', 'Security fundamentals · Database design · Testing · Deployment & CI/CD'],
  ] as [string, string][],
  aboutLabel: 'About',
  aboutTitle: 'Plain and human.',
  aboutBody:
    'I’m young and I’ve already shipped marketplaces, client sites and internal platforms used by real businesses. I like clear problems, short feedback loops and owning a feature from schema to deploy. I’m easy to work with: I answer fast, say what I don’t know, and finish what I start. Outside work I lead my church’s media team — video and photography for services and events.',
  consulting:
    'Consultant building AI-assisted monitoring tools for security-sector clients.',
  contactLabel: 'Contact',
  contactTitleA: 'Need someone who ships?',
  contactTitleB: 'I reply within 24 hours.',
  contactBody:
    'Remote full-time or contract. Send a message with what you’re building and I’ll tell you honestly whether I’m the right pair of hands.',
  copyEmail: 'Copy email',
  copied: 'Email copied',
  copyFailed: 'Clipboard unavailable — copy the address above manually',
  footer: 'Silas · Full-stack developer · Abuja / Remote',
  sculpture: 'Interactive wire sculpture',
  specimen: 'FORM STUDY 001',
  sculptureHint: 'Click to change form · Focus and use ← → to rotate',
  pause: 'Pause motion', play: 'Resume motion', reset: 'Reset form',
  reduced: 'Reduced motion enabled', paused: 'Paused', running: 'In motion',
  printable: 'Resume summary',
};

export const aboutContent = {
  services: [
    {title: 'Full-stack engineering', body: 'Products that work beyond the first screen. I connect interfaces, APIs, authentication, databases and payments, with React, Next.js, TypeScript, Laravel and Supabase.'},
    {title: 'Web development', body: 'Websites that make a business feel considered and credible. Responsive layouts, clear content and useful journeys that take people from interest to action.'},
    {title: 'UI/UX design', body: 'Turning a brief into something people can understand and use. I work through the structure, flows and visual details so the experience feels consistent from start to finish.'},
    {title: 'Photography & media', body: 'A different way of telling the same story. Outside software, I lead my church’s media team, working with photography and video to capture people, services and events.'},
  ],
  numbers: [
    {value: '20+', label: 'Real projects delivered'},
    {value: '5+', label: 'Years in software engineering'},
    {value: '4', label: 'Roles in one person', detail: 'Full-stack engineering, web development, photography and UI/UX.'},
  ],
  values: [
    {title: 'Useful results', body: 'A website should do something useful for the business and the people using it. I focus on clear journeys, thoughtful details and features that solve the problem behind the brief.'},
    {title: 'Proud to show it', body: 'I care about the work after it leaves my editor. I review the details, test the important journeys and keep refining until I can stand behind what ships.'},
    {title: 'Curious, with purpose', body: 'New tools should make the result better. I explore, ask questions and keep learning, while being honest about what I know and taking responsibility for the decisions I make.'},
  ],
  invitation: 'Let’s turn your roadmap into a reality.',
};

export const projects: Project[] = [
  {
    id: 'ourhousehelp',
    number: '01',
    category: 'product',
    name: 'OurHouseHelp',
    image: '/projects/ourhousehelp.png',
    year: 'Ongoing',
    headline: 'Booking vetted domestic staff in Nigeria, end to end',
    summary:
      'A domestic staffing marketplace: families book cleaners, cooks and nannies; the platform handles profiles, payments and scheduling.',
    context: 'Marketplace platform · Nigeria + UK expansion',
    role: 'Software engineer (not the founder)',
    problem:
      'Hiring domestic staff in Nigeria runs on word of mouth: no verified profiles, no structured booking, no payment trail. The business needed a platform that families could trust and that staff could actually use.',
    built: [
      'Booking flows from request to confirmed job',
      'Credits system for pay-as-you-go bookings',
      'Staff profiles with guarantor registration',
      'Web push notifications for booking updates',
      'Paystack bank account verification for payouts',
      'Query-performance fixes on slow marketplace screens',
      'UK expansion app in React Native with Stripe Connect payments',
    ],
    stack: ['Laravel', 'MySQL', 'React Native', 'Paystack', 'Stripe Connect', 'Web Push'],
    result: '[PLACEHOLDER: metric — e.g. bookings per month, or query time before/after the performance fixes]',
    change:
      'Add automated tests around booking and payments earlier. Those flows grew faster than their safety net, and every change there was more stressful than it needed to be.',
    tags: ['MARKETPLACE', 'LARAVEL', 'PAYMENTS'],
    linkLabel: 'Live platform',
    linkUrl: '', // [PLACEHOLDER: OurHouseHelp link]
  },
  {
    id: 'ze',
    number: '02',
    category: 'client',
    name: 'Zë',
    image: '/projects/ze.png',
    year: '2025',
    headline: 'A fashion event site that handles real RSVP traffic',
    summary:
      'Event site for a fashion client: a fast public site plus a private admin dashboard for managing RSVPs and guest communication.',
    context: 'Client project · houseofze.com',
    role: 'Sole developer — frontend, backend, deploy',
    problem:
      'The client needed a striking event site on a tight timeline, with RSVP collection and guest emails — without paying for heavy backend infrastructure.',
    built: [
      'Vite/React single-page site deployed on Vercel',
      'Cloudflare Worker backend for the RSVP API',
      'Resend integration for transactional guest emails',
      'Cloudflare KV for fast, cheap data storage',
      'Admin dashboard to review and manage responses',
    ],
    stack: ['React', 'Vite', 'Vercel', 'Cloudflare Workers', 'Cloudflare KV', 'Resend'],
    result: '[PLACEHOLDER: metric — e.g. RSVPs handled, or Lighthouse score]',
    change:
      'Give the admin dashboard the same design attention as the public site. It worked, but the people running the event deserved a better tool.',
    tags: ['CLIENT', 'EDGE BACKEND', 'EVENT'],
    linkLabel: 'houseofze.com',
    linkUrl: 'https://houseofze.com',
  },
  {
    id: 'ogwinners',
    number: '03',
    category: 'client',
    name: 'OG Winners Homes',
    image: '/projects/ogwinners.png',
    year: '2025',
    headline: 'A real estate site that turns browsing into enquiries',
    summary:
      'Marketing site for a real estate business: property listings, services, a blog and a contact flow that leads somewhere.',
    context: 'Client project · Next.js',
    role: 'Sole developer — design to deploy',
    problem:
      'The business had properties to sell but no credible web presence. They needed listings people could browse on a phone and a contact flow that turned interest into conversations.',
    built: [
      'Property listing pages with clear details and imagery',
      'Services and about sections that explain the business',
      'Blog structure for market updates and SEO',
      'Contact flow routing enquiries to the team',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    result: '[PLACEHOLDER: metric — e.g. enquiries in the first month, or page-load time]',
    change:
      'Add proper search and filtering to listings from day one. Static listing pages were fine at launch, but the inventory outgrew them quickly.',
    tags: ['CLIENT', 'REAL ESTATE', 'NEXT.JS'],
    linkLabel: 'hill-apartments.vercel.app',
    linkUrl: 'https://hill-apartments.vercel.app/',
  },
  {
    id: 'dormot',
    number: '04',
    category: 'product',
    name: 'Dormot',
    image: '/projects/dormot.png',
    year: 'Ongoing',
    headline: 'One platform, white-labelled for every gated estate',
    summary:
      'A platform for gated-community estates: each estate gets its own branded portal, and residents join through invite-only onboarding.',
    context: 'SaaS platform · Nigeria',
    role: 'Advisory cofounder & frontend developer',
    problem:
      'Gated estates manage residents, dues, access and announcements through WhatsApp groups and paper ledgers. Each estate wants its own system — but nobody wants to pay for custom software.',
    built: [
      'White-labelling: each estate gets its own branding and configuration',
      'Invite-based resident onboarding — no public signups',
      'Frontend architecture in React with TanStack Router',
      'Supabase backend: auth, database and row-level security',
    ],
    stack: ['React', 'TanStack Router', 'Supabase', 'TypeScript', 'Tailwind CSS'],
    result: '[PLACEHOLDER: metric — e.g. estates onboarded, or residents registered]',
    change:
      'Lock the data model down before building white-labelling. Changing a schema that three estates already depend on is much harder than getting it right first.',
    tags: ['SAAS', 'PROPTECH', 'SUPABASE'],
    linkLabel: 'Live platform',
    linkUrl: '', // [PLACEHOLDER: Dormot public link]
  },
  {
    id: 'esinor',
    number: '05',
    category: 'client',
    name: 'Esinor',
    image: '/projects/esinor.png',
    year: '2025',
    headline: 'An editorial showcase for a menswear brand',
    summary:
      'An image-led menswear showcase, bringing tailoring, footwear and accessories into a distinctive editorial gallery.',
    context: 'Menswear brand showcase · esinor.vercel.app',
    role: '[PLACEHOLDER: your role on Esinor]',
    problem:
      'Present a menswear brand through a visual website that puts the collection, craftsmanship and brand identity at the centre of the experience.',
    built: [
      'Image-led gallery showcasing menswear and accessories',
      'Brand-focused presentation of tailoring, footwear and details',
      'Public website deployed on Vercel',
    ],
    stack: ['[PLACEHOLDER: frontend framework]', '[PLACEHOLDER: styling and animation]', 'Vercel'],
    result: 'Public showcase available at esinor.vercel.app.',
    change:
      '[PLACEHOLDER: what you would improve in Esinor]',
    tags: ['MENSWEAR', 'EDITORIAL', 'BRAND WEBSITE'],
    linkLabel: 'esinor.vercel.app',
    linkUrl: 'https://esinor.vercel.app/',
  },
];
