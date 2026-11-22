import { COMPANY_INFO } from './siteData';

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  category: 'AI & Automation' | 'Web & Mobile Engineering' | 'Search & Growth';
  categoryLabel: string;
  shortDescription: string;
  headline: string;
  subheadline: string;
  directAnswer: {
    question: string;
    answer: string;
    takeaways: string[];
  };
  metrics: {
    value: string;
    label: string;
  }[];
  challenges: {
    problem: string;
    solution: string;
  }[];
  capabilities: {
    title: string;
    badge: string;
    description: string;
    deliverables: string[];
  }[];
  workflows: {
    step: string;
    title: string;
    detail: string;
  }[];
  techStack: {
    category: string;
    items: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  keywords: string[];
}

export const DETAILED_SERVICES: Record<string, ServiceDetail> = {
  'ai-agents': {
    id: 'ai-agents',
    slug: 'ai-agents',
    title: 'AI Agent Development & Autonomous Systems',
    category: 'AI & Automation',
    categoryLabel: 'AI & AUTONOMOUS SYSTEMS',
    shortDescription:
      'Goal-driven autonomous AI agents that analyze documents, make decisions, call APIs, and execute complex business workflows 24/7 with zero human intervention.',
    headline: 'Autonomous AI Agents Built for Real Enterprise Work.',
    subheadline:
      'We engineer deterministic, hallucination-resistant AI agents using LangGraph, multi-agent swarms, and pgvector RAG that handle customer operations, lead qualification, and software execution.',
    directAnswer: {
      question: 'Why build custom autonomous AI agents with Motive Technologies?',
      answer:
        'Motive Technologies builds autonomous, production-ready AI agents that combine reasoning LLMs with deterministic API tool calling, long-term memory, and human-in-the-loop escalation. Unlike fragile chatbot wrappers, our agents execute multi-step workflows across your CRM, ERP, WhatsApp, and databases with verified guardrails and 100% client code ownership.',
      takeaways: [
        'Multi-agent supervisor-worker swarms orchestrated via LangGraph',
        'Deterministic tool execution with schema validation and retry loops',
        'Enterprise pgvector RAG memory grounded strictly in company documentation',
        'Human-in-the-loop escalation triggers for sensitive business decisions',
      ],
    },
    metrics: [
      { value: '< 8s', label: 'Average Execution Time' },
      { value: 'Zero', label: 'Hallucination Guardrails' },
      { value: '100%', label: 'Source Code & IP Ownership' },
      { value: '24/7', label: 'Autonomous Uptime' },
    ],
    challenges: [
      {
        problem: 'Fragile Chatbots That Make Mistakes',
        solution: 'We enforce Pydantic schema validation, confidence thresholds, and strict deterministic bounds so agents never hallucinate or take unauthorized actions.',
      },
      {
        problem: 'Manual Repetitive Multi-App Tasks',
        solution: 'Our agents autonomously plan multi-step tasks, navigate software APIs, extract data from documents, and update your internal databases without human delays.',
      },
      {
        problem: 'Slow Lead Engagement Across Channels',
        solution: 'Autonomous agents engage inbound prospects on WhatsApp, web chat, and email within seconds, qualifying intent and booking calendar appointments directly.',
      },
      {
        problem: 'Lack of Auditability in AI Decisions',
        solution: 'Every agent thought, tool call, and state transition is comprehensively logged in an audit trace with human-in-the-loop approvals for sensitive operations.',
      },
    ],
    capabilities: [
      {
        title: 'Multi-Agent Swarm Orchestration',
        badge: 'Swarm Intelligence',
        description:
          'Hierarchical networks of specialized agents (planner, researcher, executor, validator) collaborating asynchronously to solve multi-step operational tasks.',
        deliverables: ['LangGraph state machines', 'Role-specific agent prompts', 'Supervisor consensus logic', 'Deadlock & timeout handlers'],
      },
      {
        title: 'Tool-Calling & API Execution Engines',
        badge: 'Action Execution',
        description:
          'Connect agents directly to your software ecosystem—allowing them to query PostgreSQL databases, generate Stripe invoices, and trigger ERP workflows securely.',
        deliverables: ['Function calling interfaces', 'OAuth & API token isolation', 'Rollback mechanisms', 'Rate-limiting & queue management'],
      },
      {
        title: 'Enterprise RAG & Vector Memory',
        badge: 'Grounded Knowledge',
        description:
          'Ground AI agent responses in your proprietary company manuals, pricing sheets, and policies using high-speed vector embeddings and semantic search.',
        deliverables: ['PostgreSQL pgvector storage', 'Chunking & metadata tagging', 'Hybrid dense/sparse search', 'Automated source citation'],
      },
      {
        title: 'WhatsApp & Omnichannel Agent Bots',
        badge: 'Conversational Channels',
        description:
          'Official Meta WhatsApp Business Cloud API integration enabling autonomous 24/7 client conversations, product catalog sharing, and appointment booking.',
        deliverables: ['Official Meta webhook handlers', 'Rich media & interactive buttons', 'Session state persistence', 'Instant agent-to-human handover'],
      },
      {
        title: 'Hallucination Guardrails & Verification',
        badge: 'Deterministic Safety',
        description:
          'Multi-layered verification filters that validate agent responses against corporate compliance rules before any external message or action is released.',
        deliverables: ['Pydantic schema enforcement', 'Fact-checking verification passes', 'PII & sensitive data redaction', 'Emergency circuit breakers'],
      },
      {
        title: 'Long-Term Memory & State Management',
        badge: 'Context Retention',
        description:
          'Persistent conversation context and episodic memory enabling agents to remember user preferences, past transactions, and ongoing operational states.',
        deliverables: ['Redis conversation cache', 'Postgres episodic memory store', 'User preference profiling', 'Context compression pipelines'],
      },
    ],
    workflows: [
      { step: '01', title: 'Agent Scope & Objective Definition', detail: 'We map your target workflow, define tool permissions, and specify deterministic success criteria.' },
      { step: '02', title: 'Knowledge Base & Tool Engineering', detail: 'We build vector document indexes, configure secure API connectors, and set up state schemas.' },
      { step: '03', title: 'Guardrail Simulation & Red-Teaming', detail: 'We test agents with adversarial prompts, edge cases, and unexpected inputs to ensure rock-solid stability.' },
      { step: '04', title: 'Production Deployment & SLA Monitoring', detail: 'We launch the agent swarm on private cloud infrastructure with real-time telemetry and error alerts.' },
    ],
    techStack: [
      { category: 'Agent Frameworks', items: ['LangGraph', 'LangChain', 'LlamaIndex', 'Custom Python Orchestrators'] },
      { category: 'Foundation Models', items: ['OpenAI GPT-4o', 'Anthropic Claude 3.5 Sonnet', 'Google Gemini 1.5 Pro', 'DeepSeek-V3'] },
      { category: 'Vector & Storage', items: ['PostgreSQL (pgvector)', 'Redis', 'Pinecone', 'Supabase'] },
      { category: 'Infrastructure & APIs', items: ['Python FastAPI', 'Docker', 'Meta WhatsApp Cloud API', 'AWS ECS'] },
    ],
    faqs: [
      {
        question: 'How do your AI agents differ from standard ChatGPT wrappers?',
        answer:
          'Standard chatbots merely predict text. Our autonomous AI agents are state machines equipped with deterministic tool execution, persistent memory, and strict guardrails. They take real actions in your software—querying databases, updating CRMs, scheduling meetings, and issuing invoices—with verification passes that prevent hallucinations.',
      },
      {
        question: 'How do you guarantee the AI agent will not make costly mistakes?',
        answer:
          'We implement strict schema validation (Pydantic), deterministic rule verification, and confidence threshold checks. High-stakes actions (such as large financial transactions or sensitive data modifications) trigger an automated human-in-the-loop review queue where an authorized human must click approve before execution.',
      },
      {
        question: 'Can your AI agents connect to our existing internal database or custom ERP?',
        answer:
          'Yes. We build custom API connectors, database queries with read-only replicas, and secure webhook adapters that allow agents to interface seamlessly with SAP, Salesforce, HubSpot, Zoho, PostgreSQL, and custom legacy backends.',
      },
      {
        question: 'Who owns the intellectual property and code of the AI agents?',
        answer:
          'Your organization owns 100% of the agent source code, prompts, vector embeddings, architecture diagrams, and custom tools. We deliver full repository access upon deployment with zero recurring license fees.',
      },
    ],
    keywords: [
      'best ai agents development',
      'autonomous ai agents company',
      'custom ai agent development',
      'enterprise ai agents',
      'multi-agent systems langgraph',
      'whatsapp ai agent automation',
      'rag vector search ai agents',
    ],
  },

  'data-analytics': {
    id: 'data-analytics',
    slug: 'data-analytics',
    title: 'Data & Analytics Engineering Solutions',
    category: 'AI & Automation',
    categoryLabel: 'DATA & REVENUE INTELLIGENCE',
    shortDescription:
      'End-to-end data pipelines, real-time business intelligence dashboards, and customer behavioral telemetry that turn raw numbers into clear revenue decisions.',
    headline: 'Turn Raw Business Telemetry into Actionable Revenue Intelligence.',
    subheadline:
      'We build modern data warehouses, automated ETL pipelines, and interactive executive dashboards that eliminate spreadsheet chaos and give your team real-time operational visibility.',
    directAnswer: {
      question: 'Why choose Motive Technologies for Data & Analytics engineering?',
      answer:
        'Motive Technologies designs and implements enterprise data architectures that centralize disparate business sources into unified, real-time dashboards. We build automated ETL pipelines with dbt, Airflow, and PostgreSQL/Snowflake, delivering sub-second query speeds, cohort retention telemetry, and automated executive alerts without manual data entry.',
      takeaways: [
        'Centralized cloud data warehouse unifying sales, ads, and ERP data',
        'Automated dbt transformation pipelines with automated schema quality checks',
        'Custom interactive dashboards with sub-second query performance',
        'Proactive WhatsApp and Slack threshold alerts for critical business metrics',
      ],
    },
    metrics: [
      { value: '< 1s', label: 'Dashboard Query Latency' },
      { value: '100%', label: 'Automated Pipeline Sync' },
      { value: 'Zero', label: 'Manual Spreadsheet Copying' },
      { value: '360°', label: 'Operational Visibility' },
    ],
    challenges: [
      {
        problem: 'Data Trapped in Siloed Spreadsheets',
        solution: 'We centralize data from Stripe, Shopify, HubSpot, Google Ads, and internal databases into a single governed cloud data warehouse.',
      },
      {
        problem: 'Outdated Weekly or Monthly Reporting',
        solution: 'We build automated streaming pipelines that update executive dashboards every few minutes, giving you live metrics on revenue and operations.',
      },
      {
        problem: 'Inaccurate Numbers Due to Manual Prep',
        solution: 'Our automated dbt and Airflow pipelines perform automatic data cleaning, deduplication, and anomaly checks with zero manual intervention.',
      },
      {
        problem: 'Blindness to Customer Churn & Lifetime Value',
        solution: 'We compute granular customer cohort retention, churn velocity, and CAC-to-LTV ratios so you know exactly which segments drive profit.',
      },
    ],
    capabilities: [
      {
        title: 'Real-Time Executive Dashboards',
        badge: 'Executive BI',
        description:
          'High-speed, beautifully designed interactive dashboards delivering live revenue pacing, operational throughput, and team KPIs at a glance.',
        deliverables: ['Custom Next.js & Superset portals', 'Role-based dashboard permissions', 'Mobile-optimized views', 'One-click PDF reporting'],
      },
      {
        title: 'Automated ETL / ELT Data Pipelines',
        badge: 'Data Pipelines',
        description:
          'Reliable data ingestion pipelines extracting records from multiple third-party APIs, transforming them cleanly, and loading them into your data warehouse.',
        deliverables: ['Airflow DAG orchestration', 'dbt transformation models', 'Schema evolution handlers', 'Automated data freshness alerts'],
      },
      {
        title: 'Customer Cohort & Retention Telemetry',
        badge: 'Customer Analytics',
        description:
          'Granular customer behavioral analytics identifying repeat purchase trends, churn inflection points, and high-value customer acquisition channels.',
        deliverables: ['Cohort retention heatmaps', 'RFM (Recency, Frequency, Monetary) segmentation', 'LTV forecasting', 'Attribution models'],
      },
      {
        title: 'Operational Anomaly Alerts',
        badge: 'Proactive Alerting',
        description:
          'Automated threshold monitors that send immediate WhatsApp, SMS, or Slack notifications whenever key metrics spike or drop unexpectedly.',
        deliverables: ['Webhook alert integrations', 'Statistical outlier detection', 'Daily morning KPI digests', 'Configurable notification thresholds'],
      },
      {
        title: 'Data Warehousing & Star Schema Modeling',
        badge: 'Data Architecture',
        description:
          'Architecting normalized star schemas and dimensional data marts optimized for ultra-fast aggregations and multi-dimensional queries.',
        deliverables: ['PostgreSQL & Snowflake models', 'Materialized views & indexing', 'Partitioning strategies', 'Automated nightly backups'],
      },
      {
        title: 'Self-Serve Business Intelligence',
        badge: 'Team Enablement',
        description:
          'Empower non-technical department managers to filter, slice, and export data without having to write SQL queries or wait for developer assistance.',
        deliverables: ['Intuitive visual query builders', 'CSV & Excel export controls', 'Pre-built metric templates', 'Staff video walkthroughs'],
      },
    ],
    workflows: [
      { step: '01', title: 'Data Audit & Source Mapping', detail: 'We catalog all your existing databases, third-party APIs, and spreadsheets to define the data dictionary.' },
      { step: '02', title: 'Warehouse Schema & Pipeline Engineering', detail: 'We design the unified schema, configure automated ETL extraction jobs, and establish data tests.' },
      { step: '03', title: 'Dashboard & Telemetry Build', detail: 'We build responsive, sub-second dashboards with role-based access and custom metric formulas.' },
      { step: '04', title: 'Verification & Automated Alert Rollout', detail: 'We reconcile calculations against financial records, configure automated Slack/WhatsApp alerts, and train your staff.' },
    ],
    techStack: [
      { category: 'Data Warehousing', items: ['PostgreSQL', 'Snowflake', 'ClickHouse', 'BigQuery'] },
      { category: 'Pipeline & ETL', items: ['dbt Core', 'Apache Airflow', 'Python', 'Dagster'] },
      { category: 'Visualization & BI', items: ['Next.js 15 Custom Portals', 'Apache Superset', 'Metabase', 'Tailwind CSS'] },
      { category: 'Alerting & Delivery', items: ['WhatsApp Cloud API', 'Slack Webhooks', 'SendGrid', 'Twilio SMS'] },
    ],
    faqs: [
      {
        question: 'What data sources can you connect to our central dashboard?',
        answer:
          'We can connect virtually any digital source: payment processors (Stripe, Razorpay), e-commerce platforms (Shopify, WooCommerce), CRM tools (HubSpot, Salesforce, Zoho), ad networks (Google Ads, Meta Ads), internal SQL databases, and custom REST APIs.',
      },
      {
        question: 'Will our proprietary business data stay secure and private?',
        answer:
          'Absolutely. We deploy data pipelines and warehouses inside your own private cloud VPC (AWS, GCP, or private server) with end-to-end TLS encryption, row-level access control, and zero data leakage to third-party public AI models.',
      },
      {
        question: 'Can our non-technical managers use the dashboards easily?',
        answer:
          'Yes. We design clean, human-friendly dashboards with intuitive date filters, search boxes, and one-click report exports so anyone can find the exact numbers they need in seconds without writing code.',
      },
      {
        question: 'How fast do the dashboards update with fresh data?',
        answer:
          'Depending on your business requirements, pipelines can be configured for real-time streaming updates (sub-minute latency) or hourly/nightly batch synchronizations with sub-second query rendering speeds.',
      },
    ],
    keywords: [
      'data analytics engineering services',
      'real time business intelligence dashboards',
      'automated etl data pipelines',
      'customer cohort retention analytics',
      'dbt airflow postgresql data engineering',
      'executive kpi dashboard agency',
    ],
  },

  'data-science': {
    id: 'data-science',
    slug: 'data-science',
    title: 'Data Science & Custom Machine Learning Engineering',
    category: 'AI & Automation',
    categoryLabel: 'DATA SCIENCE & PREDICTIVE ML',
    shortDescription:
      'Custom statistical models, predictive forecasting, and machine learning pipelines tailored to your proprietary data to automate complex decisions.',
    headline: 'Predict Demand, Prevent Churn, and Automate Complex Decisions with Custom ML.',
    subheadline:
      'We engineer custom machine learning models, statistical pattern recognition pipelines, and predictive algorithms that give your enterprise an enduring competitive advantage.',
    directAnswer: {
      question: 'What makes Motive Technologies different in Data Science and Machine Learning?',
      answer:
        'Motive Technologies focuses on applied, production-grade machine learning with verifiable commercial ROI. Rather than building theoretical academic models, we train, validate, and deploy low-latency predictive pipelines (demand forecasting, churn prediction, recommendation systems, and OCR) directly into your software applications via containerized REST APIs.',
      takeaways: [
        'Proprietary machine learning models trained strictly on your business data',
        'High-throughput, sub-100ms inference APIs built with FastAPI and Docker',
        'Continuous model drift monitoring and automated retraining pipelines',
        '100% intellectual property ownership with complete source code delivery',
      ],
    },
    metrics: [
      { value: '94%+', label: 'Model Prediction Precision' },
      { value: '< 100ms', label: 'Production Inference Latency' },
      { value: '100%', label: 'Proprietary IP Ownership' },
      { value: 'Zero', label: 'Third-Party Vendor Lock-in' },
    ],
    challenges: [
      {
        problem: 'Stockouts & Inventory Waste',
        solution: 'We train time-series forecasting models (XGBoost, Prophet) that anticipate customer demand spikes weeks ahead, minimizing working capital tie-up.',
      },
      {
        problem: 'Losing High-Value Clients Unannounced',
        solution: 'Our churn propensity models evaluate behavioral patterns to identify at-risk customers 30 days before cancellation so your team can intervene.',
      },
      {
        problem: 'Generic Off-the-Shelf AI Limitations',
        solution: 'We train custom algorithms specifically on your company records, jargon, and customer interactions to deliver superior precision.',
      },
      {
        problem: 'Models Stuck in Notebooks That Never Deploy',
        solution: 'We package every model into production Docker containers with FastAPI endpoints, automated testing, and sub-100ms latency SLAs.',
      },
    ],
    capabilities: [
      {
        title: 'Predictive Demand & Revenue Forecasting',
        badge: 'Time-Series ML',
        description:
          'Advanced time-series algorithms that model seasonality, promotional spikes, and macroeconomic factors to forecast sales and inventory needs.',
        deliverables: ['Prophet & ARIMA models', 'XGBoost gradient boosting', 'Confidence interval bands', 'Automated forecast exports'],
      },
      {
        title: 'Customer Churn & Propensity Modeling',
        badge: 'Predictive Modeling',
        description:
          'Classification pipelines analyzing customer touchpoints, usage frequency, and support tickets to calculate an exact churn probability score.',
        deliverables: ['Random forest & logistic models', 'Feature importance rankings', 'CRM risk score tagging', 'Automated retention triggers'],
      },
      {
        title: 'Domain-Specific NLP & Text Mining',
        badge: 'Natural Language ML',
        description:
          'Custom natural language processing models for sentiment analysis, customer ticket classification, and automated contract entity extraction.',
        deliverables: ['Fine-tuned transformer models', 'Intent classification pipelines', 'Entity extraction (NER)', 'Semantic clustering'],
      },
      {
        title: 'Recommendation & Personalization Engines',
        badge: 'Algorithmic Personalization',
        description:
          'Collaborative filtering and content-based recommendation algorithms that suggest relevant products, services, or content to individual users.',
        deliverables: ['Matrix factorization engines', 'Vector similarity matching', 'Real-time personalization APIs', 'A/B testing tracking'],
      },
      {
        title: 'Computer Vision & Intelligent OCR',
        badge: 'Visual AI',
        description:
          'Automated image classification, defect detection, and document OCR systems extracting structured information from receipts, IDs, and forms.',
        deliverables: ['YOLO & OpenCV pipelines', 'Tesseract & PaddleOCR integration', 'Bounding box validation', 'Structured JSON outputs'],
      },
      {
        title: 'Production MLOps & Model Serving',
        badge: 'MLOps Engineering',
        description:
          'Hardened, containerized model endpoints with automated retraining pipelines, data drift detection, and sub-100ms latency benchmarks.',
        deliverables: ['Docker container builds', 'FastAPI microservices', 'Model performance dashboards', 'Continuous training pipelines'],
      },
    ],
    workflows: [
      { step: '01', title: 'Problem Framing & Data Discovery', detail: 'We audit your historical data, assess data hygiene, and define clear business performance metrics.' },
      { step: '02', title: 'Feature Engineering & Model Training', detail: 'We engineer predictive features, train baseline models, and perform cross-validation benchmarks.' },
      { step: '03', title: 'Hyperparameter Tuning & Backtesting', detail: 'We backtest algorithms against out-of-sample data to ensure robustness and high generalization accuracy.' },
      { step: '04', title: 'MLOps Deployment & Drift Telemetry', detail: 'We deploy the model as a scalable API microservice with real-time latency and drift monitoring.' },
    ],
    techStack: [
      { category: 'Machine Learning', items: ['PyTorch', 'Scikit-learn', 'XGBoost', 'LightGBM'] },
      { category: 'Data & Feature Engineering', items: ['Pandas', 'NumPy', 'SciPy', 'Polars'] },
      { category: 'Deployment & MLOps', items: ['FastAPI', 'Docker', 'MLflow', 'ONNX Runtime'] },
      { category: 'Cloud Infrastructure', items: ['AWS EC2 / ECS', 'Google Cloud Run', 'PostgreSQL', 'Redis'] },
    ],
    faqs: [
      {
        question: 'How much historical data do we need to build a custom machine learning model?',
        answer:
          'While more data generally yields higher accuracy, meaningful predictive models (such as churn or demand forecasting) can often be trained with 6 to 12 months of structured customer or transactional records. We assess your data during the initial discovery audit.',
      },
      {
        question: 'How do you prevent machine learning models from becoming outdated over time?',
        answer:
          'We implement MLOps monitoring that tracks input data drift and accuracy degradation. When fresh operational data accumulates, automated retraining pipelines update the model weights safely with zero system downtime.',
      },
      {
        question: 'Can the machine learning models be deployed on our own cloud infrastructure?',
        answer:
          'Yes. We containerize all models using Docker and deploy them directly onto your AWS, GCP, or private servers. Your proprietary training datasets and model weights remain 100% under your organization’s control.',
      },
      {
        question: 'How do our existing web and mobile apps communicate with the ML model?',
        answer:
          'We wrap the model in a high-speed Python FastAPI microservice that responds to standard JSON REST requests in under 100 milliseconds, making it effortless to integrate into any web app, mobile app, or CRM.',
      },
    ],
    keywords: [
      'data science machine learning services',
      'custom predictive ml models',
      'demand forecasting machine learning',
      'customer churn prediction algorithms',
      'mlops fastapi production deployment',
      'enterprise applied machine learning agency',
    ],
  },

  'saas-development': {
    id: 'saas-development',
    slug: 'saas-development',
    title: 'SaaS Product Development & Cloud Engineering',
    category: 'Web & Mobile Engineering',
    categoryLabel: 'SAAS PRODUCT ENGINEERING',
    shortDescription:
      'Complete multi-tenant cloud software platforms engineered with Next.js 15, role-based access, stripe subscription billing, and sub-second load times.',
    headline: 'Turn Your Product Vision into a Scalable, Multi-Tenant SaaS Platform.',
    subheadline:
      'From architectural blueprint to market launch, we engineer high-performance SaaS applications with multi-tenant data isolation, Stripe subscription billing, role-based access control, and sub-second page loads.',
    directAnswer: {
      question: 'Why partner with Motive Technologies to build your SaaS product?',
      answer:
        'Motive Technologies engineers production-grade, multi-tenant SaaS products designed for rapid market launch and enterprise scale. Using Next.js 15 Server Components, PostgreSQL with row-level security (RLS), and Stripe Billing, we deliver sub-second application performance, seamless subscription management, and complete client code ownership with zero technical debt.',
      takeaways: [
        'Multi-tenant architecture with bulletproof PostgreSQL row-level security (RLS)',
        'Full Stripe Billing integration: recurring subscriptions, tiered pricing, and invoices',
        'Sub-second page speeds using Next.js 15 React Server Components',
        'Comprehensive superadmin analytics, tenant metrics, and user management',
      ],
    },
    metrics: [
      { value: '< 600ms', label: 'Average Page Load Time' },
      { value: '100%', label: 'Tenant Data Isolation' },
      { value: 'PCI-DSS', label: 'Compliant Stripe Billing' },
      { value: '99.99%', label: 'Infrastructure Uptime' },
    ],
    challenges: [
      {
        problem: 'Prototypes That Break Under Real Traffic',
        solution: 'We architect modular, database-indexed backends with edge caching and connection pooling capable of handling thousands of concurrent users smoothly.',
      },
      {
        problem: 'Complex Multi-Tier Billing & Invoicing',
        solution: 'We implement turnkey Stripe Billing with webhooks, proration, per-seat tiers, usage metering, and automated customer self-service portals.',
      },
      {
        problem: 'Risk of Data Leaks Between Tenants',
        solution: 'We enforce strict PostgreSQL Row-Level Security (RLS) policies at the database layer, ensuring no tenant can ever query another tenant’s records.',
      },
      {
        problem: 'Bloated Slow User Interfaces',
        solution: 'We build with Next.js 15 React Server Components and Tailwind CSS, eliminating heavy JavaScript bundles to deliver instant sub-second page transitions.',
      },
    ],
    capabilities: [
      {
        title: 'Multi-Tenant Cloud Architecture',
        badge: 'Tenant Isolation',
        description:
          'Secure tenant partitioning with row-level security (RLS) policies, isolated file storage, and tenant-specific configuration settings.',
        deliverables: ['Postgres RLS schemas', 'Tenant onboarding wizards', 'Subdomain routing (tenant.app.com)', 'Audit trail logging'],
      },
      {
        title: 'Stripe & LemonSqueezy Billing Systems',
        badge: 'Subscription Engine',
        description:
          'Production-grade billing integration supporting monthly/annual recurring tiers, usage-based metering, free trials, and self-serve invoice downloads.',
        deliverables: ['Stripe Customer Portal sync', 'Webhook event listeners', 'Dunning & failed payment recovery', 'Proration & seat adjustment'],
      },
      {
        title: 'Granular Role-Based Access (RBAC)',
        badge: 'Authentication & Security',
        description:
          'Secure authentication with multi-factor auth (MFA), social logins, and custom role permissions (Owner, Admin, Manager, Member, Viewer).',
        deliverables: ['NextAuth / Supabase Auth setup', 'Session token rotation', 'Permission middleware', 'Team invitation workflows'],
      },
      {
        title: 'Superadmin Management Console',
        badge: 'Operations Command',
        description:
          'A centralized command center for your internal team to monitor MRR, active subscriber counts, churn rates, tenant health, and feature flags.',
        deliverables: ['Global tenant overview', 'User impersonation for support', 'Subscription status toggles', 'Platform telemetry charts'],
      },
      {
        title: 'Sub-Second Performance & Edge Caching',
        badge: 'Speed Architecture',
        description:
          'Lightning-fast web experiences engineered with Next.js 15 App Router, streaming SSR, and edge CDN asset distribution.',
        deliverables: ['Sub-600ms Time-to-First-Byte', 'Zero cumulative layout shift', 'Optimized database queries', 'Automatic image optimization'],
      },
      {
        title: 'Public Developer APIs & Webhooks',
        badge: 'Ecosystem Extensibility',
        description:
          'Empower your SaaS customers to connect their own internal tools via secure API keys, rate-limited REST endpoints, and outbound event webhooks.',
        deliverables: ['API key generation & revocation', 'Rate-limiting with Redis', 'Outbound webhook dispatcher', 'Interactive Swagger/OpenAPI docs'],
      },
    ],
    workflows: [
      { step: '01', title: 'Product Architecture & Wireframes', detail: 'We define the database schema, multi-tenant isolation strategy, and complete user onboarding flows.' },
      { step: '02', title: 'Full-Stack Engine & Billing Build', detail: 'We engineer the Next.js frontend, secure PostgreSQL backend, and complete Stripe subscription integration.' },
      { step: '03', title: 'Security Audits & Load Testing', detail: 'We simulate heavy concurrent traffic, audit authentication boundaries, and verify billing webhooks.' },
      { step: '04', title: 'Production Launch & CI/CD Setup', detail: 'We launch on AWS/Vercel with automated GitHub Actions deployment pipelines and 24/7 uptime monitoring.' },
    ],
    techStack: [
      { category: 'Frontend & UI', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS'] },
      { category: 'Backend & Database', items: ['Node.js', 'PostgreSQL', 'Prisma ORM', 'Redis'] },
      { category: 'Billing & Auth', items: ['Stripe API', 'LemonSqueezy', 'NextAuth / Supabase Auth', 'OAuth 2.0'] },
      { category: 'Cloud Infrastructure', items: ['Vercel Edge Network', 'AWS RDS', 'Docker', 'GitHub Actions CI/CD'] },
    ],
    faqs: [
      {
        question: 'How long does it take to develop and launch an MVP SaaS product?',
        answer:
          'A production-ready SaaS MVP with core feature workflows, authentication, multi-tenant database isolation, and Stripe billing typically takes 6 to 10 weeks to engineer and deploy live.',
      },
      {
        question: 'Can you handle complex pricing models like usage-based or per-seat billing?',
        answer:
          'Yes. We have extensive experience implementing per-seat tiers, usage-based metered billing (e.g. charging per API call or storage gigabyte), hybrid plans, discount coupons, and custom enterprise invoicing.',
      },
      {
        question: 'How do you guarantee that one subscriber cannot view another subscriber’s data?',
        answer:
          'We implement database-level PostgreSQL Row-Level Security (RLS) policies. Every query automatically verifies the authenticated user’s tenant ID at the database layer, making cross-tenant data leakage mathematically impossible.',
      },
      {
        question: 'Do we own the full source code and intellectual property upon delivery?',
        answer:
          'Yes. You own 100% of the repository, source code, Figma design files, database schemas, and infrastructure scripts with zero vendor lock-in or ongoing royalty fees.',
      },
    ],
    keywords: [
      'saas product development company',
      'multi-tenant cloud saas engineering',
      'next.js 15 saas agency',
      'stripe subscription billing integration',
      'custom saas mvp development',
      'scalable cloud software engineering',
    ],
  },

  'custom-software': {
    id: 'custom-software',
    slug: 'custom-software',
    title: 'Custom Software & Enterprise Web Applications',
    category: 'Web & Mobile Engineering',
    categoryLabel: 'CUSTOM ENTERPRISE SOFTWARE',
    shortDescription:
      'Bespoke web applications, workflow consoles, and operational platforms designed to solve unique business challenges without third-party limits.',
    headline: 'Bespoke Software Engineered Without the Limits of Off-the-Shelf Tools.',
    subheadline:
      'We engineer tailor-made enterprise web platforms and internal operating consoles that map 100% to your workflows, eliminating manual bottlenecks and recurring software license fees.',
    directAnswer: {
      question: 'Why choose Motive Technologies for Custom Software Development?',
      answer:
        'Motive Technologies engineers custom software applications specifically designed around your organization’s unique operational processes. By building proprietary platforms using Next.js 15, Node.js, and modern databases, we eliminate recurring per-seat SaaS license fees, connect disconnected systems, and deliver 100% intellectual property ownership to your business.',
      takeaways: [
        'Proprietary software tailored 100% to your specific operational workflows',
        'Zero recurring per-user licensing fees or third-party platform constraints',
        'Secure client, vendor, and employee portals with granular permissions',
        'High-performance Next.js and PostgreSQL architecture with full IP transfer',
      ],
    },
    metrics: [
      { value: 'Zero', label: 'Recurring Per-Seat License Fees' },
      { value: '100%', label: 'Workflow Customization' },
      { value: '100%', label: 'Client IP & Code Ownership' },
      { value: 'Bank-Grade', label: 'Security & Encryption' },
    ],
    challenges: [
      {
        problem: 'Forced into Rigid Off-the-Shelf Software',
        solution: 'We build custom applications that conform precisely to your business rules, terminology, and workflows rather than forcing you to change how you work.',
      },
      {
        problem: 'Escalating Monthly Per-User Software Fees',
        solution: 'Our custom software eliminates per-seat subscription bills—your company can add hundreds of internal users or external clients with zero added cost.',
      },
      {
        problem: 'Scattered Spreadsheets & Human Copy-Paste Errors',
        solution: 'We replace fragile Excel sheets with a centralized web portal featuring automated validation, status routing, and real-time audit trails.',
      },
      {
        problem: 'Outdated Clunky Legacy Software',
        solution: 'We modernize legacy desktop or PHP applications into responsive, ultra-fast web platforms that staff and clients love using on any device.',
      },
    ],
    capabilities: [
      {
        title: 'Internal Operations & Workflow Consoles',
        badge: 'Operations Platform',
        description:
          'Purpose-built platforms managing daily work orders, approvals, inventory tracking, and client communications in one centralized workspace.',
        deliverables: ['Custom dashboard views', 'Multi-step approval workflows', 'Real-time activity logs', 'Bulk data import/export tools'],
      },
      {
        title: 'Secure Client & Partner Portals',
        badge: 'External Portals',
        description:
          'Branded, secure self-service portals where clients can log in to view project milestones, download statements, submit requests, and share documents.',
        deliverables: ['Role-based portal access', 'Encrypted document vaults', 'Live ticket & order tracking', 'Automated email/SMS status alerts'],
      },
      {
        title: 'Legacy System Modernization & Migration',
        badge: 'System Modernization',
        description:
          'Re-architecting outdated on-premise, Microsoft Access, or legacy PHP software into high-speed, secure Next.js and cloud-hosted web applications.',
        deliverables: ['Zero-downtime data migration', 'Modern REST API layer', 'Responsive UI redesign', 'Legacy database cleanup'],
      },
      {
        title: 'Enterprise Integration & API Connectors',
        badge: 'System Integration',
        description:
          'Unifying disparate internal software tools, payment gateways, accounting systems, and shipping providers into a single automated pipeline.',
        deliverables: ['Custom webhook listeners', 'Bidirectional sync engines', 'Failure retry queues', 'Data transformation middleware'],
      },
      {
        title: 'Automated Document & Invoice Generation',
        badge: 'Document Automation',
        description:
          'Automated generation of dynamic PDF contracts, tax invoices, shipping labels, and reports populated instantly from your system data.',
        deliverables: ['High-speed PDF rendering engines', 'Digital signature capture', 'Automated email dispatch', 'Archival cloud storage'],
      },
      {
        title: 'Enterprise Security & Audit Compliance',
        badge: 'Security & Governance',
        description:
          'Hardened security architecture featuring granular permissions, multi-factor authentication, end-to-end data encryption, and tamper-proof logs.',
        deliverables: ['RBAC permission matrices', 'Immutable action audit trails', 'AES-256 data encryption', 'OWASP Top 10 compliance audits'],
      },
    ],
    workflows: [
      { step: '01', title: 'Operational Discovery & Workflow Mapping', detail: 'We analyze your team’s daily routines, map bottlenecks, and blueprint the optimal software architecture.' },
      { step: '02', title: 'Interactive Wireframing & Schema Design', detail: 'We create clickable Figma prototypes and design a high-performance relational database schema.' },
      { step: '03', title: 'Agile Full-Stack Engineering', detail: 'We build the application in two-week sprints, providing continuous staging preview links for your feedback.' },
      { step: '04', title: 'Deployment, Data Migration & Staff Training', detail: 'We migrate existing records safely, launch on your private cloud, and train your team thoroughly.' },
    ],
    techStack: [
      { category: 'Frontend Architecture', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS'] },
      { category: 'Backend & APIs', items: ['Node.js', 'Express', 'Python FastAPI', 'REST & GraphQL'] },
      { category: 'Databases & Caching', items: ['PostgreSQL', 'Redis', 'Prisma ORM', 'AWS S3'] },
      { category: 'Security & Hosting', items: ['Docker', 'AWS ECS', 'OAuth 2.0 / JWT', 'SSL/TLS Encryption'] },
    ],
    faqs: [
      {
        question: 'Why should we invest in custom software instead of buying an existing SaaS tool?',
        answer:
          'Generic SaaS tools charge steep recurring per-seat fees that grow every year while forcing your business to adapt to their rigid limitations. Custom software is an owned asset built around your exact competitive workflows with zero monthly per-user fees and 100% intellectual property ownership.',
      },
      {
        question: 'Can the custom application connect with our existing accounting or ERP software?',
        answer:
          'Yes. We build custom API connectors and webhook listeners that keep your new web platform synchronized in real time with accounting software (like Tally, QuickBooks, Zoho Books), payment processors, and existing ERP databases.',
      },
      {
        question: 'What happens after the software is launched? Do you provide maintenance?',
        answer:
          'Yes. We provide complete code handover, technical documentation, and ongoing maintenance SLAs covering security patches, feature enhancements, and cloud monitoring.',
      },
      {
        question: 'How do you ensure our sensitive customer and financial records remain safe?',
        answer:
          'We implement bank-grade security protocols: AES-256 encryption at rest, TLS 1.3 in transit, strict Role-Based Access Control (RBAC), multi-factor authentication, and immutable audit logs that record every sensitive system action.',
      },
    ],
    keywords: [
      'custom software development company',
      'enterprise web application engineering',
      'custom business management software',
      'legacy software modernization',
      'custom client portal development',
      'bespoke enterprise software kolkata',
    ],
  },

  'website-development': {
    id: 'website-development',
    slug: 'website-development',
    title: 'High-Performance Website Development (Next.js 15 & Tailwind)',
    category: 'Web & Mobile Engineering',
    categoryLabel: 'CORPORATE WEB ENGINEERING',
    shortDescription:
      'Clean, high-performance corporate websites built with Next.js and Tailwind CSS that load in under 1 second and convert visitors into paying clients.',
    headline: 'High-Converting, Sub-Second Corporate Websites That Build Immediate Authority.',
    subheadline:
      'We engineer blazing-fast corporate websites with Next.js 15, React Server Components, and Tailwind CSS. Perfect 100/100 Lighthouse scores, seamless mobile responsiveness, and high conversion rates.',
    directAnswer: {
      question: 'Why build your corporate website with Motive Technologies?',
      answer:
        'Motive Technologies designs and engineers high-performance websites using Next.js 15 Server Components and Tailwind CSS. Unlike slow, bloated WordPress templates, our websites achieve perfect 100/100 Google Lighthouse scores, load in under 500 milliseconds, feature semantic Schema.org structured data, and are engineered to convert visitors into qualified business inquiries.',
      takeaways: [
        'Perfect 100/100 Google Lighthouse performance on mobile and desktop',
        'Sub-second Time-to-First-Byte (TTFB) and zero Cumulative Layout Shift',
        'Optimized for Google, Bing, and modern AI search engines (AEO & GEO)',
        'Built-in WhatsApp lead capture, instant form notifications, and analytics',
      ],
    },
    metrics: [
      { value: '100/100', label: 'Google Lighthouse Score' },
      { value: '< 500ms', label: 'Time-to-First-Byte (TTFB)' },
      { value: '100%', label: 'Mobile Responsive' },
      { value: 'AEO & GEO', label: 'AI Search Ready' },
    ],
    challenges: [
      {
        problem: 'Slow WordPress Sites With Too Many Plugins',
        solution: 'We write clean, compiled Next.js code without bloated plugins, achieving instantaneous sub-500ms page loads that keep visitors engaged.',
      },
      {
        problem: 'High Bounce Rates on Mobile Phones',
        solution: 'Our layouts are engineered mobile-first with smooth touch interactions, optimized thumb navigation, and fluid responsive typography.',
      },
      {
        problem: 'Websites That Look Good But Never Generate Leads',
        solution: 'We integrate psychological conversion funnels, clear calls-to-action, instant WhatsApp chat links, and validated lead capture forms.',
      },
      {
        problem: 'Invisible on Google & Modern AI Search Engines',
        solution: 'Every page features semantic HTML5 structure, OpenGraph cards, and deep Schema.org JSON-LD graphs designed for Google and AI citations.',
      },
    ],
    capabilities: [
      {
        title: '100/100 Google Lighthouse Performance',
        badge: 'Core Web Vitals',
        description:
          'Engineered for sub-second page loads, zero visual shift (CLS), and lightning-fast responsiveness (INP) to maximize Google ranking potential.',
        deliverables: ['Sub-500ms TTFB benchmarks', 'Next.js Image automatic optimization', 'Critical CSS inlining', 'Zero unnecessary JavaScript'],
      },
      {
        title: 'Next.js 15 App Router & Server Components',
        badge: 'Modern Architecture',
        description:
          'Harnessing React Server Components (RSC) to render lightweight HTML on global edge networks, ensuring immediate delivery and top security.',
        deliverables: ['React Server Components', 'Dynamic SSR & static SSG', 'Edge caching headers', 'TypeScript type safety'],
      },
      {
        title: 'Conversion-Focused UI/UX Design',
        badge: 'Lead Generation',
        description:
          'Bespoke visual designs created from scratch in Figma with premium typography, high-contrast aesthetics, and clear user journeys that drive inquiries.',
        deliverables: ['Figma design prototypes', 'Strategic CTA placement', 'Trust metric badges', 'Interactive comparison sections'],
      },
      {
        title: 'Instant WhatsApp & CRM Lead Routing',
        badge: 'Lead Ingestion',
        description:
          'Custom contact forms that validate user input and instantly route new leads to your sales team’s WhatsApp, email, and CRM within seconds.',
        deliverables: ['WhatsApp direct click-to-chat', 'Spam-protected contact forms', 'Instant email notification hooks', 'CRM webhook integration'],
      },
      {
        title: 'Headless CMS for Effortless Content Updates',
        badge: 'Content Management',
        description:
          'Optional integration with modern headless CMS tools (Sanity, Strapi) allowing your marketing team to publish blog posts and case studies easily.',
        deliverables: ['Sanity / Strapi CMS setup', 'Visual content editing', 'Draft preview modes', 'Automated sitemap updates'],
      },
      {
        title: 'Comprehensive Schema & Technical SEO',
        badge: 'Search Engine Authority',
        description:
          'Full-scale technical SEO implementation including structured breadcrumbs, rich FAQ markup, Organization schemas, and XML sitemaps.',
        deliverables: ['JSON-LD structured data', 'Automated sitemap.xml & robots.txt', 'Canonical URL management', 'OpenGraph & Twitter cards'],
      },
    ],
    workflows: [
      { step: '01', title: 'Brand Alignment & Sitemap Strategy', detail: 'We review your value proposition, define target client personas, and structure a high-converting page hierarchy.' },
      { step: '02', title: 'Figma UI/UX Design & Prototyping', detail: 'We craft bespoke visual layouts showing exactly how the desktop and mobile experiences look and feel.' },
      { step: '03', title: 'Next.js 15 & Tailwind Engineering', detail: 'We build the website with clean, type-safe code, optimizing Core Web Vitals to achieve 100/100 scores.' },
      { step: '04', title: 'Domain Setup, Launch & Indexing', detail: 'We launch on the Vercel Edge Network, configure SSL certificates, and submit your sitemap to Google Search Console.' },
    ],
    techStack: [
      { category: 'Frontend Engine', items: ['Next.js 15 App Router', 'React 19', 'TypeScript', 'Tailwind CSS'] },
      { category: 'Icons & Media', items: ['Lucide React', 'Next/Image', 'SVG Vector Graphics', 'Figma'] },
      { category: 'CMS & Form Routing', items: ['Sanity.io', 'Node.js API Routes', 'SendGrid', 'WhatsApp Cloud API'] },
      { category: 'Deployment & Edge', items: ['Vercel Global Edge Network', 'Cloudflare DNS', 'SSL/TLS 1.3', 'GitHub'] },
    ],
    faqs: [
      {
        question: 'Why should we choose Next.js 15 instead of WordPress for our business website?',
        answer:
          'WordPress sites rely on dozens of third-party plugins that cause slow loading speeds, constant security vulnerabilities, and messy code. Next.js 15 produces clean, compiled code that loads in under 500ms, cannot be hacked through plugin exploits, and scores perfect 100/100 on Google Lighthouse.',
      },
      {
        question: 'Can our internal team easily edit text, add case studies, and post blogs?',
        answer:
          'Yes. We can integrate a user-friendly Headless CMS (such as Sanity or Strapi) where anyone on your team can edit page copy, upload project photos, and publish new technical articles without touching any code.',
      },
      {
        question: 'How do you guarantee the website will achieve a 100/100 Lighthouse score?',
        answer:
          'We engineer websites following strict web performance principles: server-rendered React Server Components, zero third-party bloated trackers, optimized WebP/AVIF images, inlined critical CSS, and sub-50ms Interaction to Next Paint (INP).',
      },
      {
        question: 'How long does it take to design and launch our corporate website?',
        answer:
          'A complete corporate website typically takes 2 to 4 weeks from initial wireframes to live production launch, including custom Figma designs, Next.js engineering, and technical SEO schema setup.',
      },
    ],
    keywords: [
      'high performance website development',
      'next.js 15 website design agency',
      '100 lighthouse website developers',
      'corporate website development kolkata',
      'tailwind css responsive web design',
      'fast business website engineering',
    ],
  },

  'mobile-app-development': {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    title: 'Cross-Platform Mobile App Development (Flutter & iOS/Android)',
    category: 'Web & Mobile Engineering',
    categoryLabel: 'CROSS-PLATFORM MOBILE APPS',
    shortDescription:
      'Fluid, cross-platform mobile apps for Android and iOS using Flutter and Dart with offline synchronization and instant push notifications.',
    headline: 'Native-Speed Mobile Apps Built with Flutter for iOS & Android.',
    subheadline:
      'We build fluid, beautiful, cross-platform mobile apps using Google Flutter and Dart. A single unified codebase that delivers 60fps native performance on both iPhones and Android devices with offline capabilities.',
    directAnswer: {
      question: 'Why choose Motive Technologies for mobile app development?',
      answer:
        'Motive Technologies engineers cross-platform mobile applications using Google Flutter and Dart. By compiling directly to native ARM machine code for iOS and Android from a single unified codebase, we cut development time and ongoing maintenance costs in half while delivering silky smooth 60fps animations, offline-first data caching, and native hardware integration.',
      takeaways: [
        'Single Flutter codebase running natively on both Apple iOS and Android',
        'Silky smooth 60fps / 120fps hardware-accelerated animations via Impeller',
        'Offline-first SQLite architecture with automatic cloud synchronization',
        'Complete App Store and Google Play Store submission and approval handling',
      ],
    },
    metrics: [
      { value: '60/120fps', label: 'Fluid Native Animation' },
      { value: '50%', label: 'Faster Time-to-Market' },
      { value: 'Offline', label: 'First Data Architecture' },
      { value: '1 Codebase', label: 'iOS & Android Unified' },
    ],
    challenges: [
      {
        problem: 'Expensive Dual Native Development Teams',
        solution: 'We build with Google Flutter, creating a single clean Dart codebase that delivers 100% native feel on both iPhones and Android phones at half the cost.',
      },
      {
        problem: 'Sluggish Hybrid / WebView Mobile Apps',
        solution: 'Flutter compiles directly to native ARM machine code and uses the high-performance Impeller engine, ensuring buttery 60fps to 120fps rendering.',
      },
      {
        problem: 'Apps Crashing When Users Lose Internet',
        solution: 'We implement offline-first architectures using local SQLite databases, letting users continue working offline with automatic cloud sync upon reconnection.',
      },
      {
        problem: 'Painful App Store Review Rejections',
        solution: 'We conduct rigorous pre-submission compliance checks for Apple App Store Guidelines and Google Play policies to guarantee prompt approval.',
      },
    ],
    capabilities: [
      {
        title: 'Single-Codebase iOS & Android Engineering',
        badge: 'Cross-Platform',
        description:
          'High-velocity development using Flutter and Dart, reducing development timelines and future feature maintenance costs by up to 50%.',
        deliverables: ['Unified Dart codebase', 'Native iOS .ipa builds', 'Android .aab bundles', 'Shared business logic layers'],
      },
      {
        title: 'Fluid 60fps / 120fps Native UI',
        badge: 'Native Rendering',
        description:
          'Pixel-perfect, hardware-accelerated interfaces utilizing Flutter’s Impeller engine with smooth transitions, custom gestures, and zero lag.',
        deliverables: ['Custom Flutter widgets', 'Material 3 & Cupertino styling', 'Smooth list scrolling', 'Haptic feedback integration'],
      },
      {
        title: 'Offline-First Storage & Cloud Sync',
        badge: 'Offline Architecture',
        description:
          'Local data persistence powered by SQLite and Hive that allows full offline app functionality with background reconciliation when internet resumes.',
        deliverables: ['Local SQLite database caching', 'Conflict resolution logic', 'Background background sync workers', 'Low-bandwidth optimization'],
      },
      {
        title: 'Targeted Push Notifications & Deep Linking',
        badge: 'Engagement',
        description:
          'Engage and retain mobile users with personalized push notifications, automated reminders, and deep links that open specific in-app screens.',
        deliverables: ['Firebase Cloud Messaging (FCM)', 'Apple APNs setup', 'Universal deep links', 'Rich interactive notification actions'],
      },
      {
        title: 'Biometric Auth & Device Hardware Access',
        badge: 'Hardware Interop',
        description:
          'Seamless integration with native smartphone hardware: Face ID, Touch ID, GPS location tracking, camera capture, Bluetooth, and microphone.',
        deliverables: ['FaceID & Fingerprint authentication', 'Geofencing & GPS location', 'Camera & image compression', 'Secure local keychain storage'],
      },
      {
        title: 'Turnkey App Store & Play Store Publishing',
        badge: 'Store Publishing',
        description:
          'End-to-end management of app submission: screenshots, app descriptions, privacy policies, signing certificates, and Apple/Google review resolution.',
        deliverables: ['Apple Developer Console setup', 'Google Play Console submission', 'App privacy manifest compliance', 'Over-the-air update support'],
      },
    ],
    workflows: [
      { step: '01', title: 'Mobile UX Architecture & Wireframes', detail: 'We design user interaction flows, thumb-friendly navigation patterns, and native screen mockups.' },
      { step: '02', title: 'Flutter Core Engine & API Integration', detail: 'We build the mobile application with clean architecture, state management (Bloc/Riverpod), and backend APIs.' },
      { step: '03', title: 'Device Matrix & Offline Testing', detail: 'We test across physical iOS and Android devices, testing battery drain, low memory, and offline transitions.' },
      { step: '04', title: 'App Store Submission & Production Launch', detail: 'We prepare store assets, submit to Apple TestFlight and Google Play internal testing, and release live.' },
    ],
    techStack: [
      { category: 'Mobile Framework', items: ['Flutter SDK', 'Dart', 'Bloc / Riverpod', 'Impeller Rendering'] },
      { category: 'Backend & APIs', items: ['Node.js', 'FastAPI', 'PostgreSQL', 'Firebase Auth'] },
      { category: 'Storage & Notifications', items: ['SQLite', 'Hive', 'Firebase Cloud Messaging (FCM)', 'Apple APNs'] },
      { category: 'Publishing & CI/CD', items: ['Apple App Store', 'Google Play Store', 'Fastlane', 'GitHub Actions'] },
    ],
    faqs: [
      {
        question: 'Why do you choose Flutter over React Native or building two separate native apps?',
        answer:
          'Flutter compiles directly to native ARM machine code without a JavaScript bridge, providing consistent 60fps performance and identical visual rendering across both iOS and Android. This eliminates the massive expense of hiring two separate native teams while outperforming hybrid web alternatives.',
      },
      {
        question: 'Will our mobile app work when the user has weak or zero internet connection?',
        answer:
          'Yes. We design mobile apps with offline-first architectures. Core data is cached in a local encrypted SQLite database on the user’s phone, allowing them to browse, input data, and navigate without internet. When connection resumes, changes sync automatically.',
      },
      {
        question: 'Do you handle the entire Apple App Store and Google Play publishing process?',
        answer:
          'Yes. We handle app signing, bundle generation, compliance manifests, store screenshots, privacy disclosures, and resolve any Apple or Google review questions until your app is live in both stores.',
      },
      {
        question: 'Can the mobile app share the same database and backend as our web application?',
        answer:
          'Absolutely. We build unified REST or GraphQL backend APIs that serve both your web portal and your mobile app simultaneously, ensuring instant real-time synchronization across all devices.',
      },
    ],
    keywords: [
      'flutter mobile app development company',
      'cross-platform mobile app developers',
      'ios and android app development',
      'offline first mobile application agency',
      'flutter dart app developers kolkata',
      'custom enterprise mobile apps',
    ],
  },

  'crm-development': {
    id: 'crm-development',
    slug: 'crm-development',
    title: 'Custom CRM Development & Pipeline Automation',
    category: 'Web & Mobile Engineering',
    categoryLabel: 'SALES & CRM ENGINEERING',
    shortDescription:
      'Custom customer relationship management platforms tailored to your sales pipeline with automated lead tracking, email/WhatsApp sync, and deal metrics.',
    headline: 'Close More Deals Faster with a Custom CRM Engineered Around Your Sales Flow.',
    subheadline:
      'Stop paying steep monthly per-user fees for generic, cluttered CRMs. We build lightweight, high-speed custom CRMs with automated lead capture, WhatsApp integration, and real-time deal stages.',
    directAnswer: {
      question: 'Why build a custom CRM with Motive Technologies?',
      answer:
        'Motive Technologies engineers custom CRM platforms tailored specifically to your sales team’s daily routines. Rather than forcing your reps into bloated, expensive software like Salesforce or HubSpot, we build intuitive Kanban deal pipelines, automated two-way WhatsApp Cloud API messaging, automated lead follow-ups, and sales telemetry with zero recurring per-user software fees.',
      takeaways: [
        'Custom drag-and-drop Kanban deal pipelines mapping 100% to your sales stages',
        'Official Meta WhatsApp Business Cloud API integration for direct in-CRM chatting',
        'Zero recurring monthly per-user software fees—add unlimited sales agents freely',
        'Automated lead scoring, multi-channel capture, and instant follow-up sequences',
      ],
    },
    metrics: [
      { value: '3x Faster', label: 'Lead Response Velocity' },
      { value: 'Zero', label: 'Monthly Per-User Fees' },
      { value: '100%', label: 'WhatsApp Chat Integration' },
      { value: 'Full', label: 'Sales Pipeline Visibility' },
    ],
    challenges: [
      {
        problem: 'Skyrocketing Monthly Per-User CRM Subscriptions',
        solution: 'Our custom CRM is an owned software asset. You pay once for engineering and add as many sales reps or managers as you want with zero per-user bills.',
      },
      {
        problem: 'Overcomplicated Cluttered Interfaces Reps Avoid',
        solution: 'We build clean, lightning-fast Kanban boards focused exclusively on the essential actions your sales team needs to move deals forward.',
      },
      {
        problem: 'Lost Leads Due to Slow Manual Follow-Ups',
        solution: 'Automated webhook triggers send immediate personalized WhatsApp messages and emails the second a prospect submits an inquiry form.',
      },
      {
        problem: 'Customer Conversations Trapped on Reps’ Personal Phones',
        solution: 'We integrate the official WhatsApp Cloud API directly into the CRM, keeping every conversation, proposal, and deal history in a shared record.',
      },
    ],
    capabilities: [
      {
        title: 'Custom Kanban Deal Pipelines',
        badge: 'Pipeline Management',
        description:
          'Drag-and-drop opportunity boards reflecting your exact sales stages (New Lead, Qualified, Proposal Sent, In Negotiation, Won/Lost).',
        deliverables: ['Custom stage configurations', 'Drag-and-drop deal cards', 'Deal value sum totals', 'Automated stage change triggers'],
      },
      {
        title: 'Two-Way WhatsApp Cloud API Messaging',
        badge: 'WhatsApp Integration',
        description:
          'Chat directly with prospects from within the CRM interface. Save chat transcripts, send quick template replies, and share PDF quotes.',
        deliverables: ['Official Meta WhatsApp Cloud API', 'In-CRM conversation window', 'Quick reply message snippets', 'Automated chat logging'],
      },
      {
        title: 'Multi-Channel Automated Lead Capture',
        badge: 'Lead Ingestion',
        description:
          'Automatically capture and deduplicate leads arriving from website contact forms, Facebook Lead Ads, Google Ads, and inbound emails.',
        deliverables: ['Instant webhook ingestors', 'Lead deduplication algorithms', 'Automatic round-robin rep assignment', 'UTM attribution tracking'],
      },
      {
        title: 'Automated Follow-Up Drip Sequences',
        badge: 'Sales Automation',
        description:
          'Schedule automated WhatsApp and email follow-up messages that keep prospects warm without manual intervention if a deal goes quiet.',
        deliverables: ['Configurable drip timelines', 'Personalized merge tags', 'Automated task reminders for reps', 'Stop-on-reply trigger logic'],
      },
      {
        title: 'Sales Telemetry & Executive Analytics',
        badge: 'Executive Visibility',
        description:
          'Real-time dashboards displaying sales rep activity levels, win/loss rates, deal velocity, and projected revenue forecasts.',
        deliverables: ['Rep activity scorecards', 'Conversion rate funnels', 'Revenue forecasting graphs', 'Scheduled email reports'],
      },
      {
        title: 'Role-Based Access & Data Security',
        badge: 'Access Governance',
        description:
          'Granular permissions ensuring sales agents only see their assigned leads while managers and executives maintain full territorial visibility.',
        deliverables: ['Territory and branch isolation', 'Export permission controls', 'Audit logs for lead deletions', 'Two-factor authentication'],
      },
    ],
    workflows: [
      { step: '01', title: 'Sales Process & Pipeline Blueprint', detail: 'We map your existing customer acquisition channels, lead qualification rules, and stage definitions.' },
      { step: '02', title: 'CRM Interface & Database Engineering', detail: 'We build the Kanban pipeline, contact records, and official WhatsApp Business Cloud API connectors.' },
      { step: '03', title: 'Lead Automation & Sequence Setup', detail: 'We connect your website forms, configure round-robin assignment, and set up automated follow-ups.' },
      { step: '04', title: 'Data Migration & Sales Team Training', detail: 'We import your existing contacts, train your sales representatives, and launch the platform live.' },
    ],
    techStack: [
      { category: 'Frontend Platform', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS'] },
      { category: 'Backend & Real-Time', items: ['Node.js', 'PostgreSQL', 'Socket.io', 'Redis'] },
      { category: 'Messaging & APIs', items: ['Meta WhatsApp Cloud API', 'SendGrid', 'Twilio', 'Webhooks'] },
      { category: 'Hosting & Security', items: ['Docker', 'AWS RDS', 'Vercel', 'OAuth 2.0 / JWT'] },
    ],
    faqs: [
      {
        question: 'Can this custom CRM replace our existing Salesforce, HubSpot, or Zoho subscription?',
        answer:
          'Yes. We build custom CRMs that replicate all the core features your team actually uses (pipeline tracking, contact notes, WhatsApp messaging, automated reminders) while stripping away the confusing bloat and eliminating recurring per-user fees.',
      },
      {
        question: 'How does WhatsApp messaging work inside the CRM?',
        answer:
          'We integrate the official Meta WhatsApp Business Cloud API. Your sales team can read and send messages directly inside the contact’s CRM profile on their computer or phone. All conversation history is permanently logged and shared with management.',
      },
      {
        question: 'Can we import our existing customer contacts and deal history?',
        answer:
          'Yes. We provide automated data migration scripts that import your historical contacts, notes, company records, and deals from Excel, CSV, Google Sheets, or previous CRM platforms with zero data loss.',
      },
      {
        question: 'Can we restrict sales reps from seeing other reps’ leads or exporting contacts?',
        answer:
          'Yes. We implement strict Role-Based Access Control (RBAC). You can configure permissions so reps can only view their own assigned leads, disable spreadsheet exports, and require manager approval for record deletions.',
      },
    ],
    keywords: [
      'custom crm development company',
      'whatsapp integrated crm software',
      'custom sales pipeline management',
      'lead management software developers',
      'bespoke crm system kolkata',
      'sales automation crm platform',
    ],
  },

  'erp-development': {
    id: 'erp-development',
    slug: 'erp-development',
    title: 'Custom ERP Development & Operations Software',
    category: 'Web & Mobile Engineering',
    categoryLabel: 'ENTERPRISE ERP SYSTEMS',
    shortDescription:
      'Integrated enterprise resource planning systems connecting inventory, purchasing, staff schedules, accounting, and order fulfillment in one place.',
    headline: 'Unify Inventory, Accounting, Manufacturing, and Logistics in One Custom ERP.',
    subheadline:
      'Eliminate operational silos and spreadsheet nightmares. We build unified Enterprise Resource Planning platforms that give you real-time command over inventory, orders, supply chain, and financials.',
    directAnswer: {
      question: 'Why build a custom ERP with Motive Technologies?',
      answer:
        'Motive Technologies engineers custom Enterprise Resource Planning (ERP) systems tailored to your specific manufacturing, distribution, or service workflows. We replace disconnected spreadsheets and expensive legacy systems like SAP with a clean, unified web platform that synchronizes multi-warehouse inventory, procurement, GST billing, and order dispatching in real time.',
      takeaways: [
        'Unified system connecting inventory, sales, procurement, and accounting',
        'Multi-warehouse barcode tracking with automated low-stock reorder triggers',
        'Automated GST/tax invoice generation, ledger sync, and payment tracking',
        'Custom modular architecture built at a fraction of legacy SAP/Oracle costs',
      ],
    },
    metrics: [
      { value: '100%', label: 'Operational Synchronization' },
      { value: 'Real-Time', label: 'Multi-Warehouse Tracking' },
      { value: 'Automated', label: 'GST Invoicing & Ledger' },
      { value: 'Zero', label: 'Legacy Maintenance Fees' },
    ],
    challenges: [
      {
        problem: 'Operational Silos Between Departments',
        solution: 'We build a single source of truth where sales, warehouse, procurement, and accounting see real-time updates as soon as an order is placed.',
      },
      {
        problem: 'Stock Discrepancies & Warehouse Blind Spots',
        solution: 'Our barcode-supported inventory system tracks items across multiple warehouses, locations, and bins with automated minimum stock alerts.',
      },
      {
        problem: 'Manual Invoicing & Accounting Errors',
        solution: 'The system automatically generates tax-compliant GST invoices, creates packing slips, updates ledgers, and logs payment status with one click.',
      },
      {
        problem: 'Prohibitive Cost & Complexity of Legacy ERPs',
        solution: 'We deliver a lightweight, modern web-based ERP engineered specifically for your workflows without millions in consulting fees or rigid SAP constraints.',
      },
    ],
    capabilities: [
      {
        title: 'Multi-Warehouse Inventory & Barcode Tracking',
        badge: 'Inventory Management',
        description:
          'Track stock levels across multiple branches and warehouses in real time. Generate barcode labels, manage serial numbers, and automate reorder alerts.',
        deliverables: ['Barcode & QR generation/scanning', 'Bin & rack location mapping', 'Stock transfer workflows', 'Automated reorder point alerts'],
      },
      {
        title: 'Order Processing & Fulfillment Engine',
        badge: 'Order Fulfillment',
        description:
          'Manage the complete order lifecycle from quote to invoice, picking, packing, dispatching, and carrier tracking integration.',
        deliverables: ['Sales order workflows', 'Pick-list and packing slip generation', 'Courier tracking integration', 'Return merchandise (RMA) tracking'],
      },
      {
        title: 'Procurement & Vendor Supply Chain',
        badge: 'Supply Chain',
        description:
          'Streamline supplier management, automated purchase orders, quotation comparisons, and goods received note (GRN) verification.',
        deliverables: ['Vendor catalog management', 'Multi-tier PO approval rules', 'GRN vs Invoice reconciliation', 'Supplier lead time tracking'],
      },
      {
        title: 'Accounting, Billing & Tax Synchronization',
        badge: 'Financial Ledger',
        description:
          'Automated generation of GST/VAT compliant invoices, customer ledgers, payment receipt reconciliation, and accounts receivable tracking.',
        deliverables: ['GST compliant e-invoice generation', 'Accounts receivable aging reports', 'Payment gateway reconciliation', 'Balance sheet exports'],
      },
      {
        title: 'Workforce, Shift & Attendance Management',
        badge: 'HR & Operations',
        description:
          'Manage staff schedules, attendance logging, biometric clock-in synchronization, role assignments, and department productivity metrics.',
        deliverables: ['Biometric device sync adapters', 'Shift scheduling calendars', 'Overtime calculation logic', 'Staff performance scorecards'],
      },
      {
        title: 'Executive Command Center & Telemetry',
        badge: 'Executive BI',
        description:
          'High-level operational dashboards displaying live revenue, gross margins, inventory turnover ratios, and operational bottleneck warnings.',
        deliverables: ['Real-time executive KPI metrics', 'Gross margin telemetry', 'Inventory turnover analytics', 'Automated morning summary digests'],
      },
    ],
    workflows: [
      { step: '01', title: 'Departmental Workflow & Gap Audit', detail: 'We interview department heads across sales, warehouse, and finance to map every data touchpoint and bottleneck.' },
      { step: '02', title: 'Modular Architecture & Schema Design', detail: 'We design a scalable relational database schema and modular interface for each operational department.' },
      { step: '03', title: 'Phased Module Development & Testing', detail: 'We build and test modules incrementally (Inventory -> Orders -> Invoicing) to minimize disruption.' },
      { step: '04', title: 'Historical Data Migration & Rollout', detail: 'We migrate existing spreadsheets and Tally records, train warehouse and office staff, and go live.' },
    ],
    techStack: [
      { category: 'Frontend Platform', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS'] },
      { category: 'Backend & Data', items: ['Node.js', 'PostgreSQL', 'Prisma ORM', 'Redis'] },
      { category: 'Hardware & Barcode', items: ['Zebra & ESC/POS Print Drivers', 'Camera Barcode Scanning', 'Biometric API Hooks'] },
      { category: 'Cloud Infrastructure', items: ['AWS RDS Multi-AZ', 'Docker Containers', 'Automated Hourly Backups', 'Vercel'] },
    ],
    faqs: [
      {
        question: 'Can you build our custom ERP in phases so our business operations are not disrupted?',
        answer:
          'Yes. We strongly recommend a phased rollout. Typically, we launch Phase 1 (Inventory and Warehouse tracking), followed by Phase 2 (Order processing and Invoicing), and Phase 3 (Procurement and Executive analytics), allowing your staff to adapt smoothly without stress.',
      },
      {
        question: 'Can warehouse workers use barcode scanners and mobile phones with the ERP?',
        answer:
          'Yes. The ERP is fully responsive and supports both handheld USB/Bluetooth barcode scanners and smartphone camera barcode scanning, enabling warehouse workers to perform stock audits and pick items directly from mobile devices.',
      },
      {
        question: 'Can we import our existing inventory, customer records, and accounts from Tally or Excel?',
        answer:
          'Yes. We provide automated data migration scripts that clean, format, and import your existing stock masters, customer ledgers, and transaction history from Excel, CSV, or Tally XML files.',
      },
      {
        question: 'How do you ensure our sensitive financial and margin data remains secure?',
        answer:
          'We implement strict Role-Based Access Control (RBAC). Warehouse staff only see stock levels and pick lists, sales reps only see their customer accounts, and only designated executives and financial officers can access cost prices, profit margins, and balance sheets.',
      },
    ],
    keywords: [
      'custom erp development company',
      'enterprise resource planning software',
      'warehouse inventory management erp',
      'custom manufacturing erp software',
      'gst billing erp development kolkata',
      'operations management software developers',
    ],
  },

  'cloud-devops': {
    id: 'cloud-devops',
    slug: 'cloud-devops',
    title: 'Cloud Infrastructure & DevOps Engineering',
    category: 'Web & Mobile Engineering',
    categoryLabel: 'CLOUD & DEVOPS ENGINEERING',
    shortDescription:
      'Rock-solid AWS and Vercel cloud setups with automated CI/CD deployment pipelines, containerization (Docker), automated backups, and 99.99% uptime.',
    headline: 'Resilient, Scalable Cloud Architecture with 99.99% Uptime and Automated CI/CD.',
    subheadline:
      'We architect, automate, and secure enterprise cloud environments on AWS, Google Cloud, and Vercel. Zero-downtime automated deployment pipelines, container orchestration, and 24/7 reliability.',
    directAnswer: {
      question: 'Why choose Motive Technologies for Cloud & DevOps Engineering?',
      answer:
        'Motive Technologies designs, automates, and maintains production cloud infrastructure built for high availability and rapid software delivery. We implement Infrastructure-as-Code (Terraform), Docker containerization, automated CI/CD pipelines via GitHub Actions, and multi-AZ disaster recovery topologies that guarantee 99.99% uptime, zero-downtime releases, and substantial cloud cost savings.',
      takeaways: [
        'Automated CI/CD pipelines enabling zero-downtime application deployments',
        'Reproducible Infrastructure as Code (IaC) using industry-standard Terraform',
        'Docker containerization and auto-scaling clusters for peak traffic spikes',
        'Proactive 24/7 server health monitoring, automated backups, and cost optimization',
      ],
    },
    metrics: [
      { value: '99.99%', label: 'Infrastructure Uptime SLA' },
      { value: 'Zero', label: 'Downtime During Releases' },
      { value: '< 5min', label: 'Automated Build & Deploy Time' },
      { value: '30-50%', label: 'Cloud Cost Optimization' },
    ],
    challenges: [
      {
        problem: 'Unexpected Server Crashes During Traffic Spikes',
        solution: 'We configure auto-scaling container groups (AWS ECS / Kubernetes) that automatically scale server capacity up during spikes and down during quiet hours.',
      },
      {
        problem: 'Slow, Stressful Manual Deployments',
        solution: 'We implement automated GitHub Actions CI/CD pipelines that run tests, build containers, and deploy updates to production in under 5 minutes with one click.',
      },
      {
        problem: 'Skyrocketing Monthly AWS / Cloud Bills',
        solution: 'We conduct thorough FinOps audits, right-sizing over-provisioned instances, setting up reserved capacity, and eliminating idle storage to cut bills by 30-50%.',
      },
      {
        problem: 'Vulnerability to Data Loss & Security Breaches',
        solution: 'We implement VPC network isolation, WAF firewalls, automated hourly database snapshots, and cross-region disaster recovery replication.',
      },
    ],
    capabilities: [
      {
        title: 'Automated CI/CD Deployment Pipelines',
        badge: 'Continuous Delivery',
        description:
          'Fully automated GitHub Actions or GitLab CI workflows executing linting, unit tests, Docker container builds, and zero-downtime canary deployments.',
        deliverables: ['GitHub Actions pipeline scripts', 'Zero-downtime blue/green deployment', 'Automated staging preview environments', 'Rollback triggers on error'],
      },
      {
        title: 'Docker Containerization & Kubernetes',
        badge: 'Container Orchestration',
        description:
          'Packaging applications into lightweight, secure Docker containers managed by AWS ECS, Google Cloud Run, or Kubernetes for identical dev and prod environments.',
        deliverables: ['Multi-stage Dockerfiles', 'AWS ECS / EKS task definitions', 'Health check probes & auto-healing', 'Secrets management integration'],
      },
      {
        title: 'Infrastructure as Code (IaC) with Terraform',
        badge: 'Cloud Automation',
        description:
          'Codifying your entire cloud topology (VPCs, databases, load balancers, DNS, SSL) into declarative Terraform scripts that can be recreated in minutes.',
        deliverables: ['Modular Terraform scripts', 'State locking & remote S3 backend', 'Environment branching (dev/stage/prod)', 'Automated drift detection'],
      },
      {
        title: 'High Availability & Disaster Recovery',
        badge: 'Reliability & SLA',
        description:
          'Architecting multi-availability zone database clusters with automated point-in-time snapshots, failover mechanisms, and verified recovery procedures.',
        deliverables: ['AWS RDS Multi-AZ failover', 'Automated hourly snapshot routines', 'Cross-region disaster recovery plan', 'RTO/RPO SLA documentation'],
      },
      {
        title: 'Cloud Security Hardening & Compliance',
        badge: 'Cloud Security',
        description:
          'Implementing defense-in-depth: private VPC subnets, AWS WAF rules, SSL/TLS certificate automation, DDoS shielding, and IAM least-privilege policies.',
        deliverables: ['AWS WAF rate-limiting rules', 'Private subnet database isolation', 'Automated SSL renewal via Cloudflare', 'IAM least-privilege security audit'],
      },
      {
        title: 'Cloud Cost Optimization & FinOps',
        badge: 'Cost Efficiency',
        description:
          'Analyzing cloud resource utilization to eliminate waste, right-size compute instances, adopt spot/reserved pricing, and drastically lower monthly bills.',
        deliverables: ['Comprehensive cloud cost audit', 'Savings Plans / Reserved recommendations', 'Storage tier lifecycle policies', 'Monthly budget alerts'],
      },
    ],
    workflows: [
      { step: '01', title: 'Architecture Audit & Cloud Assessment', detail: 'We analyze your current hosting setup, identify security risks, latency bottlenecks, and cost waste.' },
      { step: '02', title: 'Terraform IaC & Container Engineering', detail: 'We build modular Terraform scripts, containerize applications with Docker, and configure VPC networks.' },
      { step: '03', title: 'CI/CD Pipeline Automation & Testing', detail: 'We set up automated GitHub Actions pipelines with staging environments and zero-downtime deployments.' },
      { step: '04', title: 'Monitoring, Security Handover & 24/7 SLA', detail: 'We configure Prometheus/Grafana dashboards, establish alerting webhooks, and hand over runbooks.' },
    ],
    techStack: [
      { category: 'Cloud Providers', items: ['Amazon Web Services (AWS)', 'Google Cloud Platform (GCP)', 'Vercel Edge', 'Cloudflare'] },
      { category: 'Containers & Orchestration', items: ['Docker', 'AWS ECS / Fargate', 'Kubernetes (EKS)', 'Google Cloud Run'] },
      { category: 'CI/CD & Automation', items: ['GitHub Actions', 'GitLab CI', 'Terraform', 'Bash Shell'] },
      { category: 'Monitoring & Logs', items: ['CloudWatch', 'Prometheus', 'Grafana', 'Datadog'] },
    ],
    faqs: [
      {
        question: 'Which cloud platforms do you specialize in?',
        answer:
          'We specialize primarily in Amazon Web Services (AWS) and Vercel, as well as Google Cloud Platform (GCP) and Cloudflare. We tailor our recommendations based on your application architecture, latency requirements, and budget.',
      },
      {
        question: 'How do you achieve zero downtime during application updates?',
        answer:
          'We use blue/green and rolling canary deployment strategies. When a new code version is deployed, new containers are launched and health-checked. Only after the new containers pass all health probes does the load balancer shift traffic over, terminating the old containers without dropping a single active request.',
      },
      {
        question: 'Can you help us lower our expensive monthly AWS or Google Cloud bill?',
        answer:
          'Yes. We conduct thorough FinOps audits. We identify idle resources, right-size over-provisioned EC2/RDS instances, move cold data to lower-cost S3 tiers, and implement AWS Savings Plans and Reserved Instances, typically reducing monthly hosting bills by 30% to 50%.',
      },
      {
        question: 'How does disaster recovery work if an entire cloud region experiences an outage?',
        answer:
          'We configure automated point-in-time database snapshots replicated to a secondary geographical region. Our Terraform Infrastructure-as-Code scripts allow an entire secondary cluster to be spun up and restored in minutes, keeping your Recovery Time Objective (RTO) extremely low.',
      },
    ],
    keywords: [
      'cloud devops engineering services',
      'aws cloud infrastructure consultants',
      'automated github actions cicd pipelines',
      'docker kubernetes containerization',
      'terraform infrastructure as code',
      'cloud cost optimization finops agency',
    ],
  },
};

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return DETAILED_SERVICES[slug];
}
