const experience = [
  {
    id: 'integration-hub',
    name: 'Retail integration hub',
    role: 'Software Integration Engineer',
    period: 'Mar 2026 – Nov 2026',
    from: 2026.17,
    color: '#4b8bd6',
    tech: ['Node.js', 'TypeScript', 'Fastify', 'BullMQ', 'Redis', 'PostgreSQL', 'MongoDB', 'Next.js', 'React', 'Docker', 'AWS'],
    hub: true,
    missions: [
      {
        title: 'Event-driven hub',
        text: 'Built and owned it end to end, ERP to marketplaces.',
        keywords: ['multi-tenant', 'queues', '86% of commits'],
        tech: ['Node.js', 'TypeScript', 'Fastify', 'BullMQ', 'Redis', 'PostgreSQL', 'MongoDB'],
      },
      {
        title: '7 platform connectors',
        text: 'One isolated adapter per marketplace and ERP.',
        keywords: ['Mercado Livre', 'Shopee', 'TikTok Shop', 'TOTVS', 'idempotency', 'DLQ'],
        tech: ['Node.js', 'TypeScript'],
      },
      {
        title: 'Safe deploys',
        text: 'Traced, tested, with one-click rollback.',
        keywords: ['Sentry', 'Playwright', 'CI/CD'],
        tech: ['Docker', 'AWS'],
      },
    ],
  },
  {
    id: 'survey-saas',
    name: 'Survey SaaS',
    role: 'FullStack Developer',
    period: 'Nov 2025 – Mar 2026',
    from: 2025.83,
    color: '#a99cf0',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'AWS'],
    missions: [
      {
        title: 'Real-time editing',
        text: 'Collaborative surveys in the browser.',
        keywords: ['Liveblocks', 'WebSockets', 'Storybook'],
        tech: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
      },
      {
        title: 'Serverless AI',
        text: 'LLM features shipped to production.',
        keywords: ['OpenAI', 'Bedrock', 'SST', 'SQS'],
        tech: ['TypeScript', 'AWS'],
      },
    ],
  },
  {
    id: 'messaging-saas',
    name: 'Healthcare messaging SaaS',
    role: 'Software Engineer',
    period: 'Sep 2025 – Feb 2026',
    from: 2025.67,
    color: '#70c7c0',
    tech: ['NestJS', 'TypeScript', 'React', 'AWS'],
    missions: [
      {
        title: 'WhatsApp automation',
        text: 'Async conversation flows on microservices.',
        keywords: ['RabbitMQ', 'NestJS', 'Auth0 SSO'],
        tech: ['NestJS', 'TypeScript'],
      },
    ],
  },
  {
    id: 'sales-dashboards',
    name: 'Sales dashboards',
    role: 'Full Stack Developer',
    period: 'Jul 2024 – Jun 2025',
    from: 2024.5,
    color: '#ffd36b',
    tech: ['Angular', 'Vue', 'SQL'],
    missions: [
      {
        title: 'KPI dashboards',
        text: 'Sales and finance for a global beverage company.',
        keywords: ['microfrontends', 'SQL tuning'],
        tech: ['Angular', 'Vue'],
      },
    ],
  },
  {
    id: 'ecommerce-agency',
    name: 'E-commerce agency',
    role: 'Software Engineer',
    period: 'May 2023 – Jul 2024',
    from: 2023.33,
    color: '#c1440e',
    tech: ['Python', 'Flask', 'FastAPI', 'Django'],
    missions: [
      {
        title: 'AI back ends',
        text: 'Python APIs and email automation for stores.',
        keywords: ['LangChain', 'REST', 'WebSockets'],
        tech: ['Python'],
      },
    ],
  },
]

export default experience
