const experience = [
  {
    id: 'integration-hub',
    name: 'Retail integration hub',
    role: 'Software Integration Engineer',
    period: 'Mar 2026 – Nov 2026',
    from: 2026.17,
    color: '#4b8bd6',
    summary: 'Multi-tenant hub connecting a retail ERP to stores and marketplaces.',
    tech: ['Node.js', 'TypeScript', 'Fastify', 'BullMQ', 'Redis', 'PostgreSQL', 'MongoDB', 'Next.js', 'React', 'Sentry', 'Vitest', 'Playwright', 'Docker', 'AWS'],
    hub: true,
    missions: [
      {
        title: 'Multi-tenant integration hub',
        problem: 'Retailers needed orders, stock, prices and invoices to flow between their ERP and marketplaces with no manual work.',
        part: 'Owned it from design to support: an API that only validates and enqueues, workers with one queue per platform and isolated adapters, plus the admin panel.',
        result: 'Author of about 86% of the commits, 6 store and marketplace adapters and the ERP integration in production.',
        tech: ['Node.js', 'TypeScript', 'Fastify', 'BullMQ', 'Redis', 'PostgreSQL', 'MongoDB', 'Next.js'],
      },
      {
        title: 'Third-party APIs you do not control',
        problem: 'Every platform has its own auth, payload, limits and failures.',
        part: 'Connectors for Tray, Mercado Livre, TikTok Shop, Shopee, Shopify, VTEX and TOTVS Moda, with OAuth refresh and retries tuned per partner.',
        result: 'Two-layer idempotency and no lost events: a webhook inbox with automatic replay and a DLQ for reprocessing.',
        tech: ['Node.js', 'TypeScript', 'BullMQ'],
      },
      {
        title: 'Business rules in production',
        problem: 'Mercado Livre fulfillment orders are invoiced by Mercado Livre itself, so sending them to the ERP broke billing.',
        part: 'Held those orders with the client, kept carrier orders flowing and added a listen-only mode and test-order guards.',
        tech: ['Node.js', 'TypeScript'],
      },
      {
        title: 'Shipping without fear',
        problem: 'Many clients depended on the order flow, and one bad deploy would stop all of them.',
        part: 'End-to-end correlation id, per-tenant logs, Sentry, integration tests against real databases, Playwright E2E and deploys with health checks and rollback.',
        result: 'Every pull request tested on GitHub Actions before reaching production.',
        tech: ['Sentry', 'Vitest', 'Playwright', 'Docker', 'AWS'],
      },
    ],
  },
  {
    id: 'survey-saas',
    name: 'Survey and data collection SaaS',
    role: 'FullStack Developer',
    period: 'Nov 2025 – Mar 2026',
    from: 2025.83,
    color: '#a99cf0',
    summary: 'Collaborative survey platform with AI features.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'AWS', 'Vitest', 'Playwright'],
    missions: [
      {
        title: 'Real-time collaboration',
        part: 'Next.js and React front end with Tailwind and Storybook, and collaborative editing with Liveblocks and WebSockets.',
        tech: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
      },
      {
        title: 'Serverless back end and AI',
        part: 'REST APIs in Bun on serverless AWS defined with SST, async work on SQS, and OpenAI and Bedrock models in the product.',
        result: 'AI features running in production, covered by Vitest and Playwright.',
        tech: ['TypeScript', 'AWS', 'Vitest', 'Playwright'],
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
    summary: 'Communication and automation over WhatsApp, on microservices.',
    tech: ['NestJS', 'TypeScript', 'RabbitMQ', 'Auth0', 'React', 'AWS'],
    missions: [
      {
        title: 'Automated conversations',
        problem: 'The product had to validate automated customer communication fast, with requirements changing every week.',
        part: 'WhatsApp messages, notifications and conversation flows processed asynchronously on RabbitMQ.',
        tech: ['NestJS', 'TypeScript'],
      },
      {
        title: 'Microservice APIs and integrations',
        part: 'REST APIs in NestJS with Auth0 SSO, React admin panels built with Refine, and AI, storage and payment integrations.',
        tech: ['NestJS', 'TypeScript', 'React', 'AWS'],
      },
    ],
  },
  {
    id: 'sales-dashboards',
    name: 'Sales dashboards for a global beverage company',
    role: 'Full Stack Developer',
    period: 'Jul 2024 – Jun 2025',
    from: 2024.5,
    color: '#ffd36b',
    summary: 'Sales and financial KPIs for business teams.',
    tech: ['Angular', 'Vue', 'SQL'],
    missions: [
      {
        title: 'Sales and financial dashboards',
        part: 'Angular and Vue microfrontends backed by fast SQL queries, plus bug fixing, performance work and code standards with the team.',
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
    summary: 'Python back ends and AI automations for online stores.',
    tech: ['Python', 'Flask', 'FastAPI', 'Django', 'LangChain'],
    missions: [
      {
        title: 'Python back ends with AI',
        part: 'Back ends in Flask, FastAPI and Django, exposed through REST and WebSockets.',
        tech: ['Python'],
      },
      {
        title: 'Email marketing automation',
        part: 'Email campaigns automated with LangChain.',
        tech: ['Python'],
      },
    ],
  },
]

export default experience
