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
    slug: 'ai-business-automation',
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
    detailTitle: 'AI that takes care of repetitive work and helps people move faster.',
    detailDescription:
      'We design intelligent assistants and automated workflows around your existing business processes, so teams can spend less time on routine tasks and more time on decisions that need human judgement.',
    whatHappens: [
      {
        title: 'Current workflow review',
        description:
          'We map the requests, handoffs and repetitive actions that currently slow your team down.',
      },
      {
        title: 'AI and automation design',
        description:
          'We decide where an assistant, rules-based workflow or human approval step is most useful.',
      },
      {
        title: 'System integration',
        description:
          'The solution connects with the tools, forms, messages and internal knowledge your team already uses.',
      },
      {
        title: 'Testing and launch',
        description:
          'We test real scenarios, define safe fallbacks and make sure people can easily take over when needed.',
      },
    ],
    impact: [
      {
        title: 'Less repetitive work',
        description:
          'Routine questions, data entry and handoffs can happen automatically.',
      },
      {
        title: 'Faster response times',
        description:
          'Customers and internal teams receive quicker, more consistent answers.',
      },
      {
        title: 'Better use of human time',
        description:
          'Your people can focus on exceptions, relationships and higher-value decisions.',
      },
    ],
  },
  {
    number: '02',
    slug: 'custom-software-development',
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
    detailTitle: 'Custom software shaped around your operation, users and future plans.',
    detailDescription:
      'We create purpose-built web applications and business systems that replace disconnected workarounds with a clear, reliable experience designed for your organisation.',
    whatHappens: [
      {
        title: 'Business and user discovery',
        description:
          'We learn how work currently happens, who uses the system and which problems create the most friction.',
      },
      {
        title: 'Experience and architecture design',
        description:
          'We structure the product, user journeys and technical foundation before development begins.',
      },
      {
        title: 'Iterative development',
        description:
          'We build and test focused features, share progress and refine decisions with your team.',
      },
      {
        title: 'Launch and ongoing improvement',
        description:
          'We deploy the solution, support adoption and improve it as your operation evolves.',
      },
    ],
    impact: [
      {
        title: 'A system that fits',
        description:
          'The workflow follows your business instead of forcing teams to adapt to a generic product.',
      },
      {
        title: 'Less operational friction',
        description:
          'Teams work from clearer information with fewer manual handoffs and duplicate records.',
      },
      {
        title: 'A scalable foundation',
        description:
          'The application is designed to expand as users, processes and integrations grow.',
      },
    ],
  },
  {
    number: '03',
    slug: 'ai-data-science',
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
    detailTitle: 'Turn business data into useful insight, prediction and intelligent decisions.',
    detailDescription:
      'We help organisations organise their information, understand patterns and apply machine learning where it can create measurable operational value.',
    whatHappens: [
      {
        title: 'Data and goal assessment',
        description:
          'We identify the decision to improve, the data available and the quality or access constraints.',
      },
      {
        title: 'Analysis and model exploration',
        description:
          'We explore patterns, build useful baselines and choose an approach that fits the problem.',
      },
      {
        title: 'Model and dashboard development',
        description:
          'We develop predictive models, analytics views or computer vision workflows with clear outputs.',
      },
      {
        title: 'Validation and deployment',
        description:
          'We test performance, explain limitations and integrate the result into a usable workflow.',
      },
    ],
    impact: [
      {
        title: 'Earlier visibility',
        description:
          'Teams can identify trends, risks and opportunities before they become urgent.',
      },
      {
        title: 'Clearer decisions',
        description:
          'Dashboards and models turn complex information into practical next actions.',
      },
      {
        title: 'Better prediction',
        description:
          'Useful forecasts and classifications can support planning, prioritisation and prevention.',
      },
    ],
  },
  {
    number: '04',
    slug: 'cloud-digital-solutions',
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
    detailTitle: 'Reliable cloud foundations that keep your digital products secure and available.',
    detailDescription:
      'We plan, deploy and maintain the infrastructure behind your software so it can perform reliably, scale responsibly and remain easy to support.',
    whatHappens: [
      {
        title: 'Infrastructure review',
        description:
          'We assess current hosting, application dependencies, data needs and operational risks.',
      },
      {
        title: 'Cloud architecture design',
        description:
          'We define a secure, cost-conscious setup with clear ownership and recovery plans.',
      },
      {
        title: 'Deployment and integration',
        description:
          'We configure environments, databases, services and deployment workflows.',
      },
      {
        title: 'Monitoring and maintenance',
        description:
          'We establish visibility, updates, backups and a practical support process.',
      },
    ],
    impact: [
      {
        title: 'More dependable availability',
        description:
          'Your application has a clear deployment and recovery strategy.',
      },
      {
        title: 'A safer foundation',
        description:
          'Access, backups, updates and environment boundaries are considered from the start.',
      },
      {
        title: 'Easier ongoing support',
        description:
          'Clear infrastructure and documentation make future changes less risky.',
      },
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
