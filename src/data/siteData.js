import {
  BadgeCheck,
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  Cable,
  ChartNoAxesCombined,
  Cloud,
  CloudCog,
  Code2,
  Database,
  Factory,
  GraduationCap,
  Handshake,
  Headphones,
  HeartPulse,
  MessageSquare,
  PanelsTopLeft,
  Rocket,
  Search,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react'

export const services = [
  {
    number: '01',
    title: 'AI & Business Automation',
    summary:
      'Intelligent assistants and automated workflows that help your team move faster.',
    icon: Bot,
    items: [
      'AI Chatbots & Voice Agents',
      'WhatsApp & Calling Automation',
      'RPA & Workflow Automation',
      'Personalised AI Assistants',
    ],
  },
  {
    number: '02',
    title: 'Custom Software Development',
    summary:
      'Purpose-built digital products that fit the way your business actually works.',
    icon: Code2,
    items: [
      'Custom Business Software',
      'Web Applications',
      'CRM & ERP Systems',
      'SaaS & API Development',
    ],
  },
  {
    number: '03',
    title: 'AI & Data Science',
    summary:
      'Turn complex data into useful predictions, decisions and operational insight.',
    icon: BrainCircuit,
    items: [
      'Machine Learning Models',
      'Data Analytics & BI',
      'Predictive Analytics',
      'Computer Vision',
    ],
  },
  {
    number: '04',
    title: 'Cloud & Digital Solutions',
    summary:
      'Reliable cloud foundations and ongoing support for secure digital growth.',
    icon: CloudCog,
    items: [
      'Cloud Deployment & Hosting',
      'Backend Infrastructure',
      'Database Management',
      'Software Maintenance',
    ],
  },
]

export const customCapabilities = [
  {
    title: 'AI assistants built around your knowledge',
    description:
      'Connect internal information, approved business rules and practical workflows.',
    icon: Sparkles,
  },
  {
    title: 'Business software shaped to your operation',
    description:
      'Replace disconnected workarounds with a focused, intuitive system.',
    icon: PanelsTopLeft,
  },
  {
    title: 'Integrated automations across tools',
    description:
      'Connect the platforms your teams already use and remove repetitive handoffs.',
    icon: Cable,
  },
  {
    title: 'Reliable infrastructure from day one',
    description:
      'Design for performance, security and maintainability as your needs expand.',
    icon: ServerCog,
  },
]

export const industries = [
  {
    title: 'Healthcare',
    description: 'Patient support, clinical operations and responsible data tools.',
    icon: HeartPulse,
  },
  {
    title: 'Education',
    description: 'Accessible learning tools, admin automation and better insights.',
    icon: GraduationCap,
  },
  {
    title: 'Real Estate',
    description: 'Lead workflows, property operations and connected client experiences.',
    icon: Building2,
  },
  {
    title: 'Manufacturing',
    description: 'Operational visibility, process automation and predictive insight.',
    icon: Factory,
  },
  {
    title: 'Retail',
    description: 'Personalised journeys, inventory insight and support automation.',
    icon: ShoppingBag,
  },
  {
    title: 'Startups',
    description: 'Focused MVPs, scalable platforms and faster paths to market.',
    icon: Rocket,
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We clarify goals, users, constraints and the highest-value opportunity.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Analyse',
    description:
      'We map workflows, requirements and the highest-value path forward.',
    icon: BarChart3,
  },
  {
    number: '03',
    title: 'Design',
    description:
      'We shape the experience, solution architecture and technical direction.',
    icon: PanelsTopLeft,
  },
  {
    number: '04',
    title: 'Develop',
    description:
      'We build in focused iterations, test continuously and share progress.',
    icon: Code2,
  },
  {
    number: '05',
    title: 'Deploy',
    description:
      'We launch with a clear rollout plan, monitoring and operational readiness.',
    icon: Cloud,
  },
  {
    number: '06',
    title: 'Support',
    description:
      'We maintain, improve and extend the solution as real needs evolve.',
    icon: Headphones,
  },
]

export const projects = [
  {
    title: 'AI Customer Experience Hub',
    category: 'AI & Automation',
    description:
      'A concept support workspace combining a conversational assistant, knowledge search and human escalation.',
    outcomes: ['Faster support routing', 'Unified knowledge', 'Human handoff'],
    icon: MessageSquare,
    visual: 'chat',
  },
  {
    title: 'Operations Control Suite',
    category: 'Custom Software',
    description:
      'A concept operations dashboard bringing orders, tasks, exceptions and team activity into one clear view.',
    outcomes: ['Live operations', 'Clear priorities', 'Reduced handoffs'],
    icon: ChartNoAxesCombined,
    visual: 'dashboard',
  },
  {
    title: 'Predictive Insight Platform',
    category: 'Data & Intelligence',
    description:
      'A concept analytics environment for monitoring trends, forecasting demand and explaining key drivers.',
    outcomes: ['Demand forecasts', 'Decision-ready BI', 'Risk visibility'],
    icon: BarChart3,
    visual: 'analytics',
  },
]

export const reasons = [
  {
    title: 'Personalised solutions',
    description:
      'Every solution starts with your goals, users and operational reality.',
    icon: Handshake,
  },
  {
    title: 'Practical engineering',
    description:
      'We choose useful technology and build it with clarity, reliability and maintainability.',
    icon: BrainCircuit,
  },
  {
    title: 'Transparent communication',
    description:
      'You always understand the work, the decisions and the next step.',
    icon: ShieldCheck,
  },
  {
    title: 'Long-term support',
    description:
      'We stay available to maintain, improve and extend what we build.',
    icon: Users,
  },
]

export const expertise = [
  { label: 'AI & Automation', icon: Bot },
  { label: 'Web Applications', icon: Code2 },
  { label: 'Data & Analytics', icon: Database },
  { label: 'Cloud Platforms', icon: Cloud },
  { label: 'API Integration', icon: Cable },
  { label: 'Product Support', icon: Wrench },
]

export const qualityPoints = [
  {
    title: 'Senior-level attention',
    description: 'Quality, architecture and usability stay central throughout.',
    icon: BadgeCheck,
  },
  {
    title: 'Responsive support',
    description: 'Clear communication keeps decisions and progress visible.',
    icon: Headphones,
  },
]
