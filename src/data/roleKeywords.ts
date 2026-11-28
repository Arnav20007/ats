export interface RoleKeywordData {
  slug: string;
  roleTitle: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  overview: string;
  starterTemplateKey: string;
  recruiterScreeningChecklist: string[];
  atsFormattingAdvice: string;
  categories: {
    categoryName: string;
    description: string;
    keywords: string[];
  }[];
  googleXyzExamples: {
    title: string;
    formula: string;
    explanation: string;
  }[];
  commonMistakes: string[];
}

export const ROLE_KEYWORD_PROFILES: Record<string, RoleKeywordData> = {
  'software-engineer': {
    slug: 'software-engineer',
    roleTitle: 'Software Engineer & Backend Developer',
    shortTitle: 'Software Engineer',
    seoTitle: 'Top ATS Keywords for Software Engineers – Resume Checker & Checklist',
    metaDescription: 'Essential ATS resume keywords, technical skills, and X-Y-Z-style achievement formulas for Software Engineers and Backend Developers. 100% free checklist.',
    overview: 'Applicant Tracking Systems at tech companies look for specific programming languages, distributed systems concepts, cloud infrastructure, and verifiable metrics rather than generic responsibilities.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Does the resume highlight specific programming languages tied to production projects rather than a standalone unverified list?",
    "Are distributed systems concepts (concurrency, caching, message queues, microservices) backed by measurable throughput (RPS, QPS) or latency numbers?",
    "Is there clear proof of automated testing, CI/CD pipeline ownership, and production incident resolution?"
],
    atsFormattingAdvice: "Software engineering resumes frequently fail ATS scans when candidates use visual multi-column skill bars (e.g. 80% Python) or complex LaTeX table environments. Parsers read these as unparsed metadata or blank lines. Use a single-column layout with clean standard headers like \"Technical Skills\", \"Technical Projects\", and \"Professional Experience\".",
categories: [
      {
        categoryName: 'Core Languages & Runtimes',
        description: 'Common programming languages and runtime environments for this role.',
        keywords: ['Go', 'TypeScript', 'Python', 'Java', 'C++', 'Rust', 'Node.js', 'SQL']
      },
      {
        categoryName: 'Architecture & Distributed Systems',
        description: 'Systems design terminology that signals senior engineering maturity.',
        keywords: ['Distributed Systems', 'Microservices', 'System Architecture', 'REST APIs', 'GraphQL', 'WebSockets', 'Performance Optimization']
      },
      {
        categoryName: 'Databases & Streaming Pipelines',
        description: 'Data storage, caching layers, and high-throughput messaging brokers.',
        keywords: ['PostgreSQL', 'Redis', 'Kafka', 'MySQL', 'MongoDB', 'Vector Databases']
      },
      {
        categoryName: 'Cloud, Containers & DevOps',
        description: 'Deployment targets and automation pipelines.',
        keywords: ['Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'CI/CD Pipelines', 'Linux', 'Git']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Event Streaming & Throughput',
        formula: 'Architected distributed event pipeline in Go and Apache Kafka, processing 65M+ daily transaction records at 99.99% availability with zero SLA breaches across 18 months.',
        explanation: 'Accomplished [event pipeline], measured by [65M+ daily records at 99.99% availability], by doing [architected in Go & Kafka].'
      },
      {
        title: 'Latency & Database Optimization',
        formula: 'Redesigned PostgreSQL query paths and deployed Redis caching layer, cutting P99 database latency from 840ms to 42ms and reducing monthly cloud compute spend by $18,000.',
        explanation: 'Shows clear business ROI alongside technical execution and concrete millisecond benchmarks.'
      },
      {
        title: 'Deployment Velocity & CI/CD',
        formula: 'Streamlined continuous delivery workflows using GitHub Actions and Helm on Kubernetes, elevating team deployment frequency from bi-weekly to 4x daily.',
        explanation: 'Demonstrates impact on team velocity and modern DevOps tooling adoption.'
      }
    ],
    commonMistakes: [
      'Listing technologies without showing where and how they were used in project bullets.',
      'Using passive phrasing like "responsible for coding features" instead of action verbs like "Architected" or "Engineered".',
      'Leaving out scale numbers (requests per second, active users, data volumes, latency reductions).'
    ]
  },

  'product-manager': {
    slug: 'product-manager',
    roleTitle: 'Product Manager & Technical PM',
    shortTitle: 'Product Manager',
    seoTitle: 'Essential ATS Keywords for Product Managers (2026 Guide)',
    metaDescription: 'Must-have ATS keywords, strategic metrics, and X-Y-Z-style resume bullet formulas for Product Managers and Technical PMs. Free checklist.',
    overview: 'For product roles, candidates often describe business outcomes (such as revenue, conversion, or retention), product strategy, collaboration, and roadmap work. Use only examples that fit the target role and your experience.',
    starterTemplateKey: 'product_manager',
        recruiterScreeningChecklist: [
    "Does the resume show revenue or growth ownership ($ ARR, % trial-to-paid conversion, retention, churn) instead of just feature delivery?",
    "Is there evidence of customer discovery, user research, and data-driven prioritization (Mixpanel, Amplitude, SQL)?",
    "Does the candidate clearly demonstrate cross-functional leadership across engineering, UX design, and executive stakeholders?"
],
    atsFormattingAdvice: "For a resume that is easy to review, describe roadmap work in clear text and use consistent section headings. Avoid relying on charts or graphics to convey information that is important to the role. Parser behavior varies, so inspect the exported PDF.",
categories: [
      {
        categoryName: 'Product Strategy & Growth',
        description: 'High-level business and go-to-market competencies.',
        keywords: ['Product Strategy', 'Product-Led Growth (PLG)', 'Go-To-Market (GTM)', 'Conversion Rate Optimization', 'Customer Discovery', 'User Retention', 'A/B Testing']
      },
      {
        categoryName: 'Methodologies & Execution',
        description: 'Day-to-day agile frameworks and sprint delivery.',
        keywords: ['Agile', 'Scrum', 'Roadmap Prioritization', 'Sprint Planning', 'PRD Authoring', 'OKRs', 'Feature Scoping']
      },
      {
        categoryName: 'Analytics & Product Metrics',
        description: 'Quantitative measurement and telemetry tools.',
        keywords: ['SQL', 'Data Analytics', 'Cohort Analysis', 'Churn Reduction', 'KPI Tracking', 'Funnel Analysis', 'User Research']
      },
      {
        categoryName: 'Technical & Business Alignment',
        description: 'Bridge between software engineering and executive stakeholders.',
        keywords: ['REST APIs', 'System Architecture', 'Cross-Functional Leadership', 'Stakeholder Management', 'P&L Management', 'EBITDA']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Self-Serve Funnel & ARR Expansion',
        formula: 'Spearheaded self-serve onboarding redesign, increasing trial-to-paid conversion by 28% and generating $1.4M in incremental annual recurring revenue (ARR) in Q3.',
        explanation: 'Links product UX experimentation directly to top-line company revenue growth.'
      },
      {
        title: 'User Activation & Onboarding Friction',
        formula: 'Identified drop-off bottleneck via Mixpanel cohort analysis; overhauled registration flow, reducing time-to-first-value from 14 minutes to under 3 minutes.',
        explanation: 'Demonstrates data-driven problem discovery followed by measurable usability improvement.'
      },
      {
        title: 'Roadmap Execution Across Teams',
        formula: 'Directed 2-quarter product roadmap across 14 engineers and 3 designers, delivering enterprise SSO and audit logs 2 weeks ahead of schedule for 45 enterprise clients.',
        explanation: 'Highlights scale of leadership, cross-functional alignment, and reliable execution.'
      }
    ],
    commonMistakes: [
      'Focusing exclusively on process ("ran daily standups") rather than measurable product outcomes.',
      'Omitting financial or growth metrics ($ ARR, % conversion, user retention, DAU/MAU).',
      'Failing to mention collaboration with engineering, design, and executive leadership.'
    ]
  },

  'data-scientist': {
    slug: 'data-scientist',
    roleTitle: 'Data Scientist & Machine Learning Engineer',
    shortTitle: 'Data Scientist',
    seoTitle: 'Top ATS Keywords for Data Scientists & ML Engineers (2026)',
    metaDescription: 'Target ATS keywords, machine learning frameworks, data pipeline tools, and X-Y-Z-style formulas for Data Scientists and AI Engineers.',
    overview: 'Data science and AI resumes must showcase statistical foundations, production model deployment, data pipeline engineering, and tangible business or operational outcomes.',
    starterTemplateKey: 'ai_ml_engineer',
        recruiterScreeningChecklist: [
    "Did the candidate deploy models to production (APIs, microservices, batch pipelines) or stop at exploratory Jupyter notebooks?",
    "Are statistical validation metrics (F1 score, AUC-ROC, precision/recall, RMSE) explicitly connected to a business KPI?",
    "Does the stack reflect modern tooling (PyTorch, Hugging Face, MLflow, Docker) alongside strong SQL querying capabilities?"
],
    atsFormattingAdvice: "For readability, spell out specialized terms and define abbreviations when helpful. After exporting, select and copy the PDF text to check that symbols, formulas, and section order appear as intended.",
categories: [
      {
        categoryName: 'Languages & Core Math',
        description: 'Foundational programming and numerical computing.',
        keywords: ['Python', 'SQL', 'R', 'C++', 'Linear Algebra', 'Statistical Modeling', 'Hypothesis Testing']
      },
      {
        categoryName: 'Machine Learning & Deep Learning',
        description: 'Modern modeling frameworks and generative architectures.',
        keywords: ['PyTorch', 'TensorFlow', 'LLMs', 'RAG', 'Vector Databases', 'Scikit-Learn', 'Natural Language Processing (NLP)', 'Computer Vision']
      },
      {
        categoryName: 'Data Pipelines & Distributed Compute',
        description: 'ETL, batch processing, and big data orchestration.',
        keywords: ['PostgreSQL', 'Kafka', 'Spark', 'Airflow', 'Redis', 'Docker', 'AWS', 'Google Cloud']
      },
      {
        categoryName: 'MLOps & Production Serving',
        description: 'Packaging, monitoring, and scaling models in production.',
        keywords: ['Model Serving', 'Inference Optimization', 'Latency Reduction', 'MLflow', 'Feature Stores', 'A/B Testing']
      }
    ],
    googleXyzExamples: [
      {
        title: 'RAG Pipeline & Retrieval Accuracy',
        formula: 'Engineered hybrid retrieval-augmented generation (RAG) pipeline with Pinecone and PyTorch, improving factual question-answering accuracy from 71% to 94% across 50,000 queries.',
        explanation: 'Quantifies accuracy jump on a real production workload using contemporary AI architectures.'
      },
      {
        title: 'Churn Prediction & Revenue Protection',
        formula: 'Trained and deployed XGBoost customer churn prediction model on AWS SageMaker, identifying at-risk accounts 60 days in advance and preventing $320,000 in monthly churn.',
        explanation: 'Ties model predictions directly to concrete dollars preserved.'
      },
      {
        title: 'Model Quantization & Inference Latency',
        formula: 'Quantized transformer models using TensorRT and ONNX runtime, slashing P95 inference latency by 58% while saving $8,500/month in GPU cloud instances.',
        explanation: 'Demonstrates deep MLOps understanding with measurable compute cost savings.'
      }
    ],
    commonMistakes: [
      'Listing only academic algorithms without mentioning deployment or production infrastructure.',
      'Failing to mention data scale (number of training samples, daily inference queries, dataset size).',
      'Ignoring data cleaning and ETL pipeline engineering, which forms 70% of real-world work.'
    ]
  },

  'devops-engineer': {
    slug: 'devops-engineer',
    roleTitle: 'DevOps & Cloud Infrastructure Engineer',
    shortTitle: 'DevOps Engineer',
    seoTitle: 'Essential ATS Keywords for DevOps & Cloud Engineers (2026)',
    metaDescription: 'Complete ATS keyword checklist, cloud infrastructure tools, SRE terminology, and X-Y-Z-style resume bullet examples for DevOps Engineers.',
    overview: 'DevOps and Site Reliability Engineering resumes must highlight infrastructure as code, uptime reliability, deployment frequency, automated testing, and cloud cost governance.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Is Infrastructure as Code (Terraform, CloudFormation, Ansible) demonstrated with measurable fleet or cluster scale?",
    "Does the resume highlight operational reliability improvements (uptime SLAs, MTTR reduction, automated failovers)?",
    "Is container orchestration (Kubernetes, Helm, Docker) backed by CI/CD pipeline automation and security scanning?"
],
    atsFormattingAdvice: "Avoid long, unexplained tool lists. Where accurate, connect tools such as Kubernetes or Terraform to a project, responsibility, or result so a reader can understand how you used them.",
categories: [
      {
        categoryName: 'Cloud Platforms',
        description: 'Hyperscale cloud providers and managed services.',
        keywords: ['AWS', 'Google Cloud', 'Azure', 'S3', 'ECS', 'RDS', 'Lambda', 'EC2']
      },
      {
        categoryName: 'Containerization & Orchestration',
        description: 'Container runtimes and cluster scheduling engines.',
        keywords: ['Docker', 'Kubernetes', 'Helm', 'Container Security', 'Service Mesh', 'Microservices']
      },
      {
        categoryName: 'Infrastructure as Code (IaC) & CI/CD',
        description: 'Declarative automation and continuous delivery.',
        keywords: ['Terraform', 'CI/CD Pipelines', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Ansible', 'Git']
      },
      {
        categoryName: 'Observability, Security & SRE',
        description: 'Monitoring, incident response, and compliance.',
        keywords: ['Linux', 'Security', 'Prometheus', 'Datadog', 'Performance Optimization', 'Disaster Recovery', 'High Availability (HA)']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Infrastructure as Code & Cloud Migration',
        formula: 'Architected automated Terraform IaC modules across 3 multi-region AWS environments, decreasing new environment spin-up time from 3 weeks to 18 minutes.',
        explanation: 'Clear time reduction benchmark demonstrating standard declarative automation.'
      },
      {
        title: 'Kubernetes Migration & Infrastructure Costs',
        formula: 'Migrated 42 legacy VMs to self-healing Kubernetes clusters with Horizontal Pod Autoscaling (HPA), elevating cluster utilization and trimming $24,000 in monthly AWS billings.',
        explanation: 'Shows architectural modernisation paired with quantifiable recurring cloud savings.'
      },
      {
        title: 'Zero-Downtime Deployment & Incident Reduction',
        formula: 'Configured automated canary deployments and Datadog synthetic monitors, reducing mean time to recovery (MTTR) by 73% and maintaining 99.995% service uptime.',
        explanation: 'Validates core SRE discipline and SLA reliability.'
      }
    ],
    commonMistakes: [
      'Listing tools as buzzwords without stating cluster sizes, server counts, or deployment velocity.',
      'Omitting security and compliance practices (IAM least privilege, container scanning).',
      'Failing to mention incident metrics (MTTR, uptime percentage, SLA adherence).'
    ]
  },

  'full-stack-developer': {
    slug: 'full-stack-developer',
    roleTitle: 'Full Stack Web Developer',
    shortTitle: 'Full Stack Dev',
    seoTitle: 'Top ATS Keywords for Full Stack Developers (2026 Checklist)',
    metaDescription: 'Must-have ATS keywords, frontend and backend tech stacks, database skills, and metric-backed resume bullets for Full Stack Web Developers.',
    overview: 'Full Stack resumes must prove end-to-end competency: responsive modern user interfaces, performant APIs, normalized database designs, and seamless cloud deployments.',
    starterTemplateKey: 'arnav_singh',
        recruiterScreeningChecklist: [
    "Does the candidate demonstrate genuine end-to-end depth across both modern frontend frameworks and relational/NoSQL backends?",
    "Are RESTful or GraphQL API contracts, database optimizations, and client-side rendering (SSR/hydration) clearly explained?",
    "Is there measurable evidence of performance tuning (Core Web Vitals, API response latency, bundle size reductions)?"
],
    atsFormattingAdvice: "Group technical skills into clear categories such as Frontend, Backend, Databases, and DevOps. This can make a resume easier to scan; it does not predict an employer’s keyword score.",
categories: [
      {
        categoryName: 'Frontend Technologies',
        description: 'Client-side frameworks, styling, and web standards.',
        keywords: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vue', 'HTML5', 'CSS3']
      },
      {
        categoryName: 'Backend & APIs',
        description: 'Server runtimes, protocols, and microservice design.',
        keywords: ['Node.js', 'Python', 'Go', 'REST APIs', 'GraphQL', 'WebSockets', 'Express', 'FastAPI']
      },
      {
        categoryName: 'Databases & State Management',
        description: 'Relational, document, and in-memory caches.',
        keywords: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma', 'SQL', 'State Management']
      },
      {
        categoryName: 'DevOps, Testing & Tooling',
        description: 'Version control, automated testing, and CI/CD.',
        keywords: ['Git', 'Docker', 'CI/CD Pipelines', 'Unit Testing', 'AWS', 'Linux', 'Vite']
      }
    ],
    googleXyzExamples: [
      {
        title: 'End-to-End SaaS Feature Delivery',
        formula: 'Architected full-stack billing and analytics portal using React 19, TypeScript, and Node.js with PostgreSQL, onboarding 4,200 active subscribers in the first 90 days.',
        explanation: 'Demonstrates complete ownership from database schema to responsive frontend UI.'
      },
      {
        title: 'Frontend Web Performance & Core Web Vitals',
        formula: 'Refactored legacy client bundle into lazy-loaded dynamic chunks with Tailwind CSS, improving Google Lighthouse performance score from 48 to 98 and reducing bounce rate by 22%.',
        explanation: 'Demonstrates tangible web vitals impact with clear conversion retention gains.'
      },
      {
        title: 'Real-Time Communication & APIs',
        formula: 'Designed WebSocket streaming gateway in Go and Redis Pub/Sub, supporting 15,000 concurrent active users with sub-50ms message delivery latency.',
        explanation: 'Validates high-concurrency real-time systems capability.'
      }
    ],
    commonMistakes: [
      'Presenting as a "jack of all trades" without highlighting core specialization depth.',
      'Neglecting testing methodologies (Jest, Vitest, integration tests) and CI pipelines.',
      'Failing to link full-stack projects to live GitHub repositories or deployed demonstrations.'
    ]
  },

  'frontend-developer': {
    slug: 'frontend-developer',
    roleTitle: 'Frontend Engineer & UI Developer',
    shortTitle: 'Frontend Dev',
    seoTitle: 'Top ATS Keywords for Frontend Developers (2026 Skills Checklist)',
    metaDescription: 'Target ATS keywords, modern JavaScript/TypeScript frameworks, web performance metrics, and X-Y-Z-style resume formulas for Frontend Engineers.',
    overview: 'Frontend job descriptions commonly mention component frameworks (React, Next.js, Vue), state management, accessibility, responsive design, and web performance. Compare this checklist with the specific job post.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Does the resume showcase proficiency with modern component-driven frameworks (React, Next.js, Vue) and state management?",
    "Are web performance metrics (Core Web Vitals, LCP, INP, bundle optimization, tree-shaking) explicitly quantified?",
    "Is responsive design, cross-browser compatibility, and accessibility (WCAG, semantic HTML) clearly represented?"
],
    atsFormattingAdvice: "If your resume uses columns, icons, or text boxes, inspect the exported PDF by selecting and copying its text. A simple layout can be easier to review, but extraction behavior varies across documents and tools.",
categories: [
      {
        categoryName: 'Frameworks & Core Languages',
        description: 'Core web technologies and modern client-side runtimes.',
        keywords: ['React', 'TypeScript', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Vue.js', 'Svelte']
      },
      {
        categoryName: 'Styling & Design Systems',
        description: 'Modern styling systems and cross-browser UI implementations.',
        keywords: ['Tailwind CSS', 'CSS Modules', 'Design Systems', 'Figma', 'Responsive Design', 'Sass/SCSS', 'Styled Components']
      },
      {
        categoryName: 'Web Performance & Web Vitals',
        description: 'Speed, bundle optimization, and user experience metrics.',
        keywords: ['Core Web Vitals', 'Lighthouse Score', 'Code Splitting', 'Lazy Loading', 'Tree Shaking', 'Bundle Size Optimization', 'SSR / SSG']
      },
      {
        categoryName: 'State, Testing & Tooling',
        description: 'Client state management, automated testing, and bundling.',
        keywords: ['Redux Toolkit', 'Zustand', 'React Query', 'Vitest', 'Jest', 'Playwright', 'Webpack', 'Vite', 'Git']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Core Web Vitals & Lighthouse Optimization',
        formula: 'Refactored enterprise dashboard to Next.js App Router with dynamic code-splitting, slashing Largest Contentful Paint (LCP) from 3.8s to 1.1s and boosting conversion rate by 19%.',
        explanation: 'Directly ties technical web vitals improvements to top-line user conversion gains.'
      },
      {
        title: 'Design System & Component Reusability',
        formula: 'Architected company-wide accessible design system in TypeScript and Tailwind CSS, reducing average feature UI development turnaround from 8 days to 2 days across 6 product teams.',
        explanation: 'Demonstrates cross-team developer velocity improvement and standardized engineering rigor.'
      },
      {
        title: 'State Architecture & Client Memory',
        formula: 'Re-architected client-side cache and server sync with TanStack Query and Zustand, eliminating 45% of redundant API calls and cutting client memory consumption by 35MB.',
        explanation: 'Quantifies reduced network overhead and client-side efficiency gains.'
      }
    ],
    commonMistakes: [
      'Listing UI libraries without mentioning responsive design, cross-browser support, or WCAG accessibility.',
      'Omitting load-time and runtime performance metrics (LCP, INP, bundle sizes, frame rates).',
      'Leaving out automated component and end-to-end testing (Jest, Playwright, Cypress).'
    ]
  },

  'data-analyst': {
    slug: 'data-analyst',
    roleTitle: 'Data Analyst & Business Intelligence Specialist',
    shortTitle: 'Data Analyst',
    seoTitle: 'Essential ATS Keywords for Data Analysts (2026 Checklist & Guide)',
    metaDescription: 'Must-have ATS keywords, SQL querying techniques, BI dashboarding tools, and X-Y-Z-style formulas for Data Analysts and BI Engineers.',
    overview: 'Data analyst job descriptions may ask for SQL, business intelligence tools, statistical analysis, and decision-support experience. Tailor this checklist to the specific role.',
    starterTemplateKey: 'ai_ml_engineer',
        recruiterScreeningChecklist: [
    "Does the resume demonstrate advanced SQL (window functions, CTEs, complex joins) and BI dashboard adoption (Tableau, Power BI)?",
    "Are analytical findings tied directly to business decision-making and operational cost savings or revenue generation?",
    "Is there evidence of statistical analysis, cohort analysis, and cross-departmental stakeholder reporting?"
],
    atsFormattingAdvice: "Do not rely on a chart or screenshot alone to explain a project result. Describe your method and any verified findings in text, and check that the exported PDF contains selectable text.",
categories: [
      {
        categoryName: 'Querying & Data Manipulation',
        description: 'Languages used for extracting, joining, and transforming data.',
        keywords: ['SQL', 'PostgreSQL', 'Python', 'Pandas', 'R', 'DuckDB', 'Data Cleaning', 'Data Normalization']
      },
      {
        categoryName: 'Business Intelligence & Dashboards',
        description: 'Visualization and reporting suites for stakeholders.',
        keywords: ['Tableau', 'Power BI', 'Looker', 'Metabase', 'Dashboard Design', 'Executive Reporting', 'KPI Tracking']
      },
      {
        categoryName: 'Data Warehousing & Modeling',
        description: 'Modern data stack and cloud analytical storage.',
        keywords: ['Snowflake', 'BigQuery', 'dbt', 'Amazon Redshift', 'Star Schema', 'ETL Pipelines', 'Data Modeling']
      },
      {
        categoryName: 'Statistical & Business Analysis',
        description: 'Hypothesis testing, business metrics, and commercial insights.',
        keywords: ['A/B Testing', 'Cohort Analysis', 'Customer Lifetime Value (LTV)', 'Churn Analysis', 'Statistical Modeling', 'Predictive Analytics']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Revenue Analytics & Churn Discovery',
        formula: 'Designed automated customer cohort retention model in SQL and Tableau, uncovering a 14% onboarding drop-off and steering product fixes that recovered $280,000 in ARR.',
        explanation: 'Connects data analysis directly to discovered bottlenecks and dollar revenue recovery.'
      },
      {
        title: 'Warehouse Modeling & Query Optimization',
        formula: 'Rebuilt core reporting dbt models on Snowflake, cutting daily ETL runtime from 4.5 hours to 35 minutes and reducing monthly cloud compute credits by $4,200.',
        explanation: 'Highlights pipeline optimization paired with recurring cloud infrastructure savings.'
      },
      {
        title: 'Executive KPI Dashboard Automation',
        formula: 'Developed unified executive KPI dashboard in Power BI tracking 18 business metrics, eliminating 12 hours of weekly manual reporting across 5 department heads.',
        explanation: 'Demonstrates tangible time-saving automation and cross-departmental utility.'
      }
    ],
    commonMistakes: [
      'Listing basic tools like Excel without demonstrating advanced SQL, Python, or automated data modeling.',
      'Failing to link insights to business outcomes (e.g. revenue, cost savings, hours saved).',
      'Describing reports produced instead of business decisions influenced by the data.'
    ]
  },

  'cybersecurity-analyst': {
    slug: 'cybersecurity-analyst',
    roleTitle: 'Cybersecurity Analyst & InfoSec Engineer',
    shortTitle: 'Cybersecurity',
    seoTitle: 'Top ATS Keywords for Cybersecurity Analysts (2026 Checklist)',
    metaDescription: 'Essential ATS keywords, SIEM tools, vulnerability assessment, compliance frameworks, and X-Y-Z-style formulas for Cybersecurity Analysts.',
    overview: 'Security resumes need to highlight threat hunting, incident response, SIEM telemetry, vulnerability management, zero trust architecture, and compliance standards (SOC 2, ISO 27001).',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Does the resume highlight hands-on incident response, SIEM monitoring (Splunk, Sentinel), and threat hunting capabilities?",
    "Are industry compliance frameworks (SOC 2, ISO 27001, NIST, HIPAA) and vulnerability assessments (OWASP) detailed?",
    "Are recognized industry certifications (CISSP, CEH, CompTIA Security+) clearly formatted in the education or certifications section?"
],
    atsFormattingAdvice: "Security resumes often feature acronym-heavy certifications. Ensure you write both the acronym and the full name at least once (e.g., \"Certified Information Systems Security Professional (CISSP)\") so legacy search filters match both queries.",
categories: [
      {
        categoryName: 'Threat Detection & SIEM',
        description: 'Monitoring, log correlation, and real-time incident alerting.',
        keywords: ['SIEM', 'Splunk', 'CrowdStrike', 'EDR', 'Threat Hunting', 'Log Analysis', 'Incident Response', 'SOC Operations']
      },
      {
        categoryName: 'Vulnerability Assessment & Pen Testing',
        description: 'Active auditing, penetration testing, and patch management.',
        keywords: ['Vulnerability Assessment', 'Nessus', 'Wireshark', 'Burp Suite', 'Metasploit', 'Penetration Testing', 'CVE Remediation']
      },
      {
        categoryName: 'Cloud & Network Security',
        description: 'Defensive architecture across cloud and hybrid infrastructure.',
        keywords: ['Zero Trust', 'Firewalls', 'AWS IAM', 'Network Segmentation', 'VPN', 'TLS/SSL', 'Endpoint Security']
      },
      {
        categoryName: 'Compliance & Governance',
        description: 'Regulatory compliance and security governance frameworks.',
        keywords: ['SOC 2', 'ISO 27001', 'NIST Framework', 'GDPR', 'HIPAA', 'Risk Assessment', 'Security Auditing']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Incident Detection & Mean Time to Respond (MTTR)',
        formula: 'Configured automated Splunk SIEM correlation rules and CrowdStrike Falcon playbooks, reducing Mean Time to Detect (MTTD) by 64% and MTTR from 3 hours to 18 minutes.',
        explanation: 'Quantifies operational security readiness and response time improvement.'
      },
      {
        title: 'Vulnerability Remediation & CVE Elimination',
        formula: 'Audited 240+ production cloud instances using Nessus and AWS Inspector, remediating 48 critical CVE vulnerabilities and raising audit compliance from 78% to 99.4%.',
        explanation: 'Provides concrete cluster scale, vulnerability counts, and compliance benchmarks.'
      },
      {
        title: 'SOC 2 Type II Certification Leadership',
        formula: 'Spearheaded technical controls implementation across AWS IAM, encryption at rest, and audit logs, securing SOC 2 Type II certification with zero audit exceptions.',
        explanation: 'Validates enterprise compliance leadership and institutional trust.'
      }
    ],
    commonMistakes: [
      'Listing security certifications (CISSP, CEH, CompTIA) without showing hands-on triage experience.',
      'Omitting response metrics like Mean Time to Detect (MTTD) or Mean Time to Remediate (MTTR).',
      'Failing to mention specific SIEM, EDR, and vulnerability assessment tools used.'
    ]
  },

  'cloud-architect': {
    slug: 'cloud-architect',
    roleTitle: 'Cloud Solutions Architect',
    shortTitle: 'Cloud Architect',
    seoTitle: 'Essential ATS Keywords for Cloud Solutions Architects (2026)',
    metaDescription: 'Target ATS keywords, cloud infrastructure design, multi-region high availability, cost FinOps, and X-Y-Z-style formulas for Cloud Architects.',
    overview: 'Cloud architecture job descriptions may include AWS, Azure, or GCP, high availability, infrastructure as code, and FinOps. Check the target role for the platforms and responsibilities it actually names.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Does the candidate demonstrate enterprise cloud migration, multi-region failover, and high-availability architecture design?",
    "Are cloud governance, IAM zero-trust security policies, and FinOps cloud spend optimizations quantified with concrete dollar figures?",
    "Does the stack reflect major hyperscalers (AWS, Azure, GCP) alongside container ecosystems and infrastructure automation?"
],
    atsFormattingAdvice: "If an architecture diagram contains important information, summarize the design in text as well. Describe relevant components, trade-offs, and verified availability or scale results in clear bullets.",
categories: [
      {
        categoryName: 'Cloud Infrastructure & Compute',
        description: 'Hyperscale platforms and managed compute services.',
        keywords: ['AWS', 'Google Cloud', 'Azure', 'EC2', 'Lambda', 'ECS', 'EKS', 'CloudFormation']
      },
      {
        categoryName: 'Architecture, HA & Resiliency',
        description: 'Scalable multi-region topology and fault-tolerant architectures.',
        keywords: ['High Availability (HA)', 'Disaster Recovery (DR)', 'Multi-Region Architecture', 'Load Balancing', 'Microservices', 'Zero-Downtime Migration']
      },
      {
        categoryName: 'Infrastructure as Code (IaC) & DevOps',
        description: 'Declarative automation and configuration orchestration.',
        keywords: ['Terraform', 'Kubernetes', 'Docker', 'CI/CD Pipelines', 'Helm', 'GitOps', 'Ansible']
      },
      {
        categoryName: 'Cloud Security & FinOps',
        description: 'Cost governance, IAM access controls, and compliance.',
        keywords: ['FinOps', 'AWS Cost Explorer', 'Cloud Cost Optimization', 'AWS IAM', 'KMS Encryption', 'VPC Peering', 'Compliance']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Multi-Region Migration & Cloud Cost Reduction',
        formula: 'Designed multi-region active-passive AWS architecture across us-east-1 and eu-west-1, ensuring 99.99% uptime while slashing monthly cloud compute spend by $34,000.',
        explanation: 'Highlights both high availability SLA achievement and significant recurring dollar savings.'
      },
      {
        title: 'Infrastructure as Code & Automated Provisioning',
        formula: 'Architected modular Terraform repository standardizing 60+ microservice environments, dropping environment provisioning lead time from 14 days to 25 minutes.',
        explanation: 'Demonstrates declarative automation and organizational developer velocity.'
      },
      {
        title: 'Zero-Downtime Database & Storage Re-platforming',
        formula: 'Executed zero-downtime migration of 18TB data cluster to Amazon Aurora PostgreSQL, maintaining sub-10ms query latency throughout peak traffic seasons.',
        explanation: 'Proves technical competency with large-scale data migrations under live traffic.'
      }
    ],
    commonMistakes: [
      'Listing certifications (AWS Solution Architect Professional) without real architectural blueprints.',
      'Omitting concrete dollar amounts saved through FinOps and cloud cost governance.',
      'Failing to detail disaster recovery (RPO and RTO) benchmarks.'
    ]
  },

  'qa-automation-engineer': {
    slug: 'qa-automation-engineer',
    roleTitle: 'QA Automation Engineer & SDET',
    shortTitle: 'QA / SDET',
    seoTitle: 'Top ATS Keywords for QA Automation Engineers & SDETs (2026)',
    metaDescription: 'Target ATS keywords, automated test frameworks, CI/CD pipeline integration, API testing, and X-Y-Z-style formulas for QA Engineers and SDETs.',
    overview: 'QA and SDET resumes must demonstrate automated test suite development (Playwright, Selenium, Cypress), API testing, load testing, CI/CD test gates, and bug escape reduction.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Did the candidate build and maintain automated test frameworks from scratch (Selenium, Cypress, Playwright) or only execute manual test cases?",
    "Are test coverage improvements (% increase in regression coverage) and release cycle acceleration clearly quantified?",
    "Is there evidence of integrating automated testing into CI/CD pipelines (GitHub Actions, Jenkins) and performance/load testing (JMeter, k6)?"
],
    atsFormattingAdvice: "Do not separate manual testing and automated testing into complex dual-column tables. Outline testing automation frameworks in standard bullet points detailing the number of test suites automated and bug escape rates reduced.",
categories: [
      {
        categoryName: 'Test Automation Frameworks',
        description: 'End-to-end and integration automation runtimes.',
        keywords: ['Playwright', 'Selenium', 'Cypress', 'Appium', 'TestNG', 'JUnit', 'PyTest', 'Cucumber']
      },
      {
        categoryName: 'API & Performance Testing',
        description: 'Backend contract verification, load testing, and mocking.',
        keywords: ['REST APIs', 'Postman', 'JMeter', 'k6', 'Gatling', 'API Automation', 'Mocking']
      },
      {
        categoryName: 'Languages & Execution Runtimes',
        description: 'Languages used to write robust test scripts.',
        keywords: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'Bash', 'Git']
      },
      {
        categoryName: 'CI/CD & Quality Metrics',
        description: 'Automated test runners and bug prevention pipelines.',
        keywords: ['CI/CD Pipelines', 'GitHub Actions', 'Jenkins', 'Docker', 'Test Coverage', 'Regression Testing', 'Bug Tracking (Jira)']
      }
    ],
    googleXyzExamples: [
      {
        title: 'End-to-End Suite & Regression Runtime Reduction',
        formula: 'Engineered parallelized Playwright and TypeScript test suite running in GitHub Actions, slashing end-to-end regression execution time from 95 minutes to 11 minutes.',
        explanation: 'Drastically improves engineering deployment cycle velocity.'
      },
      {
        title: 'Production Bug Reduction & Test Coverage',
        formula: 'Expanded automated API and UI test coverage from 34% to 88% across 12 services, driving a 65% decrease in customer-reported production bug incidents.',
        explanation: 'Demonstrates direct impact on software quality and customer satisfaction.'
      },
      {
        title: 'Performance & Load Testing Benchmark',
        formula: 'Authored k6 load testing scripts simulating 50,000 concurrent user sessions, identifying 3 critical database connection leaks prior to Black Friday release.',
        explanation: 'Validates proactive risk mitigation and high-scale stress testing.'
      }
    ],
    commonMistakes: [
      'Focusing exclusively on manual testing when the market demands automated frameworks.',
      'Omitting test run execution times, parallelization, and CI/CD gate automation.',
      'Failing to quantify defect escape reduction or test coverage percentage improvements.'
    ]
  },

  'mobile-developer': {
    slug: 'mobile-developer',
    roleTitle: 'Mobile Application Developer (iOS & Android)',
    shortTitle: 'Mobile Dev',
    seoTitle: 'Essential ATS Keywords for Mobile Developers (iOS & Android 2026)',
    metaDescription: 'Target ATS keywords, Swift, Kotlin, React Native, App Store guidelines, and X-Y-Z-style resume bullet examples for iOS and Android Developers.',
    overview: 'Mobile developer job descriptions may mention Swift or Kotlin, cross-platform frameworks, offline behavior, and app performance. Use current role postings to choose relevant terms.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Does the resume clearly indicate native (Swift/iOS, Kotlin/Android) or cross-platform (Flutter, React Native) production mastery?",
    "Are app store metrics (downloads, active users, crash-free session rates, App Store ratings) quantified?",
    "Is there evidence of offline-first architectures, memory profiling, and push notification delivery systems?"
],
    atsFormattingAdvice: "List app links as readable text and describe what you built. If you include store badges or screenshots, make sure they do not replace important project details or contact information.",
categories: [
      {
        categoryName: 'Native Platforms & Languages',
        description: 'Native mobile languages and platform development kits.',
        keywords: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'Objective-C', 'Java', 'Xcode', 'Android Studio']
      },
      {
        categoryName: 'Cross-Platform Frameworks',
        description: 'Multi-platform shared codebases and component trees.',
        keywords: ['React Native', 'Flutter', 'Dart', 'TypeScript', 'Expo', 'Mobile Architecture']
      },
      {
        categoryName: 'App Architecture & Offline State',
        description: 'Architectural patterns, local persistence, and background sync.',
        keywords: ['MVVM', 'Clean Architecture', 'CoreData', 'Room Database', 'SQLite', 'REST APIs', 'WebSockets', 'GraphQL']
      },
      {
        categoryName: 'Distribution, CI/CD & Performance',
        description: 'App store releases, test distributions, and crash metrics.',
        keywords: ['App Store Connect', 'Google Play Console', 'Fastlane', 'Firebase Crashlytics', 'App Performance', 'Memory Leak Profiling']
      }
    ],
    googleXyzExamples: [
      {
        title: 'App Store Rating & Crash-Free Users',
        formula: 'Refactored networking and memory caching layers in Swift 6, increasing crash-free user sessions from 97.8% to 99.92% and elevating App Store rating from 3.7 to 4.8 stars.',
        explanation: 'Combines technical stability benchmarks with customer review impact.'
      },
      {
        title: 'Cross-Platform App Launch & User Base',
        formula: 'Architected greenfield React Native and TypeScript application with offline SQLite sync, scaling to 120,000 monthly active users (MAU) within 6 months of store release.',
        explanation: 'Demonstrates full product lifecycle ownership from code to market adoption.'
      },
      {
        title: 'Automated Build Pipelines & Fastlane',
        formula: 'Automated iOS and Android build pipelines using Fastlane and GitHub Actions, cutting binary release delivery cycles from 6 hours to 22 minutes.',
        explanation: 'Quantifies mobile release automation and developer productivity gains.'
      }
    ],
    commonMistakes: [
      'Listing only UI features without mentioning offline persistence, background workers, or state management.',
      'Failing to report crash-free session rates and app bundle size optimizations.',
      'Omitting familiarity with App Store Connect and Google Play release management.'
    ]
  },

  'ui-ux-designer': {
    slug: 'ui-ux-designer',
    roleTitle: 'Product Designer & UI/UX Specialist',
    shortTitle: 'UI/UX Designer',
    seoTitle: 'Top ATS Keywords for UI/UX & Product Designers (2026 Checklist)',
    metaDescription: 'Target ATS keywords, design systems, user research, wireframing, Figma components, and X-Y-Z-style formulas for UI/UX and Product Designers.',
    overview: 'UI/UX and product design roles may ask for design systems, user research, prototyping, interaction design, usability testing, and product outcomes. Use the target posting to select relevant terms.',
    starterTemplateKey: 'product_manager',
        recruiterScreeningChecklist: [
    "Does the resume highlight user research, usability testing methodologies, and design system creation in Figma?",
    "Are design decisions tied to measurable product impact (conversion rate lift, task completion time reduction, drop-off reduction)?",
    "Is there evidence of close collaboration with software engineers to inspect implementation fidelity and design tokens?"
],
    atsFormattingAdvice: "Keep essential skills, experience, and portfolio links available as readable text. A visually complex layout can make details harder to inspect; check the PDF’s text and reading order after export.",
categories: [
      {
        categoryName: 'Design Tools & Prototyping',
        description: 'Industry-standard design suites and interactive prototyping.',
        keywords: ['Figma', 'Design Systems', 'Prototyping', 'Wireframing', 'Auto-Layout', 'Component Libraries', 'Figma Variables']
      },
      {
        categoryName: 'User Research & Testing',
        description: 'Customer discovery, qualitative studies, and validation.',
        keywords: ['User Research', 'Usability Testing', 'User Interviews', 'Persona Development', 'Card Sorting', 'Journey Mapping', 'Information Architecture']
      },
      {
        categoryName: 'Interaction & Accessibility',
        description: 'Micro-interactions, motion design, and inclusive standards.',
        keywords: ['Interaction Design', 'Accessibility (WCAG 2.1)', 'Responsive Design', 'Design Tokens', 'Design Handoff', 'Design QA']
      },
      {
        categoryName: 'Product & Business Alignment',
        description: 'Connecting user experience directly to growth metrics.',
        keywords: ['Conversion Rate Optimization', 'A/B Testing', 'Product Strategy', 'Mixpanel', 'Heuristic Evaluation', 'Stakeholder Presentations']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Checkout Redesign & Checkout Conversion Rate',
        formula: 'Redesigned mobile checkout flow based on 25 moderated usability sessions, reducing step drop-off by 34% and increasing completed purchase conversion by 21%.',
        explanation: 'Ties qualitative user research directly to measured e-commerce sales conversion.'
      },
      {
        title: 'Multi-Brand Design System Architecture',
        formula: 'Created scalable multi-brand design system in Figma with 180+ tokenized accessible components, accelerating frontend sprint velocity by 40% across 4 squads.',
        explanation: 'Demonstrates enterprise component scalability and engineering synergy.'
      },
      {
        title: 'Enterprise SaaS Information Architecture',
        formula: 'Overhauled information architecture for analytics dashboard, reducing average customer time-on-task from 6.4 minutes to 1.8 minutes across 5,000 monthly users.',
        explanation: 'Quantifies usability and task completion speedup.'
      }
    ],
    commonMistakes: [
      'Focusing purely on aesthetic mockups without mentioning user research or usability testing.',
      'Failing to link design decisions to business metrics (retention, conversion rate, task completion time).',
      'Missing accessible design standards (WCAG color contrast, screen reader compatibility).'
    ]
  },

  'engineering-manager': {
    slug: 'engineering-manager',
    roleTitle: 'Engineering Manager & Tech Lead',
    shortTitle: 'Engineering Mgr',
    seoTitle: 'Essential ATS Keywords for Engineering Managers (2026 Guide)',
    metaDescription: 'Target ATS keywords, sprint delivery metrics, engineering headcount growth, system architecture, and X-Y-Z-style formulas for Engineering Managers.',
    overview: 'Engineering leadership resumes must prove people management (1:1s, performance reviews), technical architecture oversight, recruitment, and delivery velocity metrics (DORA).',
    starterTemplateKey: 'product_manager',
        recruiterScreeningChecklist: [
    "Does the resume detail engineering headcount growth, team retention, performance coaching, and promotion tracking?",
    "Are delivery metrics (sprint velocity, on-time project shipping, technical debt reduction) clearly outlined?",
    "Is there a track record of architectural stewardship alongside executive engineering stakeholder management?"
],
    atsFormattingAdvice: "Avoid vague management language. Where accurate, explain your team scope, budget responsibility, delivery work, or operational results with concrete details.",
categories: [
      {
        categoryName: 'Leadership & People Management',
        description: 'Team development, performance management, and career ladders.',
        keywords: ['People Management', '1:1 Coaching', 'Performance Reviews', 'Engineering Culture', 'Career Progression Frameworks', 'Mentorship']
      },
      {
        categoryName: 'Hiring & Headcount Growth',
        description: 'Talent acquisition, technical interviews, and team scaling.',
        keywords: ['Technical Recruiting', 'Interview Process Design', 'Headcount Planning', 'Onboarding Optimization', 'Team Scaling', 'DE&I']
      },
      {
        categoryName: 'Delivery Velocity & Agile',
        description: 'Agile execution and modern operational engineering metrics.',
        keywords: ['DORA Metrics', 'Sprint Planning', 'Agile / Scrum', 'Roadmap Execution', 'Incident Retrospectives', 'Cross-Functional Alignment']
      },
      {
        categoryName: 'Technical Strategy & Architecture',
        description: 'High-level architectural governance and technical debt control.',
        keywords: ['System Architecture', 'Technical Debt Reduction', 'Microservices', 'High Availability', 'Cloud Infrastructure', 'Budget Governance']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Team Scaling & Retention',
        formula: 'Grew distributed engineering team from 8 to 26 engineers across 3 squads with 96% annual talent retention, while establishing structured leveling and rubric frameworks.',
        explanation: 'Validates hiring capability, organizational structure, and team stability.'
      },
      {
        title: 'DORA Metrics & Deployment Cadence',
        formula: 'Instituted CI/CD automation and trunk-based development, raising team DORA deployment frequency from monthly to 3x weekly and reducing change failure rate from 18% to 2.8%.',
        explanation: 'Quantifies software delivery velocity and reliability engineering.'
      },
      {
        title: 'Multi-Squad Roadmap Delivery',
        formula: 'Directed technical roadmap across 4 cross-functional squads, delivering enterprise multi-region platform migration on time and under budget by $120,000.',
        explanation: 'Demonstrates executive roadmap reliability and fiscal stewardship.'
      }
    ],
    commonMistakes: [
      'Writing like an individual contributor instead of highlighting people management and team coaching.',
      'Omitting team retention, hiring numbers, and organizational growth metrics.',
      'Failing to mention operational delivery benchmarks (DORA metrics, sprint completion rates).'
    ]
  },

  'scrum-master': {
    slug: 'scrum-master',
    roleTitle: 'Scrum Master & Agile Coach',
    shortTitle: 'Scrum Master',
    seoTitle: 'Top ATS Keywords for Scrum Masters & Agile Coaches (2026 Checklist)',
    metaDescription: 'Must-have ATS keywords, Agile ceremonies, Jira administration, sprint velocity metrics, and X-Y-Z-style formulas for Scrum Masters.',
    overview: 'Scrum Master roles may mention Agile frameworks, facilitation, backlog work, delivery metrics, and impediment resolution. Compare these terms with the target role and describe your own scope.',
    starterTemplateKey: 'product_manager',
        recruiterScreeningChecklist: [
    "Does the candidate hold recognized certifications (PSM, CSM, SAFe) and facilitate multi-team agile ceremonies?",
    "Are agile maturity metrics (velocity stability, cycle time reduction, dependency resolution) quantified?",
    "Is there demonstrated experience removing cross-functional blockers and mentoring product owners and development teams?"
],
    atsFormattingAdvice: "Describe your contribution to planning, reviews, retrospectives, or blocker resolution with specific context. Use verified examples rather than assuming a particular parser rewards a certain phrase.",
categories: [
      {
        categoryName: 'Agile Frameworks & Methodologies',
        description: 'Core agile practices and scaling frameworks.',
        keywords: ['Scrum', 'Kanban', 'SAFe (Scaled Agile)', 'Lean', 'Sprint Planning', 'Daily Standups', 'Sprint Retrospectives', 'Sprint Demos']
      },
      {
        categoryName: 'Metrics, Velocity & Forecasting',
        description: 'Quantitative delivery tracking and team predictability.',
        keywords: ['Sprint Velocity', 'Burndown Charts', 'Cycle Time', 'Lead Time', 'Capacity Planning', 'Flow Efficiency', 'Predictability']
      },
      {
        categoryName: 'Tools & Workflow Administration',
        description: 'Project tracking software and board configuration.',
        keywords: ['Jira Software', 'Confluence', 'Miro', 'Azure DevOps', 'Trello', 'Workflow Automation', 'Backlog Refinement']
      },
      {
        categoryName: 'Coaching & Facilitation',
        description: 'Team facilitation, conflict resolution, and cross-team alignment.',
        keywords: ['Agile Coaching', 'Impediment Removal', 'Continuous Improvement', 'Cross-Functional Collaboration', 'Stakeholder Communication']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Sprint Predictability & Velocity Improvement',
        formula: 'Facilitated Agile ceremonies and capacity planning across 2 product squads, increasing sprint commitment-to-delivery predictability from 62% to 91% over 6 sprints.',
        explanation: 'Quantifies reliable delivery and sprint predictability improvement.'
      },
      {
        title: 'Cycle Time Reduction & Impediment Removal',
        formula: 'Optimized Jira workflow and introduced WIP limits in Kanban boards, slashing average ticket cycle time from 14.5 days to 4.2 days across 18 engineers.',
        explanation: 'Demonstrates tangible workflow optimization and bottleneck removal.'
      },
      {
        title: 'Agile Transformation & SAFe Adoption',
        formula: 'Led company-wide SAFe Agile transition for 65 team members, standardizing release train schedules and reducing inter-team dependency delays by 48%.',
        explanation: 'Validates large-scale enterprise organizational change management.'
      }
    ],
    commonMistakes: [
      'Describing standard meetings ("ran standup every day") instead of measurable team delivery improvements.',
      'Omitting concrete agile metrics (cycle time, velocity predictability, lead time).',
      'Failing to mention Jira workflow administration and impediment resolution.'
    ]
  },

  'systems-administrator': {
    slug: 'systems-administrator',
    roleTitle: 'Systems Administrator & Linux SRE',
    shortTitle: 'SysAdmin',
    seoTitle: 'Essential ATS Keywords for Systems Administrators & Linux Admins (2026)',
    metaDescription: 'Target ATS keywords, Linux server administration, Bash scripting, virtualization, backup strategies, and X-Y-Z-style formulas for SysAdmins.',
    overview: 'SysAdmin resumes need to highlight Linux/Windows server administration, virtualization (VMware, Proxmox), automated scripting (Bash, Python), backup/restore DR, and server uptime.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Does the resume cover Linux/Windows server administration, active directory management, and virtualization (VMware, Hyper-V)?",
    "Are backup/disaster recovery drills, automated patching, and security compliance audits documented?",
    "Is there evidence of bash/PowerShell scripting to automate routine administration and resolve helpdesk escalations?"
],
    atsFormattingAdvice: "Avoid listing hardware specifications or vendor product numbers unless requested in the JD. Focus your bullets on server uptime percentages, fleet sizes managed, and routine task automation.",
categories: [
      {
        categoryName: 'Operating Systems & Administration',
        description: 'Server platforms and kernel-level administration.',
        keywords: ['Linux (RHEL, Ubuntu)', 'Windows Server', 'Active Directory', 'LDAP', 'DNS/DHCP', 'SSH', 'Patch Management']
      },
      {
        categoryName: 'Virtualization & Storage',
        description: 'Hypervisors, network-attached storage, and clustering.',
        keywords: ['VMware vSphere', 'Proxmox', 'SAN/NAS', 'NFS', 'RAID Configuration', 'Hyper-V', 'Virtual Machines']
      },
      {
        categoryName: 'Scripting & Automation',
        description: 'Command-line scripting and automated configurations.',
        keywords: ['Bash Scripting', 'Python', 'PowerShell', 'Ansible', 'Cron Jobs', 'Configuration Management', 'Git']
      },
      {
        categoryName: 'Backups, Networking & Monitoring',
        description: 'High-availability infrastructure, disaster recovery, and alerting.',
        keywords: ['Veeam Backup', 'Disaster Recovery (DR)', 'Firewalls (iptables)', 'VLANs', 'Nagios', 'Zabbix', 'Prometheus', 'Uptime Maintenance']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Server Virtualization & Hardware Consolidation',
        formula: 'Consolidated 75 legacy bare-metal physical servers onto redundant VMware vSphere ESXi clusters, cutting monthly data center power and hardware costs by 42%.',
        explanation: 'Demonstrates infrastructure modernization with tangible operational cost reductions.'
      },
      {
        title: 'Automated Patch Management & Scripting',
        formula: 'Engineered automated Ansible playbooks for scheduled kernel patching across 180+ Linux instances, reducing monthly downtime maintenance windows from 8 hours to 20 minutes.',
        explanation: 'Quantifies time-saving automation and reliability enhancements.'
      },
      {
        title: 'Disaster Recovery & Uptime Reliability',
        formula: 'Restructured enterprise offsite Veeam replication strategy and verified quarterly recovery drills, achieving 99.98% fleet uptime with a tested 15-minute RTO benchmark.',
        explanation: 'Proves readiness with real RTO/RPO disaster recovery metrics.'
      }
    ],
    commonMistakes: [
      'Listing routine manual tasks ("fixed printer and rebooted servers") rather than automated systems engineering.',
      'Omitting server fleet sizes (e.g. 50+ VMs, 200+ servers, multi-datacenter).',
      'Failing to mention backup verification and recovery time objectives (RTO/RPO).'
    ]
  },

  'business-analyst': {
    slug: 'business-analyst',
    roleTitle: 'Technical Business Analyst',
    shortTitle: 'Business Analyst',
    seoTitle: 'Top ATS Keywords for Technical Business Analysts (2026 Checklist)',
    metaDescription: 'Target ATS keywords, requirements gathering, BRD/FRD documentation, SQL querying, user stories, and X-Y-Z-style formulas for Business Analysts.',
    overview: 'Business analyst roles may include requirements documentation, user stories, stakeholder collaboration, SQL validation, and process modeling. Compare this list with the specific posting.',
    starterTemplateKey: 'product_manager',
        recruiterScreeningChecklist: [
    "Does the candidate bridge business requirements into actionable functional specifications, user stories, and acceptance criteria?",
    "Are process optimization outcomes (cost reductions, cycle time savings, error reduction) quantified?",
    "Does the stack reflect requirements management tools (Jira, Confluence) alongside data query tools (SQL, Excel, Visio)?"
],
    atsFormattingAdvice: "Summarize important process diagrams in text, including your role, the change, and any verified result. This keeps the project understandable when a diagram is not visible or cannot be inspected.",
categories: [
      {
        categoryName: 'Requirements & Documentation',
        description: 'Translating business objectives into technical specifications.',
        keywords: ['BRD (Business Requirements Document)', 'FRD (Functional Requirements)', 'User Stories', 'Acceptance Criteria', 'Gap Analysis', 'Use Cases']
      },
      {
        categoryName: 'Process Modeling & Architecture',
        description: 'Visual process maps and technical workflows.',
        keywords: ['BPMN 2.0', 'Process Mapping', 'Workflow Diagrams', 'Lucidchart', 'Visio', 'Data Flow Diagrams (DFD)']
      },
      {
        categoryName: 'Data Validation & Tools',
        description: 'Verifying data accuracy and testing business logic.',
        keywords: ['SQL', 'Jira Software', 'Confluence', 'User Acceptance Testing (UAT)', 'Excel Advanced (VLOOKUP, Pivot)', 'Tableau']
      },
      {
        categoryName: 'Stakeholder & Project Management',
        description: 'Bridging technical engineering teams with business leaders.',
        keywords: ['Stakeholder Management', 'Scrum / Agile', 'Cross-Functional Alignment', 'Cost-Benefit Analysis', 'Change Management']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Process Automation & Operational Cost Savings',
        formula: 'Mapped end-to-end claims handling process in BPMN and specified automated rules engine, reducing manual document review time by 52% and saving $140,000 annually.',
        explanation: 'Connects process analysis directly to operational efficiency and recurring savings.'
      },
      {
        title: 'ERP Integration & UAT Coordination',
        formula: 'Authored 120+ user stories with strict acceptance criteria and directed UAT testing across 60 business users, launching SAP ERP module 3 weeks ahead of schedule.',
        explanation: 'Validates thorough documentation, cross-functional testing, and on-time delivery.'
      },
      {
        title: 'Data-Driven Feature Scoping & SQL Validation',
        formula: 'Executed SQL queries against production database to validate customer transaction frequency, scoping MVP requirements that boosted feature adoption by 38%.',
        explanation: 'Demonstrates technical data analysis backing functional product scoping.'
      }
    ],
    commonMistakes: [
      'Using passive phrasing like "attended meetings and took notes" instead of "elicited requirements and authored BRDs".',
      'Leaving out technical tools like SQL, Jira, and BPMN process modeling.',
      'Failing to link requirements analysis to measurable business outcomes or cost savings.'
    ]
  },

  'financial-analyst': {
    slug: 'financial-analyst',
    roleTitle: 'Financial Analyst & FP&A Lead',
    shortTitle: 'Financial Analyst',
    seoTitle: 'Essential ATS Keywords for Financial Analysts & FP&A (2026 Checklist)',
    metaDescription: 'Target ATS keywords, financial modeling, DCF valuations, budget forecasting, variance analysis, and X-Y-Z-style formulas for Financial Analysts.',
    overview: 'Finance resumes must highlight three-statement financial modeling, variance analysis, budget forecasting, SaaS unit economics, ERP systems (NetSuite, SAP), and EBITDA impact.',
    starterTemplateKey: 'finance_ops',
        recruiterScreeningChecklist: [
    "Does the resume demonstrate advanced financial modeling (DCF, LBO, 3-statement models), variance analysis, and budgeting?",
    "Are financial recommendations tied to measurable cost reductions, capital allocation, or EBITDA improvements?",
    "Is proficiency in ERP and reporting software (SAP, Oracle, Bloomberg Terminal, advanced Excel) explicitly highlighted?"
],
    atsFormattingAdvice: "Use concise bullets to explain models, forecasts, reporting, and verified outcomes. If you use tables, inspect the exported PDF text and reading order rather than assuming a parser will interpret it correctly.",
categories: [
      {
        categoryName: 'Financial Modeling & Valuation',
        description: 'Quantitative forecasting, valuation models, and balance sheet modeling.',
        keywords: ['Financial Modeling', 'DCF Valuation', 'Three-Statement Models', 'LBO Models', 'Sensitivity Analysis', 'Scenario Planning']
      },
      {
        categoryName: 'FP&A & Corporate Finance',
        description: 'Budgeting, cost variance analysis, and margin improvement.',
        keywords: ['FP&A', 'Budget Forecasting', 'Variance Analysis', 'P&L Management', 'EBITDA Optimization', 'Capital Allocation', 'Cash Flow Analysis']
      },
      {
        categoryName: 'Business Metrics & Unit Economics',
        description: 'SaaS metrics and commercial profitability indicators.',
        keywords: ['SaaS Metrics (CAC, LTV, ARR)', 'Gross Margins', 'Revenue Forecasting', 'Unit Economics', 'Cost-Benefit Analysis', 'ROI Tracking']
      },
      {
        categoryName: 'Software, ERP & Data Analysis',
        description: 'Accounting software, data querying, and reporting suites.',
        keywords: ['Excel (Advanced VBA, Power Query)', 'NetSuite', 'SAP', 'SQL', 'Power BI', 'Adaptive Insights', 'Board Presentations']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Annual Operating Budget & Forecast Accuracy',
        formula: 'Constructed dynamic 3-statement operating model forecasting $45M in annual expenses, achieving 98.4% historical forecast accuracy across 4 consecutive quarters.',
        explanation: 'Quantifies fiscal scale and exceptional forecasting precision.'
      },
      {
        title: 'Vendor Contract Audit & EBITDA Expansion',
        formula: 'Conducted comprehensive SaaS and vendor spending variance analysis, identifying redundant software licenses and securing $1.2M in recurring EBITDA savings.',
        explanation: 'Directly demonstrates bottom-line profit improvement and cost discipline.'
      },
      {
        title: 'Unit Economics & Customer Acquisition Efficiency',
        formula: 'Modeled customer acquisition cost (CAC) and lifetime value (LTV) by marketing channel, reallocating $600,000 in ad spend to accelerate ARR growth by 26%.',
        explanation: 'Highlights data-driven capital reallocation resulting in measurable top-line acceleration.'
      }
    ],
    commonMistakes: [
      'Listing basic duties like "reviewed monthly expenses" instead of "conducted variance analysis and optimized EBITDA".',
      'Leaving out dollar figures, budget sizes, and percentage accuracy metrics.',
      'Failing to mention advanced modeling techniques (scenario analysis, DCF, unit economics).'
    ]
  },

  'blockchain-developer': {
    slug: 'blockchain-developer',
    roleTitle: 'Web3 & Blockchain Developer',
    shortTitle: 'Web3 / Blockchain',
    seoTitle: 'Top ATS Keywords for Web3 & Blockchain Developers (2026 Checklist)',
    metaDescription: 'Target ATS keywords, Solidity smart contracts, DeFi protocols, security auditing, Hardhat, and X-Y-Z-style formulas for Web3 Developers.',
    overview: 'Blockchain developer roles may mention smart contract languages, security reviews, testing tools, decentralized storage, and gas optimization. Check the current posting for relevant technologies.',
    starterTemplateKey: 'software_engineer',
        recruiterScreeningChecklist: [
    "Does the candidate write secure smart contracts (Solidity, Rust) with verifiable mainnet/testnet deployments?",
    "Are security audits, gas optimization techniques, and reentrancy protections explicitly highlighted?",
    "Is there experience with Web3 development stacks (Ethers.js, Hardhat, Foundry, The Graph, IPFS)?"
],
    atsFormattingAdvice: "Do not paste raw transaction hashes or smart contract bytecode onto your resume. List verified contract links, total value locked (TVL), and audit confirmations in your technical projects section.",
categories: [
      {
        categoryName: 'Smart Contract Languages',
        description: 'EVM and non-EVM contract programming languages.',
        keywords: ['Solidity', 'Rust', 'EVM', 'Vyper', 'Yul', 'Web3.js', 'Ethers.js', 'Viem']
      },
      {
        categoryName: 'Development & Testing Frameworks',
        description: 'Testing, local simulation, and deployment suites.',
        keywords: ['Foundry', 'Hardhat', 'Truffle', 'Slither', 'Remix IDE', 'Smart Contract Auditing', 'Unit Testing']
      },
      {
        categoryName: 'DeFi Protocols & Standards',
        description: 'Token architectures, automated market makers, and bridges.',
        keywords: ['ERC-20', 'ERC-721', 'ERC-1155', 'DeFi Protocols', 'DEX / AMM', 'Staking', 'Decentralized Oracles (Chainlink)']
      },
      {
        categoryName: 'Infrastructure & Web3 Integration',
        description: 'Decentralized storage, node RPCs, and wallet integration.',
        keywords: ['IPFS', 'The Graph', 'RPC Nodes', 'Gas Optimization', 'Zero-Knowledge Proofs (ZKP)', 'MetaMask', 'Cross-Chain Bridges']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Smart Contract Gas Optimization',
        formula: 'Re-engineered ERC-20 staking and reward contracts in Solidity and Yul, reducing transaction gas consumption by 38% across 450,000 on-chain transactions.',
        explanation: 'Quantifies direct gas fee savings and execution volume on a live protocol.'
      },
      {
        title: 'Protocol Security & TVL Protection',
        formula: 'Architected automated liquidity rebalancing protocol handling $18M in Total Value Locked (TVL), completing 2 independent audits with zero critical vulnerabilities.',
        explanation: 'Demonstrates high financial stakes, protocol scale, and security compliance.'
      },
      {
        title: 'Subgraphs & Real-Time Blockchain Indexing',
        formula: 'Built custom decentralized indexing subgraph with The Graph, reducing dApp client data retrieval latency from 4.2s to 120ms for 35,000 daily active users.',
        explanation: 'Validates Web3 full-stack performance and responsive dApp UX.'
      }
    ],
    commonMistakes: [
      'Listing speculative crypto buzzwords without verifiable GitHub smart contract repositories.',
      'Omitting security testing (Foundry, Slither) and formal audit reports.',
      'Failing to mention gas optimization or Total Value Locked (TVL) metrics.'
    ]
  },

  'marketing-manager': {
    slug: 'marketing-manager',
    roleTitle: 'Growth & Digital Marketing Manager',
    shortTitle: 'Growth Marketing',
    seoTitle: 'Essential ATS Keywords for Growth & Marketing Managers (2026 Guide)',
    metaDescription: 'Target ATS keywords, SEO optimization, paid acquisition (PPC), conversion funnels (CRO), email marketing, and X-Y-Z-style formulas for Marketing Managers.',
    overview: 'Marketing resumes must prove ROI-driven acquisition (CAC, ROAS), conversion rate optimization (CRO), search engine optimization (SEO), lifecycle retention, and marketing analytics.',
    starterTemplateKey: 'product_manager',
        recruiterScreeningChecklist: [
    "Does the resume demonstrate customer acquisition (CAC), lifetime value (LTV), and multi-channel campaign ROI?",
    "Are marketing performance channels (paid search, SEO, social, email automation) quantified with pipeline or revenue contributions?",
    "Is there proven mastery over martech stacks (HubSpot, Google Analytics 4, Meta Ads Manager, Marketo)?"
],
    atsFormattingAdvice: "Marketing resumes often use colorful brand graphics or two-column magazine layouts. Keep your resume single-column so that ATS crawlers capture your revenue impact, ROAS numbers, and campaign metrics without truncation.",
categories: [
      {
        categoryName: 'Performance Acquisition & PPC',
        description: 'Paid search, social advertising, and campaign scaling.',
        keywords: ['Paid Acquisition', 'Google Ads', 'Meta Ads', 'ROAS Optimization', 'PPC Campaigns', 'Lead Generation', 'B2B Marketing']
      },
      {
        categoryName: 'Organic Growth & Content SEO',
        description: 'Search visibility, content marketing, and backlink strategies.',
        keywords: ['Search Engine Optimization (SEO)', 'Content Strategy', 'Keyword Research', 'Technical SEO', 'Backlink Building', 'Organic Traffic Growth']
      },
      {
        categoryName: 'Conversion & Funnel Optimization',
        description: 'Landing page experimentation and user activation.',
        keywords: ['Conversion Rate Optimization (CRO)', 'A/B Testing', 'Landing Page Design', 'Funnel Analysis', 'Customer Journey', 'Activation Rate']
      },
      {
        categoryName: 'Lifecycle & Analytics Tooling',
        description: 'Retention marketing, email automation, and performance measurement.',
        keywords: ['HubSpot', 'Google Analytics 4 (GA4)', 'Customer Acquisition Cost (CAC)', 'Email Automation', 'Mixpanel', 'CRM Management', 'Churn Reduction']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Paid Acquisition & ROAS Expansion',
        formula: 'Restructured paid search and Meta advertising funnels with dynamic creative testing, elevating Return on Ad Spend (ROAS) from 1.8x to 3.9x and driving $1.8M in net new ARR.',
        explanation: 'Demonstrates dramatic marketing efficiency gains and multimillion-dollar revenue impact.'
      },
      {
        title: 'Programmatic SEO & Organic Traffic Scaling',
        formula: 'Engineered programmatic SEO content architecture targeting 1,200 long-tail keywords, increasing monthly organic search impressions by 310% in 7 months.',
        explanation: 'Validates sustainable organic search acquisition and technical SEO strategy.'
      },
      {
        title: 'Email Lifecycle Automation & Free-to-Paid Conversion',
        formula: 'Designed 5-stage automated behavioral email onboarding workflow in HubSpot, raising free-to-paid subscriber conversion from 3.1% to 6.4%.',
        explanation: 'Ties automated lifecycle communication directly to user activation and monetization.'
      }
    ],
    commonMistakes: [
      'Focusing on vanity metrics (impressions, follower counts) instead of CAC, ROAS, and revenue generated.',
      'Leaving out specific marketing platforms and analytical tooling (GA4, HubSpot, Mixpanel).',
      'Failing to quantify A/B test results and conversion rate percentages.'
    ]
  },

  'ai-engineer': {
    slug: 'ai-engineer',
    roleTitle: 'Artificial Intelligence & LLM Systems Engineer',
    shortTitle: 'AI Engineer',
    seoTitle: 'Top ATS Keywords for AI & LLM Systems Engineers (2026 Checklist)',
    metaDescription: 'Target ATS keywords, LLM fine-tuning, RAG pipelines, vLLM serving, vector databases, and X-Y-Z-style resume formulas for AI Engineers.',
    overview: 'AI and Large Language Model (LLM) engineering resumes must highlight production inference, RAG architectures, model fine-tuning (LoRA), prompt evaluation, and vector storage.',
    starterTemplateKey: 'ai_ml_engineer',
        recruiterScreeningChecklist: [
    "Did the candidate architect production LLM systems (RAG, vector search, vLLM inference) beyond simple prompt engineering?",
    "Are latency benchmarks (time-to-first-token, tokens per second, GPU memory footprints) and cost reductions quantified?",
    "Is there evidence of model fine-tuning (LoRA/QLoRA), synthetic evaluation benchmarks, and hallucination guardrails?"
],
    atsFormattingAdvice: "Ensure modern AI terminology (RAG, LoRA, Vector Databases, Embeddings) is clearly written in both acronym and expanded forms. Avoid graphic flowcharts for LLM architectures and present them as structured technical bullets.",
categories: [
      {
        categoryName: 'LLMs, RAG & Vector Search',
        description: 'Generative AI architectures and contextual document retrieval.',
        keywords: ['Large Language Models (LLMs)', 'RAG Architectures', 'Vector Databases (Pinecone, Qdrant)', 'LangChain', 'LlamaIndex', 'Semantic Search', 'Embeddings']
      },
      {
        categoryName: 'Model Fine-Tuning & Quantization',
        description: 'Adapting base models and optimizing weight footprints.',
        keywords: ['LoRA / QLoRA', 'Model Fine-Tuning', 'Hugging Face', 'Quantization (AWQ, GGUF)', 'PyTorch', 'PEFT', 'Reinforcement Learning (RLHF)']
      },
      {
        categoryName: 'Inference Serving & Production MLOps',
        description: 'High-throughput serving clusters and latency reduction.',
        keywords: ['vLLM', 'Triton Inference Server', 'TensorRT-LLM', 'Docker', 'Kubernetes', 'GPU Cluster Management', 'Streaming Responses']
      },
      {
        categoryName: 'Evaluation, Guardrails & Governance',
        description: 'Benchmarking factual accuracy, hallucination prevention, and safety.',
        keywords: ['Hallucination Detection', 'Prompt Engineering', 'Model Evaluation (Ragas)', 'NeMo Guardrails', 'AI Governance', 'MLflow']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Enterprise RAG Precision & Latency',
        formula: 'Architected enterprise hybrid-search RAG pipeline with Qdrant and cross-encoder re-ranking, boosting answer retrieval accuracy from 68% to 93% with sub-400ms time-to-first-token.',
        explanation: 'Quantifies retrieval accuracy jumps and fast real-time inference latency.'
      },
      {
        title: 'Model Serving Throughput & Cloud Cost Reduction',
        formula: 'Deployed vLLM continuous batching and AWQ 4-bit quantization on AWS GPU instances, increasing token serving throughput by 3.4x and trimming $14,000 in monthly compute bills.',
        explanation: 'Proves deep operational optimization with direct monthly dollar savings.'
      },
      {
        title: 'Automated Hallucination Evaluation Suite',
        formula: 'Engineered synthetic benchmark evaluation suite testing 15,000 domain-specific queries, reducing customer-reported LLM hallucination rate to under 0.8%.',
        explanation: 'Demonstrates rigorous AI quality assurance and safety guardrails.'
      }
    ],
    commonMistakes: [
      'Claiming to be an AI engineer having only used ChatGPT API wrapper prompts.',
      'Omitting model evaluation, latency benchmarks (TTFT, tokens/sec), and cost per query.',
      'Failing to detail inference serving infrastructure (vLLM, GPU memory sizing).'
    ]
  },
  'tcs-nqt': {
    slug: 'tcs-nqt',
    roleTitle: 'TCS NQT & Ninja / Digital Fresher',
    shortTitle: 'TCS NQT Placement',
    seoTitle: 'TCS NQT ATS Resume Keywords & Fresher Checklist (2026)',
    metaDescription: 'Review TCS NQT resume keywords, Java, Python, SQL, and campus-project examples. Use the latest official role notice to confirm application requirements.',
    overview: 'This checklist covers common software-role topics such as programming, databases, and project evidence. TCS NQT formats and role requirements may change; confirm current details in official TCS materials.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Does the resume list core languages (Java, Python, C++) with hands-on projects instead of standalone claims?',
      'Are fundamental CS concepts (OOP, DBMS, OS, Computer Networks) clearly visible in the skills section?',
      'Are project achievements quantified with real metrics (e.g. users, performance, API response time)?'
    ],
    atsFormattingAdvice: 'For a resume that is easy to review, use clear section headings, readable text, and a consistent layout. Follow the current application instructions; ATSCheck has not tested TCS systems.',
    categories: [
      {
        categoryName: 'Core CS Fundamentals',
        description: 'Common computer science topics for early-career technical roles.',
        keywords: ['Data Structures & Algorithms', 'OOP Concepts', 'DBMS', 'Operating Systems', 'Computer Networks', 'SQL Queries']
      },
      {
        categoryName: 'Programming & Web Technologies',
        description: 'Programming languages and frameworks used in software projects.',
        keywords: ['Java', 'Python', 'C++', 'JavaScript', 'HTML5/CSS3', 'REST APIs', 'Spring Boot']
      },
      {
        categoryName: 'Developer Tools & Databases',
        description: 'Version control, development tools, and databases used in projects.',
        keywords: ['Git', 'GitHub', 'VS Code', 'Linux Basics', 'MySQL', 'Postman']
      },
      {
        categoryName: 'Engineering Practices',
        description: 'Software development lifecycle knowledge.',
        keywords: ['Agile Methodologies', 'Problem Solving', 'Project Documentation', 'Unit Testing', 'SDLC']
      }
    ],
    googleXyzExamples: [
      {
        title: 'E-Commerce Campus Project with Java & MySQL',
        formula: 'Engineered multi-tier retail portal using Java Spring Boot and MySQL, managing 500+ SKU records and optimizing database queries to reduce checkout load time by 34%.',
        explanation: 'Fictional example to illustrate the structure. Use only technologies and results from your own project.'
      },
      {
        title: 'Automated Student Placement Management Portal',
        formula: 'Built full-stack placement portal using React and Node.js with JWT authentication, streamlining application submissions for 1,200+ students across 8 departments.',
        explanation: 'Fictional example to illustrate the structure. Replace the sample scale and claims with verified project details.'
      },
      {
        title: 'Python Machine Learning Predictor',
        formula: 'Developed crop yield predictor using Python, Scikit-learn, and Pandas, achieving 88% predictive accuracy across 10,000 agricultural soil records.',
        explanation: 'Fictional example to illustrate the structure. Use only results you can reproduce and explain.'
      }
    ],
    commonMistakes: [
      'Listing subjective traits (Hardworking, Quick Learner) without technical project backing.',
      'Missing fundamental engineering subjects (DBMS, OOP, OS) expected in TCS NQT rounds.',
      'Using a layout whose exported text is difficult to select, copy, or review in reading order.'
    ]
  },
  'infosys-fresher': {
    slug: 'infosys-fresher',
    roleTitle: 'Infosys System Engineer & Specialist Programmer',
    shortTitle: 'Infosys Placement',
    seoTitle: 'Infosys Fresher ATS Resume Keywords & Screening Guide (2026)',
    metaDescription: 'Must-have ATS keywords, programming stacks, database skills, and metric-backed resume bullets for Infosys campus placement drives.',
    overview: 'This checklist covers software-development topics that may be relevant to early-career roles. Infosys role and campus-program requirements vary; check the current official posting before applying.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Are technical skills categorized by Languages, Frameworks, and Databases rather than a flat comma list?',
      'Do project bullets specify the development lifecycle stages (design, testing, deployment)?',
      'Is graduation percentage/CGPA clearly legible without ambiguous formatting?'
    ],
    atsFormattingAdvice: 'Use clear section titles such as Education, Technical Skills, Projects, and Certifications, and follow the file-format instructions in the current application. ATSCheck has not tested Infosys systems.',
    categories: [
      {
        categoryName: 'Enterprise Languages',
        description: 'Programming languages commonly used in software development.',
        keywords: ['Java', 'Python', 'C#', 'SQL', 'C++', 'JavaScript']
      },
      {
        categoryName: 'Frameworks & Web Stacks',
        description: 'Modern development frameworks for specialist programmer roles.',
        keywords: ['Spring Boot', 'Hibernate', 'React', 'Node.js', 'Express.js', 'Bootstrap']
      },
      {
        categoryName: 'Databases & Tools',
        description: 'Data storage and collaborative development environments.',
        keywords: ['MySQL', 'Oracle DB', 'MongoDB', 'PostgreSQL', 'Git', 'GitHub']
      },
      {
        categoryName: 'Lifecycle & Testing',
        description: 'Software development lifecycle and quality assurance.',
        keywords: ['SDLC', 'Agile/Scrum', 'JUnit', 'Manual Testing', 'API Integration']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Banking Transaction Simulation System',
        formula: 'Architected banking ledger simulation in Java with ACID-compliant MySQL transactions, processing 2,000 simulated payments with zero concurrency collisions.',
        explanation: 'Demonstrates robust backend logic and database transaction management.'
      },
      {
        title: 'Library Management REST Service',
        formula: 'Designed RESTful API in Spring Boot for catalog management, cutting book search retrieval latency by 45% through indexed SQL querying.',
        explanation: 'Highlights enterprise framework proficiency and latency optimization.'
      }
    ],
    commonMistakes: [
      'Omitting live deployment or GitHub links for major academic capstone projects.',
      'Failing to specify database names or API design patterns used in projects.'
    ]
  },
  'accenture-fresher': {
    slug: 'accenture-fresher',
    roleTitle: 'Accenture Associate Software Engineer (ASE / FSE)',
    shortTitle: 'Accenture Placement',
    seoTitle: 'Accenture Fresher ATS Resume Keywords & Checklist (2026)',
    metaDescription: 'Essential ATS resume keywords for Accenture ASE and FSE campus recruitment drives. Free checklist and project bullet formulas.',
    overview: 'This checklist covers common software-role topics such as application development, cloud fundamentals, and technical problem solving. Check current Accenture role postings for specific requirements.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Does the candidate demonstrate familiarity with cloud platforms (AWS, Azure) or modern containerization?',
      'Are collaborative team projects highlighted with clear individual contributions?',
      'Are technical certifications (AWS Cloud Practitioner, Azure Fundamentals, Java) properly noted?'
    ],
    atsFormattingAdvice: 'Use clean bullet points with active verbs (Developed, Implemented, Designed) and avoid decorative symbols or tables.',
    categories: [
      {
        categoryName: 'Modern Programming',
        description: 'Primary coding languages for application development.',
        keywords: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'SQL']
      },
      {
        categoryName: 'Cloud & Containers',
        description: 'Cloud and container concepts that may be relevant to software roles.',
        keywords: ['AWS Basics', 'Microsoft Azure', 'Docker Fundamentals', 'Linux', 'Git', 'GitHub']
      },
      {
        categoryName: 'Full Stack Web',
        description: 'Front-end and back-end integration skills.',
        keywords: ['React', 'Node.js', 'REST APIs', 'HTML5', 'Tailwind CSS', 'JSON']
      },
      {
        categoryName: 'Agile & Delivery',
        description: 'Modern team collaboration methodologies.',
        keywords: ['Agile Delivery', 'Problem Solving', 'Data Analysis', 'Unit Testing', 'CI/CD Basics']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Cloud-Deployed Task Collaboration App',
        formula: 'Built full-stack task manager using React and Node.js, deployed on AWS EC2 with Docker containers, serving 250+ active campus organization members.',
        explanation: 'Shows end-to-end full-stack development and cloud deployment.'
      },
      {
        title: 'Data Analytics Dashboard',
        formula: 'Analyzed 50,000 customer feedback records using Python and Pandas, delivering interactive Power BI dashboards that revealed top 3 customer drop-off causes.',
        explanation: 'Demonstrates business intelligence and actionable analytical outcomes.'
      }
    ],
    commonMistakes: [
      'Leaving off cloud or modern web fundamentals in favor of outdated syllabus tools.',
      'Failing to quantify user adoption or performance gains.'
    ]
  },
  'cognizant-fresher': {
    slug: 'cognizant-fresher',
    roleTitle: 'Cognizant GenC & GenC Next Associate',
    shortTitle: 'Cognizant Fresher',
    seoTitle: 'Cognizant GenC ATS Resume Keywords & Format Guide (2026)',
    metaDescription: 'Target Cognizant GenC ATS resume keywords, full-stack tools, cloud fundamentals, and X-Y-Z-style formulas for campus placements.',
    overview: 'This checklist covers common early-career software topics, including programming, problem solving, application development, and cloud basics. Cognizant program criteria can vary by role and hiring cycle.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Is there proof of competitive programming or DSA problem solving (LeetCode, HackerRank)?',
      'Are frontend and backend stacks clearly delineated in capstone projects?',
      'Are core database schemas and relational models referenced?'
    ],
    atsFormattingAdvice: 'Include readable contact details and links as text, and check the exported PDF by selecting and copying its contents. ATSCheck has not tested Cognizant systems.',
    categories: [
      {
        categoryName: 'Core Tech Stack',
        description: 'Core programming and data structures foundations.',
        keywords: ['Java', 'Python', 'C++', 'SQL', 'JavaScript', 'Data Structures']
      },
      {
        categoryName: 'Full Stack Frameworks',
        description: 'Application frameworks for web development.',
        keywords: ['React', 'Spring Boot', 'Express', 'Node.js', 'MongoDB', 'MySQL']
      },
      {
        categoryName: 'Cloud & DevOps',
        description: 'Deployment tools and API testing.',
        keywords: ['Git', 'GitHub', 'Docker', 'AWS S3', 'Postman API Testing']
      },
      {
        categoryName: 'Engineering Excellence',
        description: 'Code quality and design principles.',
        keywords: ['Algorithms', 'Code Optimization', 'Object-Oriented Design', 'Debugging']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Full Stack Healthcare Appointment System',
        formula: 'Engineered healthcare portal with React frontend and Express/MongoDB backend, reducing patient registration time by 60% with instant automated email confirmations.',
        explanation: 'Proves full-stack delivery and measurable business workflow acceleration.'
      }
    ],
    commonMistakes: [
      'Listing skills with no accompanying project verifying usage.'
    ]
  },
  'wipro-fresher': {
    slug: 'wipro-fresher',
    roleTitle: 'Wipro Elite National Talent Hunt (NTH)',
    shortTitle: 'Wipro Elite Fresher',
    seoTitle: 'Wipro Elite ATS Resume Keywords & Screening Checklist',
    metaDescription: 'Must-have ATS keywords, technical project bullets, and formatting rules for Wipro Elite NTH engineering candidates.',
    overview: 'This checklist covers common software-role topics such as algorithms, databases, and project experience. Wipro role and program requirements can change; confirm them in current official postings.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Does the resume verify academic projects with specific metrics and technologies?',
      'Are core programming languages (Java, C++, Python) backed by course certifications or competitive coding?'
    ],
    atsFormattingAdvice: 'Avoid headers/footers for key contact info like email and phone number; place them directly at the top of the body text.',
    categories: [
      {
        categoryName: 'Programming Languages',
        description: 'Core coding proficiencies required for Wipro Elite.',
        keywords: ['Java', 'C++', 'Python', 'C', 'SQL']
      },
      {
        categoryName: 'Database Systems',
        description: 'Relational data management and query skills.',
        keywords: ['MySQL', 'Oracle', 'DBMS Normalization', 'Relational Schemas']
      },
      {
        categoryName: 'Web & Tools',
        description: 'Development environments and web basics.',
        keywords: ['HTML', 'CSS', 'JavaScript', 'Git', 'Linux Commands']
      },
      {
        categoryName: 'Engineering Core',
        description: 'Core computer science fundamentals.',
        keywords: ['Data Structures', 'Algorithms', 'Computer Networks', 'Operating Systems']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Smart Attendance Tracking Android App',
        formula: 'Developed geo-fenced attendance app using Java and SQLite, eliminating manual roll-call paperwork for 60 students per lecture.',
        explanation: 'Highlights mobile development and paperless operational savings.'
      }
    ],
    commonMistakes: [
      'Writing paragraph-style project summaries instead of concise metric-driven bullet points.'
    ]
  },
  'amazon-sde': {
    slug: 'amazon-sde',
    roleTitle: 'Amazon SDE 1 & Software Engineering Intern',
    shortTitle: 'Amazon SDE Fresher',
    seoTitle: 'Amazon SDE ATS Resume Keywords & Leadership Principles',
    metaDescription: 'Target Amazon SDE 1 ATS keywords, Leadership Principles, distributed systems concepts, and X-Y-Z-style resume bullet examples.',
    overview: 'This general SDE checklist includes distributed-systems topics and examples of describing ownership or customer impact. It is not based on access to Amazon’s recruiting or screening process; check the current job post for requirements.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Are project achievements articulated using Customer Obsession and Ownership metrics (latency reduction, customer adoption, reliability)?',
      'Are distributed systems concepts (caching, queues, async processing) backed by scale numbers (RPS, QPS)?',
      'Is there evidence of clean algorithmic design and automated test coverage?'
    ],
    atsFormattingAdvice: 'Use a readable layout and follow the instructions in the current Amazon job application. A single column can make reading order easier to inspect, but ATSCheck has not tested Amazon systems.',
    categories: [
      {
        categoryName: 'Systems & Languages',
        description: 'High-performance languages for backend systems.',
        keywords: ['Java', 'Go', 'Python', 'C++', 'TypeScript', 'Distributed Systems']
      },
      {
        categoryName: 'Cloud & Scale',
        description: 'Scalable cloud infrastructure components.',
        keywords: ['AWS (Lambda, S3, DynamoDB, SQS)', 'Docker', 'Kubernetes', 'Microservices', 'REST APIs', 'gRPC']
      },
      {
        categoryName: 'Reliability & Quality',
        description: 'Testing and operational resilience.',
        keywords: ['Unit Testing', 'CI/CD Pipelines', 'System Architecture', 'High Availability', 'Concurrency']
      },
      {
        categoryName: 'Databases & Caching',
        description: 'High-throughput data storage and caching layers.',
        keywords: ['PostgreSQL', 'Redis Caching', 'DynamoDB', 'Kafka', 'Elasticsearch']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Distributed Event-Driven Notification System',
        formula: 'Architected async event processing service with Node.js, Redis, and AWS SQS, handling 4,500 messages/sec with 99.98% delivery success and sub-50ms latency.',
        explanation: 'Fictional example. Replace the scale, reliability, and performance figures with results you can verify.'
      },
      {
        title: 'High-Concurrency In-Memory Cache Service',
        formula: 'Engineered distributed LRU cache in Go with read-write mutexes and consistent hashing, reducing peak database query load by 72% across 8 simulated microservices.',
        explanation: 'Fictional example. Keep only technologies and outcomes that accurately describe your work.'
      }
    ],
    commonMistakes: [
      'Failing to quantify scale, throughput, or latency numbers.',
      'Using vague phrasing like "Assisted in backend development" instead of owning the technical implementation.'
    ]
  },
  'google-swe-intern': {
    slug: 'google-swe-intern',
    roleTitle: 'Google SWE Intern & Early Career Engineer',
    shortTitle: 'Google SWE Intern',
    seoTitle: 'Google SWE Intern ATS Resume Keywords & Format Guide',
    metaDescription: 'Must-have ATS keywords, competitive programming achievements, systems projects, and X-Y-Z-style formula resume bullets for Google.',
    overview: 'This general software-intern checklist includes algorithms, systems projects, and ways to describe measurable work. It does not represent Google’s private recruiting criteria or a required writing formula; check current official role postings.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Do project bullets explain the work, your contribution, and any results you can verify?',
      'Are competitive programming milestones (Codeforces rating, LeetCode contest rank, ICPC participation) prominently stated?',
      'Does the resume emphasize data structures, complexity analysis (Big-O), and systems architecture?'
    ],
    atsFormattingAdvice: 'Use a readable layout and check the exported PDF text and reading order. This guide is not affiliated with or endorsed by Google and does not test Google systems.',
    categories: [
      {
        categoryName: 'Core Algorithms & Languages',
        description: 'Languages and complexity foundations.',
        keywords: ['C++', 'Java', 'Python', 'Go', 'Data Structures & Algorithms', 'Big-O Complexity']
      },
      {
        categoryName: 'Systems & Infrastructure',
        description: 'Low-level systems and concurrency principles.',
        keywords: ['Linux Systems', 'Concurrency', 'Multithreading', 'Memory Optimization', 'Distributed Algorithms']
      },
      {
        categoryName: 'Modern Engineering Tools',
        description: 'Build systems and protocols.',
        keywords: ['Git', 'Bazel', 'Docker', 'Google Cloud Platform', 'gRPC', 'Protocol Buffers']
      },
      {
        categoryName: 'Mathematical & Analytical',
        description: 'Core discrete mathematics and theoretical foundations.',
        keywords: ['Graph Theory', 'Dynamic Programming', 'Discrete Mathematics', 'Benchmarking']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Optimized Graph Pathfinding Engine',
        formula: 'Accomplished 5.2x faster shortest-path calculation on 2M+ node transit graphs, as measured by sub-12ms query execution, by implementing bidirectional A* search with memory-aligned adjacency lists.',
        explanation: 'Fictional example. Replace the metrics and technical details with outcomes you can verify.'
      },
      {
        title: 'Custom Memory Allocator in C++',
        formula: 'Reduced memory fragmentation by 40% and improved thread allocation speed by 2.8x in a multithreaded simulation by designing a slab-based memory pool in modern C++20.',
        explanation: 'Demonstrates deep low-level systems programming maturity.'
      }
    ],
    commonMistakes: [
      'Writing qualitative job descriptions instead of quantifiable engineering metrics.',
      'Omitting competitive programming ranks or algorithmic contest ratings.'
    ]
  },
  'btech-cse-fresher': {
    slug: 'btech-cse-fresher',
    roleTitle: 'B.Tech Computer Science (CSE) Fresher',
    shortTitle: 'B.Tech CSE Fresher',
    seoTitle: 'B.Tech CSE Fresher Campus Placement ATS Resume Checklist',
    metaDescription: 'Complete ATS resume keyword checklist for B.Tech CSE freshers. Capstone projects, internships, GitHub links, and high-impact formatting.',
    overview: 'This checklist covers common B.Tech CSE resume sections, including foundational coursework, projects, and internships. Requirements vary across campus placement cells and employers.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Are graduation degree, specialization (CSE/IT), college name, CGPA, and year of passing placed near the top?',
      'Do academic projects have live hosted demo links or public GitHub repository URLs?',
      'Are technical skills grouped by category (Languages, Frameworks, Developer Tools, Core Subjects)?'
    ],
    atsFormattingAdvice: 'Keep the resume concise and follow the instructions for the role or placement program. There is no universal page limit or review-time rule for every employer.',
    categories: [
      {
        categoryName: 'Core CS Subjects',
        description: 'Foundational subjects commonly covered in computer science programs.',
        keywords: ['Data Structures & Algorithms', 'Object-Oriented Programming (OOP)', 'Database Management Systems (DBMS)', 'Operating Systems', 'Computer Networks']
      },
      {
        categoryName: 'Programming Languages',
        description: 'Core languages for coding assessments.',
        keywords: ['C++', 'Java', 'Python', 'JavaScript', 'SQL']
      },
      {
        categoryName: 'Web & Full Stack',
        description: 'Modern application frameworks for project portfolios.',
        keywords: ['React.js', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'HTML5/Tailwind CSS']
      },
      {
        categoryName: 'Developer Tools',
        description: 'Essential developer toolchain.',
        keywords: ['Git', 'GitHub', 'Linux Basics', 'VS Code', 'Postman', 'Vercel Deployment']
      }
    ],
    googleXyzExamples: [
      {
        title: 'College Hostel Grievance Management System',
        formula: 'Engineered student ticketing web app using React and Firebase, serving 800+ resident students and reducing complaint resolution turnaround time from 4 days to 18 hours.',
        explanation: 'Real-world campus impact with measured resolution velocity.'
      },
      {
        title: 'Smart Expense Splitting Web Application',
        formula: 'Built group expense calculation app with Node.js and PostgreSQL, implementing dynamic debt-simplification algorithms to minimize total transactions by 65%.',
        explanation: 'Demonstrates algorithmic application to a consumer problem.'
      }
    ],
    commonMistakes: [
      'Including high school details that waste valuable space on a 1-page college resume.',
      'Using subjective "Career Objective" paragraphs instead of a sharp technical skills inventory.'
    ]
  },
  'bca-mca-fresher': {
    slug: 'bca-mca-fresher',
    roleTitle: 'BCA & MCA Graduate Software Developer',
    shortTitle: 'BCA / MCA Placement',
    seoTitle: 'BCA & MCA Fresher ATS Resume Keywords & Placement Guide',
    metaDescription: 'Target ATS keywords, web development frameworks, database schemas, and live project bullet examples for BCA and MCA campus candidates.',
    overview: 'This checklist suggests sections and software skills that BCA and MCA candidates may want to document when relevant to a target role. Confirm role requirements in the current job post.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Are live project links (Vercel, Netlify, Render) included so recruiters can test your app in 1 click?',
      'Is there proof of database design, schema normalization, and complex SQL joins?',
      'Are modern web libraries (React, Node, Express) highlighted over outdated classroom tech?'
    ],
    atsFormattingAdvice: 'Prefer selectable text for key resume details and check that project links remain readable in the exported PDF. Layout and extraction results vary across tools.',
    categories: [
      {
        categoryName: 'Frontend & Backend',
        description: 'Application stacks for modern web development.',
        keywords: ['React.js', 'JavaScript (ES6+)', 'Node.js', 'Express.js', 'Java', 'Python']
      },
      {
        categoryName: 'Database & Storage',
        description: 'Relational and NoSQL database management.',
        keywords: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQL Query Optimization', 'CRUD Operations']
      },
      {
        categoryName: 'Development Workflow',
        description: 'Tools for testing, deployment, and collaboration.',
        keywords: ['Git', 'GitHub', 'RESTful API Architecture', 'Postman', 'NPM', 'Vercel']
      },
      {
        categoryName: 'Computer Applications Core',
        description: 'Foundational computer software concepts.',
        keywords: ['Software Engineering', 'System Analysis & Design', 'Web Security Basics', 'Agile Principles']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Online Food Delivery Web Platform',
        formula: 'Developed responsive food ordering portal using MERN stack (MongoDB, Express, React, Node.js), integrating Stripe payment gateway and handling 300+ test orders.',
        explanation: 'Demonstrates end-to-end full-stack integration and third-party payment workflows.'
      }
    ],
    commonMistakes: [
      'Listing outdated technologies like Turbo C++, VB.NET, or Flash that signal stale skills.'
    ]
  },
  'overleaf-latex-ats': {
    slug: 'overleaf-latex-ats',
    roleTitle: 'Overleaf & LaTeX Technical ATS Resume',
    shortTitle: 'Overleaf / LaTeX ATS',
    seoTitle: 'Overleaf & LaTeX Resume ATS Keywords & Parser Guide (2026)',
    metaDescription: 'Learn how to check text extraction and reading order in Overleaf and LaTeX resume PDFs. Includes general formatting checks and technical role keywords.',
    overview: 'LaTeX-generated PDFs can contain selectable text, but output depends on the source, packages, and compilation. Check the exported document directly; this guide does not certify vendor compatibility.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      'Can you select, copy, and review the PDF text in the intended reading order?',
      'Are multi-column tabular environments avoided in favor of clean itemize lists?',
      'Does selecting and copying text from the compiled PDF produce clean, readable plain text?'
    ],
    atsFormattingAdvice: 'After compiling, select and copy the PDF text into a plain-text editor to inspect reading order, headings, and contact details. Results vary by document and parser; ATSCheck does not certify vendor compatibility.',
    categories: [
      {
        categoryName: 'Technical Core',
        description: 'LaTeX commands and typography frameworks.',
        keywords: ['LaTeX', 'Overleaf', 'Jake\'s Resume Standard', 'Single-Column Architecture', 'PDF Text Extraction']
      },
      {
        categoryName: 'Software Engineering',
        description: 'Technical areas that may be relevant to engineering roles.',
        keywords: ['Systems Programming', 'Distributed Architectures', 'Algorithms & Data Structures', 'Cloud Systems']
      },
      {
        categoryName: 'PDF Text Checks',
        description: 'Practical checks for text extraction and reading order.',
        keywords: ['UTF-8 Encoding', 'Selectable PDF Text', 'Consistent Reading Order', 'Standard Section Headings', 'Copy-and-Paste Review']
      }
    ],
    googleXyzExamples: [
      {
        title: 'LaTeX-Engineered Distributed Systems Profile',
        formula: 'Engineered high-performance real-time data ingestion pipeline with Go and Apache Kafka, scaling event throughput to 12,000 events/sec with sub-25ms end-to-end latency.',
        explanation: 'Illustrative example only. Verify every technical detail and metric against your own work, then inspect the compiled PDF text.'
      }
    ],
    commonMistakes: [
      'Using icons for phone/email instead of plain text, leading to missing contact info in ATS.',
      'Using complex TikZ or multi-column packages that scramble resume reading order.'
    ]
  }
,
  'capgemini-fresher': {
  "slug": "capgemini-fresher",
  "roleTitle": "Capgemini Fresher & Analyst / Exceller",
  "shortTitle": "Capgemini Fresher",
  "seoTitle": "Capgemini Fresher Resume Keywords & ATS Guide | ATSCheck",
  "metaDescription": "Review Capgemini fresher ATS resume keywords, pseudo-code skills, Java and cloud topics for campus placements. Test your resume formatting for free.",
  "overview": "Capgemini Exceller and campus recruitment processes prioritize programming fundamentals, pseudo-code problem solving, cloud awareness, and clean project documentation. This guide details essential technical keywords for Capgemini entry-level screening.",
  "starterTemplateKey": "software_engineer",
  "recruiterScreeningChecklist": [
    "Are core programming languages (Java, Python, C++) listed with practical application examples?",
    "Are database concepts, SQL queries, and relational schemas explicitly mentioned?",
    "Does the resume include software engineering practices such as Agile, Git version control, and unit testing?",
    "Are academic projects supported by verifiable GitHub links or live deployment URLs?"
  ],
  "atsFormattingAdvice": "Use clean single-column formatting without tables or graphics. Capgemini screening portals parse text sequentially, so clearly delineate Education, Technical Skills, Projects, and Certifications.",
  "categories": [
    {
      "categoryName": "Core Programming & Data Structures",
      "description": "Languages and foundational computer science principles evaluated in Capgemini technical rounds.",
      "keywords": [
        "Java",
        "Python",
        "C++",
        "Object-Oriented Programming (OOP)",
        "Data Structures & Algorithms",
        "Exception Handling",
        "Collections Framework",
        "Multithreading Basics",
        "Memory Management"
      ]
    },
    {
      "categoryName": "Web & Backend Development",
      "description": "Frameworks and server-side components frequently required in Capgemini client projects.",
      "keywords": [
        "Spring Boot",
        "REST APIs",
        "Node.js",
        "HTML5",
        "CSS3",
        "JavaScript",
        "JSON",
        "Microservices Fundamentals",
        "Hibernate ORM"
      ]
    },
    {
      "categoryName": "Databases & Query Optimization",
      "description": "Relational and NoSQL storage systems evaluated in technical interviews.",
      "keywords": [
        "SQL",
        "MySQL",
        "PostgreSQL",
        "Database Normalization (1NF to 3NF)",
        "Joins",
        "Indexes",
        "MongoDB",
        "CRUD Operations",
        "Stored Procedures"
      ]
    },
    {
      "categoryName": "Cloud & Modern Tooling",
      "description": "Modern infrastructure tools that give freshers a distinct advantage.",
      "keywords": [
        "Git",
        "GitHub",
        "AWS Fundamentals",
        "Azure Basics",
        "Docker Containerization",
        "CI/CD Pipelines",
        "Linux Shell Scripting",
        "Agile/Scrum",
        "JIRA"
      ]
    }
  ],
  "googleXyzExamples": [
    {
      "title": "Backend API Service Project",
      "formula": "Engineered a RESTful inventory management API using Java Spring Boot and MySQL, handling 1,500 daily requests with sub-150ms response times.",
      "explanation": "Specifies the programming stack (Java Spring Boot, MySQL), volume (1,500 daily requests), and latency improvement (sub-150ms)."
    },
    {
      "title": "Cloud-Deployed Full Stack Web App",
      "formula": "Developed a student grievance web portal in React and Node.js deployed on AWS EC2, reducing issue resolution turnaround by 40% for 800+ campus users.",
      "explanation": "Quantifies community impact (800+ campus users) and concrete efficiency gain (40% turnaround reduction)."
    }
  ],
  "commonMistakes": [
    "Listing generic personal traits like \"hardworking\" instead of verified technical coursework.",
    "Omitting database normal form and SQL queries from project descriptions.",
    "Using dual-column tables or Canva styling that causes parsing failures in corporate screening portals."
  ]
},
  'deloitte-analyst': {
  "slug": "deloitte-analyst",
  "roleTitle": "Deloitte Analyst / USI Technology Consulting",
  "shortTitle": "Deloitte Analyst",
  "seoTitle": "Deloitte Analyst Resume Keywords & ATS Format | ATSCheck",
  "metaDescription": "Target Deloitte analyst ATS resume keywords, SQL, Power BI, Excel data modeling, and consulting bullets for campus drives. Free in-browser resume test.",
  "overview": "Deloitte USI and Advisory campus hiring evaluates analytical aptitude, data manipulation capability, client-facing communication, and technical problem-solving. This checklist highlights high-impact terms for consulting and technology analyst profiles.",
  "starterTemplateKey": "business_analyst",
  "recruiterScreeningChecklist": [
    "Does the resume showcase proficiency with data visualization tools (Power BI, Tableau, Advanced Excel)?",
    "Are analytical methodologies (data modeling, variance analysis, regression) explicitly cited?",
    "Do project bullets highlight cross-functional collaboration and business impact metrics?",
    "Is the formatting strictly linear and professional, meeting Big 4 corporate review standards?"
  ],
  "atsFormattingAdvice": "Deloitte recruiters prioritize clean business formatting with measurable achievements. Ensure metrics reflect cost savings, process optimization percentages, or data volume processed.",
  "categories": [
    {
      "categoryName": "Data Analytics & Business Intelligence",
      "description": "Reporting and visual analytics platforms essential for consulting deliverables.",
      "keywords": [
        "Power BI",
        "Tableau",
        "Advanced Excel (VLOOKUP, XLOOKUP, Pivot Tables)",
        "Data Visualization",
        "Dashboard Design",
        "DAX Formulas",
        "KPI Tracking",
        "Business Metrics"
      ]
    },
    {
      "categoryName": "Data Management & Querying",
      "description": "Structured query languages and data transformation pipelines.",
      "keywords": [
        "SQL",
        "PostgreSQL",
        "Data Cleaning",
        "Data Modeling",
        "ETL Processes",
        "Python (Pandas, NumPy)",
        "Data Wrangling",
        "Relational Databases"
      ]
    },
    {
      "categoryName": "Consulting & Business Strategy",
      "description": "Strategic frameworks and client communication competencies.",
      "keywords": [
        "Requirements Gathering",
        "Stakeholder Management",
        "Process Automation",
        "Cost-Benefit Analysis",
        "Gap Analysis",
        "Agile Methodology",
        "Business Process Modeling (BPMN)",
        "Risk Assessment"
      ]
    },
    {
      "categoryName": "Productivity & Collaboration Systems",
      "description": "Enterprise tools for documentation and project workflow management.",
      "keywords": [
        "JIRA",
        "Confluence",
        "Microsoft PowerPoint",
        "Visio",
        "Git",
        "Google Analytics",
        "Presentation Skills",
        "Financial Modeling Basics"
      ]
    }
  ],
  "googleXyzExamples": [
    {
      "title": "Business Analytics Dashboard",
      "formula": "Designed an automated Power BI financial analytics dashboard tracking 12 enterprise KPIs across 5 business units, saving 15 hours of manual weekly reporting.",
      "explanation": "Explicitly measures hours saved (15 hours/week) across distinct operational units (5 business units)."
    },
    {
      "title": "Process Automation & Data Pipeline",
      "formula": "Automated quarterly data reconciliation pipeline using Python and SQL, eliminating manual spreadsheet entry for 25,000+ customer transaction rows.",
      "explanation": "Quantifies transactional scale (25,000+ rows) and demonstrates process automation capability."
    }
  ],
  "commonMistakes": [
    "Focusing exclusively on technical syntax without highlighting the business decision or outcome.",
    "Failing to specify exact Excel formulas or Power BI modeling capabilities.",
    "Using informal bullet points instead of executive-level action verbs like \"Spearheaded\", \"Analyzed\", or \"Optimized\"."
  ]
},
  'hcl-fresher': {
  "slug": "hcl-fresher",
  "roleTitle": "HCLTech Fresher & Graduate Engineer Trainee",
  "shortTitle": "HCLTech Fresher",
  "seoTitle": "HCLTech Fresher Resume Keywords & ATS Guide | ATSCheck",
  "metaDescription": "Essential HCLTech fresher ATS resume keywords, Linux, networking, Python scripting, and IT engineering bullets for campus drives. Free ATS score check.",
  "overview": "HCLTech campus drives (First Careers and Graduate Engineer Trainee programs) focus on computer science basics, networking fundamentals, infrastructure troubleshooting, and programming adaptability. Use this checklist to align your resume with HCLTech screening benchmarks.",
  "starterTemplateKey": "systems_administrator",
  "recruiterScreeningChecklist": [
    "Are core operating systems (Linux, Windows Server) and command-line familiarity highlighted?",
    "Does the candidate understand networking protocols (TCP/IP, DNS, DHCP, HTTP/S)?",
    "Are scripting capabilities (Python, Bash, Shell) demonstrated in hands-on projects?",
    "Is there demonstrable evidence of problem diagnostics and systematic debugging?"
  ],
  "atsFormattingAdvice": "Stick to clean, standard ATS section labels (Technical Skills, Academic Background, Practical Projects). Avoid complex column structures that disrupt text stream parsing.",
  "categories": [
    {
      "categoryName": "Operating Systems & Administration",
      "description": "Core platform administration skills required across HCL infrastructure and client teams.",
      "keywords": [
        "Linux (Ubuntu, CentOS, RHEL)",
        "Shell Scripting (Bash)",
        "Windows Server",
        "Command Line Interface (CLI)",
        "File Permissions",
        "Process Management",
        "System Troubleshooting"
      ]
    },
    {
      "categoryName": "Networking Fundamentals",
      "description": "Network communication concepts essential for IT services and cloud engineering.",
      "keywords": [
        "TCP/IP",
        "DNS Configuration",
        "DHCP",
        "Subnetting",
        "OSI Model Layers",
        "Routing & Switching Basics",
        "Firewall Fundamentals",
        "VPN",
        "Network Troubleshooting"
      ]
    },
    {
      "categoryName": "Scripting & Programming",
      "description": "Languages used for automation, infrastructure scripting, and software services.",
      "keywords": [
        "Python",
        "C Programming",
        "Java",
        "SQL",
        "Automation Scripts",
        "Object-Oriented Programming",
        "Git Version Control"
      ]
    },
    {
      "categoryName": "Cloud & Database Foundations",
      "description": "Modern infrastructure concepts commonly assessed in technical rounds.",
      "keywords": [
        "AWS Cloud Practitioner Basics",
        "Microsoft Azure Fundamentals",
        "Virtualization (VMware, VirtualBox)",
        "MySQL",
        "Backup & Disaster Recovery",
        "ITIL Foundations"
      ]
    }
  ],
  "googleXyzExamples": [
    {
      "title": "Automated Linux Maintenance Script",
      "formula": "Wrote automated Bash and Python monitoring scripts across 4 Linux virtual machines, logging disk usage and alerting threshold breaches via webhook.",
      "explanation": "Demonstrates real-world sysadmin utility (automated alerting) across multi-node environments."
    },
    {
      "title": "Network Simulation Lab Project",
      "formula": "Configured a virtualized enterprise network in Cisco Packet Tracer simulating 3 subnets and 50 nodes with dynamic routing protocols and access control lists.",
      "explanation": "Quantifies network topology (3 subnets, 50 nodes) and validates practical routing and security concepts."
    }
  ],
  "commonMistakes": [
    "Not specifying Linux distributions or command-line scripting experience.",
    "Omitting foundational networking protocols (TCP/IP, DNS, Subnetting) from technical skills.",
    "Overloading the resume with theoretical subjects while omitting hands-on laboratory or home-lab setups."
  ]
},
  'java-developer-fresher': {
  "slug": "java-developer-fresher",
  "roleTitle": "Java Developer Fresher & Spring Boot Engineer",
  "shortTitle": "Java Fresher",
  "seoTitle": "Java Fresher Resume Keywords & ATS Checklist | ATSCheck",
  "metaDescription": "Target Java fresher ATS keywords, Spring Boot, Core Java OOP, REST APIs, and SQL database skills with quantifiable bullet examples. Test resume free.",
  "overview": "Java remains one of the largest hiring categories for entry-level software engineers across enterprise IT, product startups, and fintech. This guide details the essential Core Java, Spring Boot, and database keywords required to clear ATS filters.",
  "starterTemplateKey": "software_engineer",
  "recruiterScreeningChecklist": [
    "Are Core Java concepts (OOP, Multithreading, Exception Handling, Collections Framework) prominently featured?",
    "Does the resume demonstrate practical experience with Spring Boot or Spring Framework?",
    "Are relational databases (MySQL, PostgreSQL) and ORM tools (Hibernate/JPA) referenced in backend projects?",
    "Are unit testing (JUnit, Mockito) and build automation tools (Maven, Gradle) included?"
  ],
  "atsFormattingAdvice": "Highlight programming language versions (e.g. Java 17 / Java 21) and specific backend design patterns (MVC, Singleton, Factory) in your technical skills grid.",
  "categories": [
    {
      "categoryName": "Core Java Fundamentals",
      "description": "Underlying language concepts rigorously probed during technical screening interviews.",
      "keywords": [
        "Core Java (Java 17/21)",
        "Object-Oriented Programming (OOP)",
        "Collections Framework (List, Set, Map)",
        "Multithreading & Concurrency",
        "Exception Handling",
        "Java Streams API",
        "Generics",
        "JVM Architecture & Garbage Collection"
      ]
    },
    {
      "categoryName": "Enterprise Frameworks & Architecture",
      "description": "Server-side application frameworks standard across enterprise environments.",
      "keywords": [
        "Spring Boot",
        "Spring MVC",
        "Spring Data JPA",
        "Hibernate ORM",
        "RESTful API Design",
        "Microservices Architecture",
        "Dependency Injection (DI)",
        "Spring Security Basics"
      ]
    },
    {
      "categoryName": "Databases & Query Optimization",
      "description": "Relational data persistence and schema optimization competencies.",
      "keywords": [
        "SQL",
        "MySQL",
        "PostgreSQL",
        "Database Indexing",
        "Transaction Management (ACID)",
        "Entity Relationships (One-to-Many, Many-to-Many)",
        "H2 Database (In-Memory)"
      ]
    },
    {
      "categoryName": "Build Tools, Testing & Deployment",
      "description": "Engineering practices that demonstrate industry-ready software craftsmanship.",
      "keywords": [
        "Maven",
        "Gradle",
        "JUnit 5",
        "Mockito",
        "Git & GitHub",
        "Docker Containers",
        "Postman API Testing",
        "Swagger / OpenAPI Documentation",
        "CI/CD Pipelines"
      ]
    }
  ],
  "googleXyzExamples": [
    {
      "title": "Spring Boot E-Commerce Microservice",
      "formula": "Built a Spring Boot and Hibernate order processing microservice supporting 2,000 requests/minute with JWT authentication and PostgreSQL persistence.",
      "explanation": "Highlights enterprise architecture (Spring Boot, Microservices), security (JWT), and throughput scale (2,000 req/min)."
    },
    {
      "title": "Java Concurrency Data Processing Tool",
      "formula": "Developed a multithreaded log parser in Core Java utilizing ExecutorService and Streams API, cutting file ingestion time by 65% for 1GB text files.",
      "explanation": "Showcases advanced language concurrency (ExecutorService) and quantifiable performance improvement (65% time reduction)."
    }
  ],
  "commonMistakes": [
    "Listing only \"Java\" without distinguishing Core Java features (Collections, Streams, Multithreading).",
    "Omitting database ORM concepts (Hibernate, Spring Data JPA) from backend project descriptions.",
    "Failing to mention unit testing frameworks (JUnit, Mockito), which senior engineers look for when evaluating junior candidates."
  ]
},
  'python-developer-fresher': {
  "slug": "python-developer-fresher",
  "roleTitle": "Python Developer Fresher & Backend Engineer",
  "shortTitle": "Python Fresher",
  "seoTitle": "Python Fresher Resume Keywords & ATS Guide | ATSCheck",
  "metaDescription": "Essential Python fresher ATS resume keywords, FastAPI, Django, PostgreSQL, and backend engineering bullet formulas for tech jobs. Free ATS scan.",
  "overview": "Python entry-level roles span web application development, automation engineering, and data pipeline construction. This guide details high-priority keywords across frameworks, databases, and clean code standards required for Python engineering applications.",
  "starterTemplateKey": "software_engineer",
  "recruiterScreeningChecklist": [
    "Does the resume list recognized web frameworks (Django, FastAPI, or Flask)?",
    "Are asynchronous programming or data manipulation libraries (Asyncio, Celery, Pandas) referenced?",
    "Is database connectivity and ORM usage (SQLAlchemy, Django ORM, PostgreSQL) evident in projects?",
    "Are testing libraries (PyTest, Unittest) and container tools (Docker) included?"
  ],
  "atsFormattingAdvice": "Explicitly specify your Python web stack (e.g. FastAPI + Pydantic + PostgreSQL) in your technical skills and project headlines.",
  "categories": [
    {
      "categoryName": "Core Python & Object-Oriented Design",
      "description": "Fundamental language concepts and idiomatic programming capabilities.",
      "keywords": [
        "Python 3.11+",
        "Object-Oriented Programming (OOP)",
        "List Comprehensions",
        "Generators & Decorators",
        "Data Structures (Dicts, Sets, Tuples)",
        "Exception Handling",
        "Asyncio & Async/Await",
        "Type Hints / Typing Module"
      ]
    },
    {
      "categoryName": "Web & API Frameworks",
      "description": "Application frameworks used for production backend services and APIs.",
      "keywords": [
        "FastAPI",
        "Django & Django REST Framework (DRF)",
        "Flask",
        "RESTful API Architecture",
        "Pydantic Data Validation",
        "JWT Authentication",
        "Celery Asynchronous Tasks",
        "Redis Caching"
      ]
    },
    {
      "categoryName": "Databases & ORMs",
      "description": "Data persistence and relational schema design in Python.",
      "keywords": [
        "PostgreSQL",
        "MySQL",
        "SQLAlchemy ORM",
        "Django ORM",
        "Alembic Database Migrations",
        "SQLite",
        "MongoDB / Motor",
        "Database Query Optimization"
      ]
    },
    {
      "categoryName": "Testing, Tooling & DevOps",
      "description": "Modern development workflow and containerization competencies.",
      "keywords": [
        "PyTest",
        "Unittest",
        "Docker Containerization",
        "Git & GitHub Workflows",
        "Poetry / Virtual Environments",
        "Linux Commands",
        "Postman",
        "CI/CD with GitHub Actions"
      ]
    }
  ],
  "googleXyzExamples": [
    {
      "title": "FastAPI High-Performance Backend",
      "formula": "Architected an asynchronous FastAPI backend service with PostgreSQL connection pooling, maintaining sub-45ms P95 latency across 10,000 simulated test requests.",
      "explanation": "Specifies modern async Python stack (FastAPI, async PostgreSQL) with rigorous benchmarking metrics (sub-45ms P95 latency)."
    },
    {
      "title": "Django REST Community Platform",
      "formula": "Developed a full-stack community discussion platform using Django REST Framework and React, implementing JWT auth and role-based permissions for 500+ active users.",
      "explanation": "Demonstrates security modeling (JWT auth, RBAC) and active adoption metrics (500+ users)."
    }
  ],
  "commonMistakes": [
    "Listing Python without specifying the application domain (Backend Web, Automation, or Data Engineering).",
    "Omitting database ORM experience (SQLAlchemy, Django ORM) from backend descriptions.",
    "Failing to link public GitHub repositories where recruiters can inspect code structure and PEP 8 compliance."
  ]
},
  'internship-resume-ats': {
  "slug": "internship-resume-ats",
  "roleTitle": "College Student Internship & Summer Trainee",
  "shortTitle": "College Internship",
  "seoTitle": "College Internship Resume ATS Keywords & Guide | ATSCheck",
  "metaDescription": "Explore college internship ATS resume keywords, coursework formatting, and hackathon project bullet points for students with no experience. Free check.",
  "overview": "Securing a summer internship or off-campus trainee role requires highlighting academic rigor, technical hackathon projects, core computer science coursework, and coding problem-solving. This guide outlines how to format a winning ATS resume with zero prior corporate work history.",
  "starterTemplateKey": "software_engineer",
  "recruiterScreeningChecklist": [
    "Is Education positioned prominently at the top with degree, expected graduation year, and CGPA/percentage?",
    "Are core CS subjects (Data Structures, Algorithms, DBMS, Operating Systems) listed under relevant coursework?",
    "Do project bullets demonstrate hands-on coding with verifiable GitHub or live web links?",
    "Are competitive programming achievements or hackathon participations highlighted?"
  ],
  "atsFormattingAdvice": "Keep the resume strictly to 1 page with single-column layout. Avoid graphic rating scales (e.g. 4/5 stars in Java) and fancy icons which ATS parsers cannot interpret.",
  "categories": [
    {
      "categoryName": "Foundational CS Coursework",
      "description": "Academic subjects that establish baseline engineering competence for interns.",
      "keywords": [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Database Management Systems (DBMS)",
        "Operating Systems (OS)",
        "Computer Networks",
        "Software Engineering Principles",
        "System Design Basics"
      ]
    },
    {
      "categoryName": "Core Languages & Development Tools",
      "description": "Languages commonly evaluated in intern coding assessments and technical rounds.",
      "keywords": [
        "C++",
        "Java",
        "Python",
        "JavaScript",
        "HTML5 & CSS3",
        "Git & GitHub",
        "VS Code",
        "Linux Terminal Basics",
        "SQL"
      ]
    },
    {
      "categoryName": "Practical Projects & Hackathons",
      "description": "Proof of initiative outside the classroom that differentiates intern candidates.",
      "keywords": [
        "Full Stack Web Project",
        "REST API Development",
        "Hackathon Finalist",
        "Open Source Contribution",
        "Algorithm Implementation",
        "Bug Fixing & Debugging",
        "Responsive UI Design"
      ]
    },
    {
      "categoryName": "Coding Profiles & Extracurriculars",
      "description": "Objective indicators of problem-solving dedication and peer collaboration.",
      "keywords": [
        "LeetCode Problem Solving",
        "GeeksforGeeks",
        "HackerRank Problem Solving",
        "Technical Club Member",
        "Coding Competitions",
        "Peer Mentorship",
        "Agile Teamwork"
      ]
    }
  ],
  "googleXyzExamples": [
    {
      "title": "College Hackathon Finalist Project",
      "formula": "Built a collaborative campus study-group web app in React and Firebase during a 36-hour hackathon, ranking in the Top 5 out of 80 competing university teams.",
      "explanation": "Provides clear competitive context (Top 5 of 80 teams) and highlights fast-paced delivery (36-hour hackathon)."
    },
    {
      "title": "Data Structures Problem-Solving Achievement",
      "formula": "Solved 250+ algorithmic data structure problems across LeetCode and GeeksforGeeks, maintaining an active 60-day problem-solving streak.",
      "explanation": "Demonstrates self-driven dedication and algorithmic competence without requiring prior corporate job experience."
    }
  ],
  "commonMistakes": [
    "Using a 2-page resume when 1 concise page is expected for university internship candidates.",
    "Listing vague high-school achievements instead of collegiate software projects and technical coursework.",
    "Omitting hyperlinks to project source code on GitHub, leaving recruiters unable to verify technical claims."
  ]
},

  'microsoft-sde-fresher': {
    slug: 'microsoft-sde-fresher',
    roleTitle: 'Microsoft SDE Fresher & New Graduate',
    shortTitle: 'Microsoft SDE',
    seoTitle: 'Microsoft SDE Fresher ATS Resume Keywords – Checklist & Guide',
    metaDescription: 'Essential ATS resume keywords, C# .NET, Azure, DSA, and system design bullets for Microsoft SDE fresher campus and off-campus hiring. 100% free checklist.',
    overview: 'Microsoft SDE hiring focuses on strong DSA fundamentals, object-oriented design, and cloud-native development. Resumes need measurable project impact and clear evidence of system thinking over mere coursework lists.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Does the resume show strong DSA fundamentals with LeetCode or competitive programming evidence?",
      "Are C#, .NET, TypeScript, or Python projects tied to measurable outcomes or GitHub repositories?",
      "Is Azure, cloud services, or distributed systems exposure explicitly mentioned?"
    ],
    atsFormattingAdvice: "Microsoft ATS systems parse single-column resumes most reliably. Avoid multi-column skill bars and graphical ratings. Use bold section headers like 'Technical Skills', 'Projects', and 'Education' in a clean sans-serif font.",
    categories: [
      {
        categoryName: 'Core Languages & Runtimes',
        description: 'Primary languages evaluated in Microsoft SDE interviews and OA rounds.',
        keywords: ['C#', '.NET Core', 'TypeScript', 'Python', 'Java', 'C++', 'JavaScript', 'SQL']
      },
      {
        categoryName: 'Azure & Cloud Infrastructure',
        description: 'Microsoft cloud platform services that signal cloud-native readiness.',
        keywords: ['Microsoft Azure', 'Azure Functions', 'Azure Blob Storage', 'Azure DevOps', 'Azure Kubernetes Service (AKS)', 'CosmosDB', 'Active Directory']
      },
      {
        categoryName: 'System Design & Architecture',
        description: 'Concepts tested in Microsoft SDE design rounds.',
        keywords: ['Distributed Systems', 'Microservices Architecture', 'REST APIs', 'Event-Driven Architecture', 'Load Balancing', 'Caching (Redis)', 'Message Queues']
      },
      {
        categoryName: 'DSA & Problem Solving',
        description: 'Algorithmic competence signals valued in Microsoft OA and coding interviews.',
        keywords: ['Data Structures & Algorithms', 'Dynamic Programming', 'Graph Algorithms', 'Tree Traversal', 'Binary Search', 'Competitive Programming', 'LeetCode']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Azure Cloud Migration Project',
        formula: 'Migrated a monolithic college project to Azure microservices using .NET 8 and Azure Service Bus, reducing simulated latency by 40% under load testing with 500 concurrent users.',
        explanation: 'Demonstrates cloud-native thinking, Microsoft tech stack fluency, and quantified performance improvement.'
      },
      {
        title: 'Competitive Programming Achievement',
        formula: 'Ranked in the top 3% globally on LeetCode (500+ problems solved) with consistent participation in Microsoft-sponsored coding contests.',
        explanation: 'Provides objective algorithmic competence signal valued in Microsoft SDE screening.'
      }
    ],
    commonMistakes: [
      "Using Java-only projects when Microsoft heavily evaluates C# and .NET ecosystem fluency.",
      "Omitting Azure or cloud experience, which is a differentiator even for fresher SDE roles.",
      "Listing DSA without quantifiable proof (e.g., LeetCode rating, contest rank, or problem count)."
    ]
  },

  'react-developer-fresher': {
    slug: 'react-developer-fresher',
    roleTitle: 'React.js Developer Fresher & Frontend Engineer',
    shortTitle: 'React Developer',
    seoTitle: 'React Developer Fresher ATS Resume Keywords – Checklist & Guide',
    metaDescription: 'Top React.js fresher ATS resume keywords, hooks, Redux, REST APIs, and frontend engineering bullets with quantifiable achievement examples. Free checklist.',
    overview: 'React developer ATS filters look for component architecture fluency, state management patterns, performance optimization evidence, and API integration skills. Generic "HTML/CSS/JS" resumes fail modern frontend ATS filters.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Does the resume list React-specific concepts (hooks, context, component lifecycle) beyond just 'React'?",
      "Are portfolio projects linked with live URLs or GitHub repositories?",
      "Is performance optimization (lazy loading, code splitting, Lighthouse score) mentioned with metrics?"
    ],
    atsFormattingAdvice: "Frontend developer resumes are often over-designed with multi-column layouts and CSS-mimicking visual formats. These break ATS text extraction. Use a clean single-column layout and list frameworks as plain comma-separated text under a 'Technical Skills' section.",
    categories: [
      {
        categoryName: 'Core React Ecosystem',
        description: 'React-specific concepts that signal genuine framework proficiency.',
        keywords: ['React.js', 'React Hooks (useState, useEffect, useCallback)', 'React Router', 'Context API', 'Redux Toolkit', 'Next.js', 'Server-Side Rendering (SSR)', 'React Query']
      },
      {
        categoryName: 'Frontend Languages & Styling',
        description: 'Base web technologies and styling systems expected in modern frontend roles.',
        keywords: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'SASS/SCSS', 'Responsive Design', 'CSS Grid & Flexbox']
      },
      {
        categoryName: 'API Integration & State',
        description: 'Backend communication and data management patterns.',
        keywords: ['REST API Integration', 'Axios', 'Fetch API', 'GraphQL', 'WebSockets', 'JWT Authentication', 'OAuth 2.0']
      },
      {
        categoryName: 'Build Tools & Performance',
        description: 'Toolchain and optimization skills that differentiate senior-ready freshers.',
        keywords: ['Vite', 'Webpack', 'Jest & React Testing Library', 'Lazy Loading', 'Code Splitting', 'Lighthouse Performance Score', 'Web Vitals (LCP, FID, CLS)', 'Git & GitHub']
      }
    ],
    googleXyzExamples: [
      {
        title: 'React Portfolio Project Performance',
        formula: 'Built a job-search aggregator in React 18 and Next.js with server-side rendering, achieving a Lighthouse performance score of 96 and reducing first contentful paint from 3.2s to 0.9s.',
        explanation: 'Provides concrete, measurable frontend performance metrics that ATS systems and hiring managers both value.'
      },
      {
        title: 'State Management Implementation',
        formula: 'Refactored a React e-commerce cart from prop drilling to Redux Toolkit, reducing unnecessary re-renders by 60% and cutting component file size by 35% across 12 components.',
        explanation: 'Demonstrates architectural decision-making and measurable impact on codebase quality.'
      }
    ],
    commonMistakes: [
      "Listing 'React' without specifying version, hooks usage, or component patterns — ATS systems treat this as a generic term.",
      "Omitting TypeScript, which is now standard in most React job descriptions and filtered by ATS.",
      "No live project URLs or GitHub links, making it impossible for recruiters to verify frontend claims."
    ]
  },

  'machine-learning-engineer': {
    slug: 'machine-learning-engineer',
    roleTitle: 'Machine Learning Engineer & AI Researcher',
    shortTitle: 'ML Engineer',
    seoTitle: 'ML Engineer ATS Resume Keywords – Checklist & Guide | ATSCheck',
    metaDescription: 'Top machine learning engineer ATS resume keywords, PyTorch, TensorFlow, MLOps, and model deployment bullets for freshers and experienced candidates. Free checklist.',
    overview: 'ML engineer ATS filters screen for specific framework fluency (PyTorch vs TensorFlow), model deployment experience, dataset scale, and measurable model performance metrics. Vague "AI/ML experience" phrases score near zero.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Does the resume quantify model performance with industry metrics (accuracy %, F1-score, AUC-ROC, BLEU score)?",
      "Is production deployment experience (REST API serving, Docker, cloud ML services) mentioned?",
      "Are specific datasets, parameter counts, or training compute scales referenced?"
    ],
    atsFormattingAdvice: "ML resumes often embed LaTeX-formatted mathematical notation or PDF-exported Jupyter notebooks. These are completely unreadable by ATS parsers. Use plain text for all technical skills and spell out acronyms (e.g., 'Convolutional Neural Network (CNN)') at least once.",
    categories: [
      {
        categoryName: 'ML Frameworks & Libraries',
        description: 'Core deep learning and ML frameworks that ATS systems explicitly filter for.',
        keywords: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Keras', 'Hugging Face Transformers', 'JAX', 'XGBoost', 'LightGBM']
      },
      {
        categoryName: 'Model Types & Architectures',
        description: 'Specific model families and architectures that signal specialization depth.',
        keywords: ['Large Language Models (LLMs)', 'Transformer Architecture', 'Convolutional Neural Networks (CNN)', 'Recurrent Neural Networks (RNN)', 'Reinforcement Learning (RL)', 'Generative Adversarial Networks (GANs)', 'Diffusion Models', 'RAG (Retrieval-Augmented Generation)']
      },
      {
        categoryName: 'MLOps & Model Deployment',
        description: 'Production deployment and model lifecycle management skills.',
        keywords: ['MLflow', 'Weights & Biases (W&B)', 'Docker', 'Kubernetes', 'FastAPI Model Serving', 'AWS SageMaker', 'Google Vertex AI', 'Model Quantization', 'ONNX']
      },
      {
        categoryName: 'Data Engineering & Python Stack',
        description: 'Data pipeline and scientific computing skills foundational to ML roles.',
        keywords: ['Python', 'NumPy', 'Pandas', 'Apache Spark', 'SQL', 'Data Preprocessing', 'Feature Engineering', 'A/B Testing', 'Statistical Modeling']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Fine-tuned LLM for Domain Task',
        formula: 'Fine-tuned a Llama 3.1 8B model on a 50K domain-specific QA dataset using LoRA adapters, achieving 91.2% answer accuracy versus 74.3% zero-shot baseline on held-out evaluation set.',
        explanation: 'Provides specific model, technique, dataset scale, and quantified accuracy improvement — exactly what ML ATS filters and hiring managers look for.'
      },
      {
        title: 'Production Model Deployment',
        formula: 'Deployed a scikit-learn fraud detection classifier as a FastAPI microservice on AWS SageMaker, reducing inference latency from 420ms to 38ms through ONNX quantization and batch processing.',
        explanation: 'Demonstrates full MLOps cycle from training to production with concrete latency metrics.'
      }
    ],
    commonMistakes: [
      "Listing 'Machine Learning' as a skill without specifying frameworks, model types, or measurable outcomes.",
      "No mention of MLOps, deployment, or production experience — research-only profiles are deprioritized for engineer roles.",
      "Omitting dataset scale or model performance benchmarks, leaving hiring managers unable to gauge project scope."
    ]
  },

  'data-engineer-fresher': {
    slug: 'data-engineer-fresher',
    roleTitle: 'Data Engineer Fresher & ETL Developer',
    shortTitle: 'Data Engineer',
    seoTitle: 'Data Engineer Fresher ATS Resume Keywords – Checklist & Guide',
    metaDescription: 'Target data engineer fresher ATS keywords, Apache Spark, Kafka, Airflow, SQL pipelines, and ETL engineering bullets for campus and tech hiring. Free ATS scan.',
    overview: 'Data engineer ATS systems filter specifically for pipeline orchestration tools, distributed processing frameworks, and cloud data warehouse experience. Generic SQL skills alone will not clear modern data engineering ATS filters.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Does the resume mention specific pipeline orchestration tools (Airflow, Prefect, dbt)?",
      "Is data volume or throughput scale quantified (e.g., GB/day, millions of records)?",
      "Are cloud data warehouse platforms (BigQuery, Snowflake, Redshift) explicitly listed?"
    ],
    atsFormattingAdvice: "Data engineering resumes frequently include complex ERD diagrams or pipeline architecture images embedded as screenshots. These are entirely invisible to ATS text parsers. Describe pipeline architectures in plain text bullet points with measurable throughput numbers.",
    categories: [
      {
        categoryName: 'Pipeline & Orchestration',
        description: 'ETL/ELT workflow management tools that ATS filters for data engineer roles.',
        keywords: ['Apache Airflow', 'Apache Kafka', 'Apache Spark', 'dbt (Data Build Tool)', 'Prefect', 'Luigi', 'Apache Flink', 'Databricks']
      },
      {
        categoryName: 'Cloud Data Warehouses & Storage',
        description: 'Cloud-native storage and analytics platforms for scalable data engineering.',
        keywords: ['Google BigQuery', 'Snowflake', 'Amazon Redshift', 'Azure Synapse Analytics', 'AWS S3', 'Delta Lake', 'Apache Iceberg', 'Parquet Format']
      },
      {
        categoryName: 'Languages & Query Engines',
        description: 'Programming and query languages expected in data engineering pipelines.',
        keywords: ['Python', 'SQL (Advanced)', 'PySpark', 'Scala', 'Bash Scripting', 'dbt SQL', 'HiveQL', 'Presto/Trino']
      },
      {
        categoryName: 'Data Quality & Monitoring',
        description: 'Data observability and quality assurance practices for production pipelines.',
        keywords: ['Great Expectations', 'Data Quality Validation', 'Pipeline Monitoring', 'SLA Management', 'Data Lineage', 'Apache Atlas', 'Prometheus & Grafana']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Batch ETL Pipeline Performance',
        formula: 'Built an Apache Spark ETL pipeline on Databricks processing 15 GB of daily log data, reducing nightly batch runtime from 4.2 hours to 38 minutes through partition pruning and broadcast joins.',
        explanation: 'Quantifies data volume, runtime improvement, and specific Spark optimization techniques valued in data engineering hiring.'
      },
      {
        title: 'Real-Time Kafka Streaming Pipeline',
        formula: 'Designed a Kafka-to-BigQuery streaming pipeline ingesting 2M+ events per hour with less than 500ms end-to-end latency, enabling real-time dashboard refresh for a college capstone analytics project.',
        explanation: 'Demonstrates real-time systems thinking with concrete throughput and latency metrics.'
      }
    ],
    commonMistakes: [
      "Listing only SQL and Excel without mentioning distributed processing frameworks like Spark or Kafka.",
      "No data volume or pipeline throughput metrics — 'processed large datasets' is meaningless without scale.",
      "Omitting cloud data warehouse experience (BigQuery, Snowflake) which is now baseline for most data engineer job descriptions."
    ]
  },

  'goldman-sachs-analyst': {
    slug: 'goldman-sachs-analyst',
    roleTitle: 'Goldman Sachs Analyst & Investment Banking Associate',
    shortTitle: 'Goldman Sachs Analyst',
    seoTitle: 'Goldman Sachs Analyst ATS Resume Keywords – Checklist & Guide',
    metaDescription: 'Review Goldman Sachs analyst ATS resume keywords, financial modeling, Python quant skills, and investment banking bullets for campus recruitment. Free resume test.',
    overview: 'Goldman Sachs ATS systems for analyst roles screen for quantitative finance skills, financial modeling proficiency, programming languages (Python/SQL), and demonstrated analytical impact. Generic "finance background" phrases score poorly.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Does the resume quantify financial analysis outcomes (deal size, portfolio value, % return)?",
      "Are Python, SQL, or VBA listed alongside specific financial analysis use cases?",
      "Is relevant certification (CFA Level 1, Bloomberg Terminal, financial modeling) explicitly mentioned?"
    ],
    atsFormattingAdvice: "Finance resumes often use decorative borders, shading, and table-based layouts that look professional in PDF but fail ATS text extraction completely. Goldman Sachs recruiters use ATS systems that require clean single-column plain text parsing with standard section headers.",
    categories: [
      {
        categoryName: 'Financial Modeling & Valuation',
        description: 'Core quantitative finance skills evaluated in Goldman Sachs analyst screening.',
        keywords: ['DCF Valuation', 'LBO Modeling', 'Comparable Company Analysis (CCA)', 'Precedent Transaction Analysis', 'Three-Statement Financial Modeling', 'Sensitivity Analysis', 'Scenario Planning', 'Bloomberg Terminal']
      },
      {
        categoryName: 'Quantitative & Programming Skills',
        description: 'Technical skills that differentiate quantitative analysts in Goldman Sachs hiring.',
        keywords: ['Python (NumPy, Pandas)', 'SQL', 'VBA (Excel Macros)', 'R Statistical Computing', 'Monte Carlo Simulation', 'Risk Modeling', 'Quantitative Analysis', 'Stochastic Calculus Basics']
      },
      {
        categoryName: 'Markets & Products Knowledge',
        description: 'Financial products and market knowledge expected at Goldman Sachs analyst level.',
        keywords: ['Equity Research', 'Fixed Income', 'Derivatives', 'M&A Advisory', 'Capital Markets', 'IPO Process', 'Private Equity', 'Asset Management', 'Risk Management']
      },
      {
        categoryName: 'Reporting & Communication Tools',
        description: 'Presentation and data communication platforms used in investment banking.',
        keywords: ['Microsoft Excel (Advanced)', 'PowerPoint Pitch Decks', 'FactSet', 'Capital IQ', 'PitchBook', 'Refinitiv Eikon', 'Financial Reporting', 'Executive Presentations']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Investment Research Project',
        formula: 'Built a DCF and comparable company valuation model for a 3-stock equity research report on Indian EV sector, projecting 18-month price targets within 12% variance of actual Bloomberg consensus.',
        explanation: 'Provides a specific valuation methodology, sector context, and objective accuracy benchmark.'
      },
      {
        title: 'Python Financial Analysis',
        formula: 'Automated a weekly portfolio performance attribution report using Python (Pandas, Matplotlib), reducing manual Excel preparation time from 6 hours to 25 minutes for a college investment club managing ₹5L AUM.',
        explanation: 'Quantifies time savings and demonstrates Python applied to real financial analysis — a key Goldman Sachs differentiator.'
      }
    ],
    commonMistakes: [
      "Listing 'financial analysis' without specifying the valuation methodology or modeling tool used.",
      "No programming or quantitative skills listed — Goldman Sachs analyst roles now require Python or SQL proficiency.",
      "Omitting deal size, portfolio AUM, or financial metrics that give scope context to analytical achievements."
    ]
  },

  'mba-fresher-resume': {
    slug: 'mba-fresher-resume',
    roleTitle: 'MBA Fresher & Business Management Graduate',
    shortTitle: 'MBA Fresher',
    seoTitle: 'MBA Fresher ATS Resume Keywords – Checklist & Guide | ATSCheck',
    metaDescription: 'Essential MBA fresher ATS resume keywords for consulting, finance, and operations roles. Strategy, analytics, leadership bullets and formatting guide. Free ATS check.',
    overview: 'MBA fresher ATS filters for consulting, finance, and operations roles screen for leadership impact, quantified business outcomes, strategic project scope, and cross-functional team evidence. Generic soft-skill resumes are auto-filtered.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Does every bullet point quantify business impact (revenue, cost savings, % improvement, team size)?",
      "Are case competition results or consulting project outcomes explicitly mentioned with measurable outcomes?",
      "Is specialization (Finance, Marketing, Strategy, Operations) consistently reflected in keywords?"
    ],
    atsFormattingAdvice: "MBA resumes often feature decorative horizontal lines, logo-heavy headers, and graphical competency charts. These break ATS parsing. Use a clean, single-column reverse-chronological format with bold section headers and plain text bullet points starting with strong action verbs.",
    categories: [
      {
        categoryName: 'Strategy & Consulting',
        description: 'Management consulting and strategic planning keywords for MBA roles.',
        keywords: ['Strategic Planning', 'Business Case Development', 'Go-to-Market Strategy', 'Market Entry Analysis', 'Competitive Intelligence', 'McKinsey Problem-Solving Framework', 'Business Process Optimization', 'Executive Stakeholder Management']
      },
      {
        categoryName: 'Finance & Analytics',
        description: 'Quantitative finance and data analytics skills for MBA finance specialization.',
        keywords: ['Financial Modeling', 'P&L Management', 'Budget Planning & Forecasting', 'ROI Analysis', 'SQL Data Analysis', 'Tableau / Power BI', 'Excel Financial Modeling', 'Variance Analysis']
      },
      {
        categoryName: 'Operations & Supply Chain',
        description: 'Operations management keywords for MBA operations and supply chain roles.',
        keywords: ['Supply Chain Optimization', 'Process Improvement (Lean / Six Sigma)', 'Inventory Management', 'Vendor Negotiation', 'Project Management (PMP / Agile)', 'Cross-Functional Team Leadership', 'KPI Dashboard Design', 'ERP Systems (SAP / Oracle)']
      },
      {
        categoryName: 'Marketing & Growth',
        description: 'Marketing strategy and growth keywords for MBA marketing specialization.',
        keywords: ['Brand Strategy', 'Digital Marketing', 'Customer Segmentation', 'Consumer Insights', 'Go-to-Market Campaigns', 'CRM (Salesforce)', 'B2B Sales Strategy', 'Market Research & Sizing']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Strategy Consulting Project Impact',
        formula: 'Led a 4-member MBA consulting team for a live market-entry project for an FMCG client, delivering a 3-scenario GTM strategy that the client adopted for a ₹2 Cr product launch in Tier-2 cities.',
        explanation: 'Shows leadership scope (team size), real client context, strategic deliverable, and financial scale of impact.'
      },
      {
        title: 'Operations Efficiency Achievement',
        formula: 'Redesigned procurement workflow for a college canteen using Lean principles, reducing average order-to-delivery cycle time by 42% and cutting monthly inventory waste by ₹18,000.',
        explanation: 'Applies MBA operations frameworks to a real (even if campus) context with quantified financial and time impact.'
      }
    ],
    commonMistakes: [
      "Using soft-skill-only bullets ('strong communicator', 'team player') with zero quantified business impact.",
      "No specialization keywords — MBA resumes must reflect the target function (Consulting / Finance / Marketing) consistently throughout.",
      "Listing MBA GPA without case competition wins, live project outcomes, or leadership roles that signal readiness for analyst-level responsibility."
    ]
  },
  fresher_resume_format: {
    roleTitle: 'Fresher Resume Format',
    metaDescription: 'Best fresher resume format for ATS systems. Keywords, action verbs, and formatting rules for Indian graduates targeting IT, finance, and consulting roles. Free check.',
    overview: 'Indian fresher resumes must follow a strict ATS-compatible format: reverse-chronological single-column layout, 1-page maximum, plain section headers (Education, Projects, Skills, Internship), and no tables, columns, or graphics. ATS bots parse text top-to-bottom — formatting errors cause 100% rejection before a human ever reads it.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Is the resume exactly 1 page? Freshers with 1+ pages are auto-screened down unless they have 2+ strong internships.",
      "Does every project bullet start with a strong action verb and include a measurable outcome (users, % improvement, tech stack)?",
      "Are skills listed as a plain comma-separated list under a 'Technical Skills' header — not in a graphical bar chart or column format?"
    ],
    atsFormattingAdvice: "The most common fresher ATS failure is using a two-column layout (skills column on left, experience on right). ATS bots read left-to-right, top-to-bottom — two columns become garbled. Use a single-column layout: Name → Contact → Education → Projects/Internship → Skills. No tables, no text boxes, no colour-coded skill bars.",
    categories: [
      {
        categoryName: 'Core Technical Skills',
        description: 'Programming languages and tools every IT fresher must list by domain.',
        keywords: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'HTML/CSS', 'React.js', 'Node.js', 'Git & GitHub', 'REST APIs', 'Linux/Bash', 'Data Structures & Algorithms']
      },
      {
        categoryName: 'Projects & Internships',
        description: 'Action verbs and outcome phrases for project bullets.',
        keywords: ['Developed', 'Built', 'Designed', 'Implemented', 'Deployed', 'Optimized', 'Reduced latency by', 'Increased user engagement by', 'Automated', 'Integrated', 'Published on GitHub', 'Live demo at']
      },
      {
        categoryName: 'Certifications & Courses',
        description: 'High-value certifications that boost ATS score for freshers.',
        keywords: ['AWS Cloud Practitioner', 'Google Cloud Associate', 'Meta Front-End Developer (Coursera)', 'freeCodeCamp Full Stack', 'Hackerrank Python Gold', 'LeetCode 200+ problems solved', 'NPTEL Data Science', 'Infosys Springboard']
      },
      {
        categoryName: 'Soft Skills (ATS-Safe Format)',
        description: 'Soft skills only when backed by evidence — not standalone filler.',
        keywords: ['Led a team of 4', 'Presented to 200+ attendees', 'Mentored 10 juniors', 'Coordinated 3-week sprint', 'Won 1st at college hackathon', 'Published technical blog', 'Open source contributor (GitHub stars)']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Web App Project Bullet',
        formula: 'Built a full-stack expense tracker using React.js and Node.js with JWT authentication, achieving 300+ active users within 2 weeks of deployment on Vercel.',
        explanation: 'Demonstrates full-stack competency, tech stack specificity, and real usage traction — all within a single concise bullet.'
      },
      {
        title: 'College Internship Achievement',
        formula: 'Automated daily sales report generation for a 50-employee SME using Python and Google Sheets API, reducing manual reporting effort by 3 hours/day.',
        explanation: 'Even a small internship becomes impactful when quantified with hours saved and business context.'
      }
    ],
    commonMistakes: [
      "Using a two-column layout — ATS bots garble multi-column resumes. Use a single-column format only.",
      "Listing skills as graphical bars or pie charts — these are images and ATS bots cannot read them. Use plain text lists.",
      "Writing project bullets as descriptions ('This project does X') instead of achievement bullets starting with action verbs and measurable outcomes."
    ]
  },
  entry_level_software_engineer: {
    roleTitle: 'Entry Level Software Engineer',
    metaDescription: 'Top ATS resume keywords for entry-level software engineers. Java, Python, DSA, system design, and internship bullet formulas for campus hiring. Free ATS scan.',
    overview: 'Entry-level SWE ATS systems at FAANG, product startups, and Indian MNCs filter specifically for verified technical depth: DSA problem-solving volume (LeetCode count), internship impact bullets, full-stack project deployments, and competitive programming rankings. Generic skill lists are discarded — specificity wins.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Is LeetCode/Codeforces/HackerRank rating or problem-solving volume explicitly mentioned (e.g., 'LeetCode: 300+ problems, Knight rating')?",
      "Does every project or internship bullet have a live URL, GitHub link, or measurable user/performance metric?",
      "Are system design keywords (REST API, microservices, caching, database indexing) mentioned even at a basic level for SDE-2 aspirants?"
    ],
    atsFormattingAdvice: "Entry-level SWE resumes should be strictly 1 page. Lead with Education (if CGPA ≥ 7.5) or a Projects section. Avoid an Objective statement — replace with a 2-line 'Technical Profile' that lists your strongest stack and highest achievement. Skills section must list languages, frameworks, databases, and tools in separate lines — not one giant comma-separated paragraph.",
    categories: [
      {
        categoryName: 'Languages & Core CS',
        description: 'Programming languages and CS fundamentals for SWE roles.',
        keywords: ['Java', 'Python', 'C++', 'JavaScript / TypeScript', 'Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'DBMS & SQL', 'Object-Oriented Programming', 'System Design Basics', 'Complexity Analysis (Big-O)']
      },
      {
        categoryName: 'Frameworks & Tools',
        description: 'Full-stack and backend frameworks in demand for entry-level hiring.',
        keywords: ['React.js', 'Node.js / Express', 'Spring Boot', 'Django / Flask', 'REST & GraphQL APIs', 'PostgreSQL / MySQL', 'MongoDB', 'Redis (caching)', 'Docker', 'Git & CI/CD (GitHub Actions)', 'AWS / GCP basics']
      },
      {
        categoryName: 'Competitive Programming',
        description: 'Competitive programming credentials that bypass ATS and impress screeners.',
        keywords: ['LeetCode Knight / Guardian', 'Codeforces Specialist+', 'Google Kickstart participant', 'ICPC Regional qualifier', 'CodeChef 4-star+', 'HackerRank Gold (Problem Solving)', '300+ LeetCode problems solved', 'CodeNation finalist']
      },
      {
        categoryName: 'Internship & Project Impact',
        description: 'Bullet formula keywords for quantifying internship and project results.',
        keywords: ['Reduced API latency by 40%', 'Served 10,000 DAU', 'Deployed to production', 'Automated 500+ test cases', 'Reduced build time by 60%', 'Merged 15 PRs', 'Open source contributions', 'Scaled to 1M+ requests/day']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Internship Performance Bullet',
        formula: 'Optimized a critical SQL query in the billing microservice at XYZ Corp (internship), reducing average response time from 1.8s to 240ms and cutting monthly cloud costs by $600.',
        explanation: 'Pairs a specific technical action (SQL optimization) with a before/after metric and business cost impact — the gold standard for entry-level SWE bullets.'
      },
      {
        title: 'Side Project Achievement',
        formula: 'Built a URL shortener SaaS (React + Node.js + Redis) handling 50,000 redirects/month, deployed on AWS EC2 with a custom domain, 200+ GitHub stars.',
        explanation: 'Side project becomes credible with scale metrics (50k/month), architecture specifics (Redis for caching), and community validation (GitHub stars).'
      }
    ],
    commonMistakes: [
      "Listing skill names without depth signals — 'Python' alone is weak; 'Python (3+ years, FastAPI, pandas, NumPy, 150+ LeetCode problems)' is strong.",
      "No live links — entry-level candidates must offset lack of work experience with live project URLs, GitHub profiles, and competitive programming profiles.",
      "Applying with a 2-page resume as a fresher — this signals poor judgment to recruiters and breaks most ATS 1-page filters."
    ]
  },
  resume_keywords_no_experience: {
    roleTitle: 'Resume Keywords With No Experience',
    metaDescription: 'How to write ATS resume keywords with zero work experience. Projects, certifications, internships, and coursework bullet formulas for freshers. Free ATS checker.',
    overview: 'Zero work experience does NOT mean a weak ATS resume. ATS systems evaluate keyword density and evidence of skills — which can come from academic projects, open source, freelance work, certifications, and coursework. The goal is to substitute "Experience" evidence with "Applied Skills" evidence, using the same quantified bullet formula.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Is every project or coursework bullet quantified — number of users, GitHub stars, accuracy %, performance gain, or scope (team size, duration)?",
      "Are certifications from recognized platforms listed (Coursera, AWS, Google, Microsoft, LinkedIn Learning) with completion year?",
      "Does the resume include a GitHub profile URL and/or a portfolio site link above the fold (in the header contact section)?"
    ],
    atsFormattingAdvice: "With no experience, your section order matters enormously for ATS keyword density: (1) Education, (2) Projects, (3) Certifications, (4) Skills, (5) Extracurriculars. Never put Skills first — ATS systems weight keywords higher when they appear in context (project/experience bullets) vs. a standalone skills list. Lead your strongest project as the top item.",
    categories: [
      {
        categoryName: 'Academic Projects',
        description: 'Keywords for making academic and capstone projects ATS-ready.',
        keywords: ['Final Year Project', 'Capstone Project', 'Research Project', 'IEEE Publication', 'Thesis', 'Lab Implementation', 'Prototype', 'Proof of Concept (PoC)', 'GitHub Repository', 'Live Demo URL', 'Technical Documentation']
      },
      {
        categoryName: 'Certifications (No-Experience Boosters)',
        description: 'Certifications that signal skill without work experience.',
        keywords: ['AWS Certified Cloud Practitioner', 'Google IT Support (Coursera)', 'Meta Front-End Developer', 'IBM Data Science Professional', 'Microsoft Azure Fundamentals (AZ-900)', 'Google Data Analytics', 'Cisco CCNA (Networking)', 'TCS iON Career Edge']
      },
      {
        categoryName: 'Freelance & Volunteer Work',
        description: 'Non-traditional experience that counts as ATS keywords.',
        keywords: ['Freelance Web Developer', 'Upwork / Fiverr Profile', 'Open Source Contributor', 'Hackathon Winner', 'Technical Blog Author (Medium / Dev.to)', 'Community Teaching Assistant', 'NGO Tech Volunteer', 'College Tech Fest Organizer']
      },
      {
        categoryName: 'Coursework as Evidence',
        description: 'Relevant coursework keywords to list when no internship exists.',
        keywords: ['Relevant Coursework:', 'Data Structures & Algorithms', 'Database Management Systems', 'Machine Learning (Andrew Ng — Coursera)', 'Operating Systems', 'Software Engineering', 'Computer Networks', 'Web Development Bootcamp', 'Statistics & Probability']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Academic Project Bullet (No Experience)',
        formula: 'Developed a machine learning model for plant disease detection (CNN, TensorFlow) as a final year project, achieving 94.2% accuracy on a 10,000-image dataset — presented at ICETCS 2025 conference.',
        explanation: 'Academic project becomes professional-grade with accuracy metrics, dataset scale, tech stack specificity, and a public validation event (conference).'
      },
      {
        title: 'Freelance / Side Project Bullet',
        formula: 'Delivered 3 freelance WordPress sites for local SMEs via Upwork (5-star rated, $600 earned), implementing WooCommerce and SEO optimization that increased one client\'s organic traffic by 180%.',
        explanation: 'Even small freelance income, when quantified (dollar amount, star rating, client outcome), reads as real professional experience to ATS systems.'
      }
    ],
    commonMistakes: [
      "Listing 'No experience' as a section header or leaving the experience section blank — delete the section entirely and replace with 'Projects' or 'Academic Work'.",
      "Adding skills you cannot demonstrate — if you list Python but have no Python project, GitHub repo, or certification, ATS will rank you low when job description Python keywords are weighted.",
      "Ignoring certifications — AWS Cloud Practitioner (free tier exam) or Google IT Support (Coursera, ~$50) adds 3-4 high-value ATS keywords that candidates with real experience also carry."
    ]
  },
  canada_sde_fresher: {
    roleTitle: 'Canada SDE Fresher',
    metaDescription: 'ATS resume keywords for Indian freshers targeting Canada SDE roles. Cloud, full-stack, and distributed systems keywords for Canadian tech hiring. Free ATS check.',
    overview: 'Canadian tech hiring (Toronto, Vancouver, Waterloo tech corridor) uses Workday, Greenhouse, and Lever ATS systems — all heavily weighted toward cloud-native, distributed systems, and agile delivery keywords. Indian freshers applying for Canadian SDE roles must bridge the Indian academic context with Canadian workplace culture signals: team collaboration, agile sprints, accessibility compliance, and bilingual environment awareness.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Does the resume mention cloud provider experience (AWS / GCP / Azure) — Canadian tech roles almost universally require cloud basics even at entry level?",
      "Are agile/scrum keywords present (Sprint planning, Jira, Retrospectives, Kanban) — Canadian dev teams are agile-first?",
      "Is Canadian work authorization status clearly mentioned? (Study Permit / Post-Graduate Work Permit / Open Work Permit / Citizen / PR) — missing this causes immediate ATS flag."
    ],
    atsFormattingAdvice: "Canadian resumes do NOT include photo, date of birth, or marital status — these are legally restricted and including them triggers bias-rejection filters at progressive Canadian employers. Use a clean reverse-chronological format with the city of your Canadian institution prominently listed. If you studied in Canada, your university name is a strong signal — list it as 'University of Waterloo, Waterloo, ON' not just 'UWaterloo'.",
    categories: [
      {
        categoryName: 'Cloud & Infrastructure',
        description: 'Cloud-native skills prioritized by Canadian tech hiring.',
        keywords: ['AWS (EC2, S3, Lambda, RDS)', 'Google Cloud Platform (GKE, BigQuery)', 'Microsoft Azure (AZ-900 certified)', 'Docker & Kubernetes', 'Terraform (IaC)', 'CI/CD Pipelines (GitHub Actions, Jenkins)', 'Serverless Architecture', 'Cloud Cost Optimization']
      },
      {
        categoryName: 'Full-Stack & Backend',
        description: 'Full-stack technologies dominant in Canadian product companies.',
        keywords: ['TypeScript / JavaScript (ES6+)', 'React.js / Next.js', 'Node.js / Express', 'Python (FastAPI / Django)', 'Go (Golang basics)', 'PostgreSQL / MySQL', 'MongoDB / DynamoDB', 'GraphQL APIs', 'Microservices', 'Event-Driven Architecture (Kafka)']
      },
      {
        categoryName: 'Agile & Collaboration',
        description: 'Workplace culture signals valued in Canadian engineering teams.',
        keywords: ['Agile / Scrum methodology', 'Jira & Confluence', 'Sprint planning & retrospectives', 'Code review (GitHub PRs)', 'Pair programming', 'Technical documentation', 'Cross-functional collaboration', 'Accessibility (WCAG 2.1)']
      },
      {
        categoryName: 'Canadian Market Signals',
        description: 'Keywords that signal Canadian market awareness.',
        keywords: ['Post-Graduate Work Permit (PGWP)', 'Co-op experience', 'University of Waterloo / UofT / UBC', 'Canadian equivalent projects', 'Open-source contributions (Canadian communities)', 'Hackathons (DeltaHacks, QHacks, nwHacks)', 'OSAP / WES credential evaluation']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Co-op / Internship Achievement (Canadian Context)',
        formula: 'During a 4-month Shopify co-op term, refactored the checkout service\'s Redis caching layer (Node.js), reducing average cart-load latency by 310ms and contributing to a 2.1% Black Friday conversion rate improvement.',
        explanation: 'Canadian employers heavily weight co-op experience. Business impact (conversion rate) + technical specificity (Redis, Node.js) + Canadian company name = top-tier entry-level bullet.'
      },
      {
        title: 'Cloud Project for Canadian Market',
        formula: 'Deployed a serverless expense-splitting app (AWS Lambda + DynamoDB + React Native) handling 5,000 monthly active users across Canada and India, with PIPEDA-compliant data storage in the ca-central-1 region.',
        explanation: 'Referencing Canadian privacy law (PIPEDA) and AWS Canadian region shows domain awareness that differentiates Indian freshers from generic global applicants.'
      }
    ],
    commonMistakes: [
      "Including a photo on a Canadian resume — this triggers discrimination filters at large Canadian employers and signals unfamiliarity with Canadian workplace norms.",
      "No cloud experience — almost every Canadian SDE job description lists AWS/GCP/Azure as required or nice-to-have. Build even a beginner cloud project before applying.",
      "Omitting Canadian work authorization status — without PGWP or open permit mention, ATS systems at smaller companies may auto-reject international applicants."
    ]
  },
  uk_graduate_resume: {
    roleTitle: 'UK Graduate Resume',
    metaDescription: 'ATS resume keywords for UK graduate tech and business roles. Python, cloud, fintech, and consulting bullets tailored to British graduate hiring. Free resume check.',
    overview: 'UK graduate hiring operates on a "competency + commercial awareness" model: ATS systems at Deloitte, Goldman Sachs, Accenture, and UK tech scale-ups filter for specific competency framework keywords (STAR method evidence) alongside technical depth. Fintech is particularly dominant in London — Revolut, Monzo, Wise, and Lloyds Bank all hire Indian international graduates in large volumes.',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Is 'commercial awareness' demonstrated through any bullet (market research, business impact, revenue contribution, cost savings)?",
      "Does the resume reference UK-relevant experience (UK university, UK placement year, UK society leadership)?",
      "Is UK work authorization status mentioned? (Graduate Route visa / Skilled Worker visa / British national / Pre-settled/settled status)"
    ],
    atsFormattingAdvice: "UK CVs (they call it a CV, not resume) are typically 1-2 pages for graduates. Unlike the US, a 2-page UK graduate CV is acceptable if you have a placement year. Use a clean Arial or Calibri font, A4 page size, and include a personal statement (2-3 lines) at the top summarising your target role and strongest credential. Do NOT include a photo — same as Canada, UK equality law discourages this.",
    categories: [
      {
        categoryName: 'Tech & Engineering (UK Fintech Focus)',
        description: 'Technical skills prioritized by UK fintech and tech scale-ups.',
        keywords: ['Python (pandas, NumPy, FastAPI)', 'Java / Kotlin', 'React.js / TypeScript', 'SQL & NoSQL databases', 'AWS / GCP certified', 'Docker & Kubernetes', 'REST APIs & microservices', 'Apache Kafka', 'Open Banking API (PSD2)', 'Terraform', 'CI/CD pipelines']
      },
      {
        categoryName: 'Consulting & Business',
        description: 'Keywords for UK graduate consulting and business analyst roles.',
        keywords: ['Commercial awareness', 'STAR method', 'Market sizing', 'Business case development', 'PowerPoint / Excel financial modelling', 'Client-facing communication', 'Case study analysis', 'McKinsey / BCG problem-solving frameworks', 'ESG and sustainability reporting', 'UK regulatory environment (FCA, PRA)']
      },
      {
        categoryName: 'UK Academic & Extracurricular Signals',
        description: 'UK-specific credentials that boost ATS ranking.',
        keywords: ['Russell Group university (Oxbridge, Imperial, UCL, LSE, Warwick)', 'Industrial Placement Year', 'Year in Industry (YiI)', 'Target university society (Investment Society, Tech Society)', 'UK hackathon (HackKing\'s, Hack the Burgh)', 'UK scholarship (Chevening, Commonwealth)', 'First-class / 2:1 degree classification']
      },
      {
        categoryName: 'Work Authorization & Mobility',
        description: 'UK visa and mobility signals for international graduates.',
        keywords: ['UK Graduate Route visa (2-year)', 'Skilled Worker visa sponsorship eligible', 'London-based', 'Willing to relocate within UK', 'British national', 'Right to work in UK']
      }
    ],
    googleXyzExamples: [
      {
        title: 'UK Placement Year Achievement',
        formula: 'During a 12-month placement at Barclays (London), built a Python-based risk flagging microservice integrated with the core banking ledger, processing 2M+ daily transactions with 99.98% uptime and reducing manual review workload by 40%.',
        explanation: 'UK placement years are highly valued. Financial sector context (Barclays, risk flagging) + system scale (2M transactions) + reliability metric (uptime) = standout entry-level bullet.'
      },
      {
        title: 'UK Consulting / Case Competition',
        formula: 'Led a 4-person team at a National Deloitte Case Challenge, delivering a market-entry strategy for an FMCG brand expanding into South Asian markets, winning regional runner-up among 120+ teams.',
        explanation: 'UK consulting recruiters scan for case competition experience. Named employer (Deloitte), competitive scope (120+ teams), and business domain (market entry) all hit ATS filters.'
      }
    ],
    commonMistakes: [
      "Using 'resume' instead of 'CV' in the document header — signals unfamiliarity with UK hiring conventions to human reviewers (ATS doesn't care, but recruiters notice).",
      "No commercial awareness evidence — UK graduate recruiters (especially consulting, banking, and Big 4) filter for 'commercial awareness' as a mandatory competency. Add one bullet per role showing business impact.",
      "Submitting a US-formatted 1-page resume for UK roles that expect 1-2 pages — UK hiring managers reading a 1-page CV from a candidate with a placement year assume they have nothing to show."
    ]
  },
  singapore_tech_fresher: {
    roleTitle: 'Singapore Tech Fresher',
    metaDescription: 'ATS resume keywords for Indian freshers targeting Singapore SDE, data, and product roles. Cloud, fintech, and startup stack bullets for Singapore hiring. Free check.',
    overview: 'Singapore\'s tech ecosystem (Southeast Asia\'s Silicon Valley) is dominated by fintech (Grab, Sea, Revolut APAC), banking tech (DBS, OCBC, Citibank APAC), and global MNC hubs (Google, Meta, Bytedance APAC). Indian freshers target Singapore via Employment Pass sponsorship, NUS/NTU alumni networks, and IIT/IIM-to-Singapore MNC pipelines. ATS systems here heavily weight cloud-native skills, Python/Go for backend, and bilingual capability (English + regional language).',
    starterTemplateKey: 'software_engineer',
    recruiterScreeningChecklist: [
      "Is Singapore or APAC work eligibility mentioned? (Employment Pass eligible, Dependant's Pass, Singapore PR application in progress)",
      "Does the resume include APAC-relevant projects or context — not just US/EU-centric examples?",
      "Are fintech-specific keywords present? Singapore is Asia's fintech capital — payment systems, digital wallets, and open banking are core hiring areas."
    ],
    atsFormattingAdvice: "Singapore resumes follow a hybrid UK/US format: 1 page for freshers, 2 pages for 2+ years experience. Unlike India, Singaporean ATS systems at large banks (DBS, OCBC) expect a 'Professional Summary' at the top. Photos are optional (more acceptable than in UK/Canada, but not required). Use Singapore English spelling (colour, optimise — not color, optimize) if applying to government-linked companies (GLCs).",
    categories: [
      {
        categoryName: 'Fintech & Banking Tech',
        description: 'Keywords for Singapore fintech and banking technology roles.',
        keywords: ['Payment Gateway Integration (Stripe, PayNow, GrabPay)', 'Open Banking API', 'Know Your Customer (KYC) Automation', 'Anti-Money Laundering (AML) systems', 'Digital Wallet (e-wallet)', 'Blockchain (Hyperledger / Ethereum basics)', 'Core Banking Systems', 'MAS regulatory compliance awareness', 'Real-time payment systems (FAST, PayNow, NETS)']
      },
      {
        categoryName: 'Cloud & Backend (APAC Stack)',
        description: 'Cloud and backend technologies dominant in Singapore tech companies.',
        keywords: ['AWS (ap-southeast-1 region experience)', 'Google Cloud Platform', 'Go (Golang)', 'Python (FastAPI, Django)', 'Java (Spring Boot)', 'Kubernetes & Docker', 'Apache Kafka (event streaming)', 'Redis', 'PostgreSQL / Aurora', 'gRPC / Protocol Buffers', 'Terraform', 'CI/CD (Jenkins, GitLab)']
      },
      {
        categoryName: 'Data & ML (Grab / Sea Stack)',
        description: 'Data engineering and ML keywords for Grab, Sea, Shopee, and similar companies.',
        keywords: ['Apache Spark', 'Hadoop / Hive', 'Airflow (data pipelines)', 'dbt (data build tool)', 'BigQuery / Redshift', 'MLflow (experiment tracking)', 'Python (pandas, scikit-learn, XGBoost)', 'A/B Testing frameworks', 'Feature engineering', 'Recommendation systems', 'Fraud detection ML models']
      },
      {
        categoryName: 'Singapore Market Signals',
        description: 'Singapore-specific credentials and signals for ATS and recruiters.',
        keywords: ['Employment Pass (EP) eligible', 'NUS / NTU alumni', 'IIT to Singapore pipeline', 'APAC market experience', 'Mandarin / Tamil proficiency (bonus for client-facing)', 'Smart Nation Singapore initiative awareness', 'GovTech Singapore', 'Singapore Fintech Festival (SFF) participant']
      }
    ],
    googleXyzExamples: [
      {
        title: 'Singapore Fintech Internship Achievement',
        formula: 'Interned at Grab Financial Group (Singapore), building a real-time transaction fraud-scoring microservice (Python + FastAPI + Redis) that processed 800K daily payment events with <50ms p99 latency, flagging 3.2% of transactions for manual review.',
        explanation: 'Grab is Singapore\'s most recognized tech employer. Payment domain (fraud scoring) + performance SLA (p99 latency) + scale (800K events/day) = benchmark entry-level bullet for APAC fintech.'
      },
      {
        title: 'APAC Data Pipeline Project',
        formula: 'Designed a multi-region data pipeline on AWS ap-southeast-1 using Apache Kafka + Spark Streaming + S3, ingesting 5M daily e-commerce events across 6 SEA countries with end-to-end latency under 90 seconds.',
        explanation: 'Regional specificity (ap-southeast-1, 6 SEA countries) signals APAC domain awareness — a differentiator that generic Indian fresher resumes miss.'
      }
    ],
    commonMistakes: [
      "Submitting a purely India-centric resume (TCS/Infosys project contexts) to Singapore employers — localize at least 1-2 bullets to reference APAC markets, SEA customer context, or Singapore-relevant tech stacks.",
      "No Employment Pass mention — Singapore companies must file MOM (Ministry of Manpower) EP applications for foreign hires. Failing to mention eligibility or willingness creates friction in recruiter shortlisting.",
      "Missing fintech or banking tech keywords for Singapore banking-tech roles (DBS, OCBC, Citibank APAC) — Singapore's highest-paying fresher roles are in banking tech, not pure startups."
    ]
  }
};
