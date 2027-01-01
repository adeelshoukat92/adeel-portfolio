export const site = {
  firstName: 'Adeel',
  name: 'Adeel Shoukat',
  initials: 'AS',
  role: 'Full-stack MERN developer',
  location: 'Lahore, Pakistan',
  email: 'adeelbhatti4846@gmail.com',
  github: 'https://github.com/adeelshoukat92',
  linkedin: 'https://www.linkedin.com/in/adeel-shoukat-b97405261/',
  cv: '/Adeel-Shoukat-CV.pdf',
}

export const nav = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Portfolio' },
  { href: site.cv, label: 'Resume' },
  { href: '#contact', label: 'Contact' },
]

export const hero = {
  greeting: 'Hello!',
  line: 'I build the software businesses run on.',
  support: 'Job management, payments, real-time chat and AI chatbots, all in real products.',
  stat: { value: '4 years', label: 'Experience' },
  code: {
    role: 'Full-stack developer',
    stack: ['React', 'Node.js', 'MongoDB'],
    builds: ['SaaS', 'AI chat', 'payments'],
    openToWork: true,
  },
}

/*
 * `image` is a file name in /public/projects, saved as <image>-720.webp and
 * <image>-1440.webp. Projects without one get a branded placeholder.
 */
export const projects = [
  {
    name: 'MobileWash Pro',
    url: 'https://mobilewashpro.net',
    image: 'mobilewash-pro',
    summary:
      'SaaS for pressure-washing businesses: estimates, scheduling, invoicing, four user roles, real-time chat and Tilled payments, plus a training academy with an AI assistant.',
    tags: ['React', 'Node.js', 'MongoDB', 'Redis', 'Socket.io'],
  },
  {
    name: 'Tempy Hub',
    status: 'Beta',
    url: 'https://hub.tempy.co.uk',
    image: 'tempy-hub',
    summary:
      'Multi-tenant SaaS for UK care homes: staff, rotas, attendance, visitors, evacuation plans, kiosk sign-in and billing.',
    tags: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    name: 'CapME',
    url: 'https://capme.world',
    image: 'capme',
    summary:
      'Social networking backend with real-time messaging and an AI chat that answers from each user’s own data, using RAG and a Neo4j knowledge graph.',
    tags: ['Node.js', 'OpenAI', 'RAG', 'Neo4j', 'Socket.io'],
  },
  {
    name: 'PlanGorilla',
    url: 'https://plangorilla.com',
    image: 'plangorilla',
    summary:
      'Multi-tenant platform for companies, users and hierarchical permissions, with onboarding, reports and external APIs.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    name: 'Sim Deals',
    summary:
      'Backend and admin panel for a SIM sales system handling 250,000+ SIMs, with commission tracking and RICA API activation.',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
]

export const moreProjects = [
  {
    name: 'AngelsBond',
    url: 'https://angelsbond.com',
    image: 'angelsbond',
    tag: 'Wellness',
    summary: 'Admin panel for user wellness data, with real-time chat for consultations.',
  },
  {
    name: 'Goosefix',
    tag: 'Marketplace',
    summary:
      'Website and admin panel connecting professionals with clients, with chat, reviews, Stripe, iDEAL and PayPal.',
  },
  {
    name: 'QAnatomy',
    url: 'https://qanatomy.com',
    tag: 'Education',
    summary: 'Backend and admin panel for an anatomy quiz platform with scoring.',
  },
  {
    name: 'EgoJobs',
    url: 'https://prototype-varuni.vercel.app',
    tag: 'Hiring',
    summary: 'Subscription hiring platform with Stripe payments, chat and candidate profiles.',
  },
  {
    name: 'Privont',
    tag: 'Admin panel',
    summary: 'Multi-role admin panel with data visualization and contact sync.',
  },
]

export const services = [
  {
    title: 'SaaS web apps',
    summary: 'Scheduling, invoicing, payments and real-time updates, from database to interface.',
    project: 'MobileWash Pro',
  },
  {
    title: 'AI chat & integrations',
    summary: 'Chatbots that answer from your own data, built with the OpenAI API, RAG and Neo4j.',
    project: 'CapME',
  },
  {
    title: 'Multi-tenant platforms',
    summary: 'Roles, permissions and dashboards that keep every company’s data separate.',
    project: 'Tempy Hub',
  },
].map(({ project, ...service }) => ({
  ...service,
  project: projects.find(({ name }) => name === project),
}))

export const experience = [
  {
    org: 'Glowingsoft Technologies, Lahore',
    dates: 'May 2024 – present',
    title: 'MERN Stack Developer',
    summary:
      'Building SaaS platforms end to end, including MobileWash Pro, Tempy Hub and CapME, with payments, real-time chat and AI features.',
  },
  {
    org: '724.One, Lahore',
    dates: 'January 2023 – April 2024',
    title: 'React JS Developer',
    summary:
      'Built websites and admin panels for Goosefix, EgoJobs and Privont, with Stripe payments and real-time chat.',
  },
  {
    org: 'University of Education, Lahore',
    dates: 'Graduated 2022',
    title: 'BS Computer Science',
  },
]

export const whyHireMe = {
  summary:
    'I look for the simplest solution that meets the business need, then build it to grow. I work across the whole stack, from MongoDB data models and REST APIs to responsive React interfaces.',
  stats: [
    { value: '4', label: 'Years of experience' },
    { value: projects.length + moreProjects.length, label: 'Projects built' },
    { value: '250K+', label: 'SIMs in a system I built' },
  ],
}

export const technologies = [
  'React',
  'Next.js',
  'Redux Toolkit',
  'Node.js',
  'Express',
  'MongoDB',
  'Redis',
  'Neo4j',
  'Socket.io',
  'OpenAI API',
  'Stripe',
  'AWS S3',
]

export const jobSheet = {
  jobId: 'MW-1042',
  details: [
    { term: 'Client', value: 'Riverside Property Co.' },
    { term: 'Service', value: 'House wash + driveway' },
    { term: 'Amount', value: '$480.00' },
  ],
  stages: [
    {
      id: 'estimate',
      name: 'Estimate',
      status: 'Draft sent',
      tech: 'Unassigned',
      when: 'Awaiting approval',
      note: 'Line items and labour rates come from the catalog. The estimate total is calculated on the server so discounts stay consistent.',
    },
    {
      id: 'scheduled',
      name: 'Scheduled',
      status: 'Booked',
      tech: 'J. Malik',
      when: 'Thu 9:00–12:00',
      note: 'Scheduling rules check technician availability and travel windows before a slot is confirmed.',
    },
    {
      id: 'in-progress',
      name: 'In progress',
      status: 'On site',
      tech: 'J. Malik',
      when: 'Started 09:12',
      note: 'Socket.io pushes status to office and field apps at the same time. An FCM ping reaches the technician if the web socket is idle.',
    },
    {
      id: 'invoiced',
      name: 'Invoiced',
      status: 'Awaiting payment',
      tech: 'J. Malik',
      when: 'Invoice INV-881',
      note: 'The job locks to billed quantities. SendGrid delivers the invoice; Twilio can follow up by SMS if the client prefers it.',
    },
    {
      id: 'paid',
      name: 'Paid',
      status: 'Settled',
      tech: 'J. Malik',
      when: 'Tilled · Visa **** 4242',
      note: 'Tilled captures the card (or ACH) and the job closes. Ledger, commission and client history update together.',
    },
  ],
}
