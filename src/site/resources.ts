// Guides and articles for /resources. Each article is plain data rendered by pages/ResourcePages.tsx, listed in
// seo.ts (routes, Article schema, sitemap with real dates) and in llms.txt / llms-full.txt.
//
// Publishing rules:
// - status 'draft' keeps an article out of the build, the sitemap and the navigation.
// - `updated` must change only when the content changes (it becomes the sitemap lastmod and dateModified).
// - No statistics, prices, client names or results without a cited source (`sources`).
// - Paragraph text may contain internal links written as [anchor text](/path).
import { WORKFLOW, LEAD_STEPS } from './content';

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; caption: string; columns: string[]; rows: string[][] };
export type ArticleSection = { heading: string; blocks: ArticleBlock[] };
export type Article = {
  slug: string;
  status: 'published' | 'draft';
  /** H1 and headline. */
  title: string;
  /** Search title before " | PrimpTech" (max ~53 characters). */
  seoTitle: string;
  description: string;
  /** One-paragraph direct answer shown first on the page and on cards. */
  summary: string;
  category: 'Guide' | 'Insight' | 'Case study';
  /** Primary search query this article targets (one article per query, see KEYWORD_TO_URL_MAPPING.csv). */
  keyword: string;
  published: string;
  updated: string;
  /** Indexes into SERVICES: the service pages this guide supports (linked both ways). */
  services: number[];
  sections: ArticleSection[];
  faqs: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
};

const ARTICLES_DATA: Article[] = [
  {
    slug: 'custom-software-vs-off-the-shelf-software',
    status: 'published',
    title: 'Custom software vs off-the-shelf software: how to choose',
    seoTitle: 'Custom Software vs Off-the-Shelf Software',
    description: 'When to buy existing software and when to build your own: a practical comparison of cost, fit, control and integration, with a step-by-step way to decide.',
    summary: 'Choose off-the-shelf software when your need is common and an existing product fits your process with little adaptation. Choose custom software when your process is specific, when generic tools force costly workarounds, or when the software itself is part of how you compete. Many businesses end up in between: existing products, connected and extended with custom integrations.',
    category: 'Guide',
    keyword: 'custom software vs off-the-shelf software',
    published: '2026-11-26',
    updated: '2026-11-26',
    services: [2, 11, 8],
    sections: [
      {
        heading: 'What is off-the-shelf software?',
        blocks: [
          { type: 'p', text: 'Off-the-shelf software is a ready-made product built for many organizations with similar needs: accounting packages, standard CRMs, e-commerce platforms, project management tools. You pay a licence or subscription, configure the settings the product allows, and start using it. The vendor decides the features, the roadmap and how the product changes over time.' },
        ],
      },
      {
        heading: 'What is custom software?',
        blocks: [
          { type: 'p', text: 'Custom software is designed and built for one organization\'s requirements: its workflows, user roles, data and the systems it already uses. You fund the design and development, and the result does what your process needs rather than what a product\'s average customer needs. See our [custom software development](/services/custom-software-development) service for what this involves in practice.' },
        ],
      },
      {
        heading: 'How do they compare?',
        blocks: [
          {
            type: 'table',
            caption: 'Custom software compared with off-the-shelf software',
            columns: ['Factor', 'Off-the-shelf software', 'Custom software'],
            rows: [
              ['Fit to your process', 'You adapt your process to the product', 'The software is built around your process'],
              ['Upfront cost', 'Low: setup plus licence or subscription', 'Higher: design and development'],
              ['Ongoing cost', 'Subscriptions, often per user, for as long as you use it', 'Hosting, maintenance and improvements'],
              ['Time to start', 'Days or weeks', 'After design, development and testing'],
              ['Control of features', 'Vendor roadmap; requests may never be built', 'You decide what is built and when'],
              ['Integrations', 'Limited to the connectors the vendor offers', 'Built for the systems you actually use'],
              ['Data', 'Stored in the vendor\'s format and platform', 'Stored where and how you decide'],
              ['Risk', 'Vendor price changes, discontinued features', 'Depends on the quality of the build and its maintenance'],
            ],
          },
        ],
      },
      {
        heading: 'When is off-the-shelf software the better choice?',
        blocks: [
          { type: 'list', items: [
            'The need is common and well served by existing products, such as accounting, email or basic project tracking.',
            'You need something working this week, not in a few months.',
            'The process is not a differentiator for your business, so doing it the standard way is fine.',
            'A product covers most of what you need, and the gaps can be closed with configuration or a small integration.',
          ] },
        ],
      },
      {
        heading: 'When is custom software the better choice?',
        blocks: [
          { type: 'list', items: [
            'Your team works around the tools: spreadsheets on the side, re-typing data between systems, manually maintained records.',
            'No product matches the workflow, the user roles or the rules your business actually follows.',
            'Departments use separate systems that cannot share data, so nobody has a consolidated view.',
            'Per-user subscription costs keep growing with your team, while you use a fraction of the features.',
            'The software is part of your offering to customers, or of how you compete.',
          ] },
        ],
      },
      {
        heading: 'Is there a middle path?',
        blocks: [
          { type: 'p', text: 'Often, yes. Many businesses keep the products that work and add custom pieces around them: an [API integration](/services/api-development-and-integration) that moves data between two systems, an [automated workflow](/services/intelligent-process-automation) that removes a manual handoff, or a small internal application for the one process no product covers. This keeps costs down while fixing the part that actually hurts.' },
        ],
      },
      {
        heading: 'How to decide, step by step',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Write down the process as it really happens today, including the workarounds.',
            'List the requirements that matter: user roles, rules, data, reports and the systems it must connect to.',
            'Shortlist two or three existing products and test them against those requirements, not against their feature lists.',
            'For each gap, decide whether configuration, an integration or a process change can close it.',
            'Estimate the cost over several years for both options, including subscriptions, maintenance and the time lost to workarounds.',
            'If you build, start with a focused first release that covers the most important workflow, then extend it.',
          ] },
          { type: 'p', text: 'Our [technology consulting](/services/consulting-and-digital-transformation) service covers this kind of assessment, including an honest recommendation to buy rather than build when a product already fits.' },
        ],
      },
      {
        heading: 'What affects the cost of custom software?',
        blocks: [
          { type: 'list', items: [
            'Scope: the number of modules, screens and features.',
            'User roles and permissions, and how different each role\'s workflow is.',
            'Integrations with existing systems, and whether those systems offer APIs.',
            'Data migration from spreadsheets or older software.',
            'Design complexity and the devices it must work on.',
            'Testing, deployment, documentation and the level of ongoing support.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can we start with off-the-shelf software and move to custom software later?', a: 'Yes, and it is a common path. Choose a product that lets you export your data in a usable format, so that migrating to custom software later is possible without losing your records.' },
      { q: 'Who owns the code in a custom software project?', a: 'Ownership is set by the contract, not by default. Before work starts, agree in writing who owns the intellectual property, whether you receive the source code, and what is handed over at the end of the project.' },
      { q: 'Is custom software more secure than off-the-shelf software?', a: 'Not automatically. Security depends on how the software is designed, built, tested and maintained. Popular products are tested by many users but are also common targets; custom software is less exposed but needs secure engineering and regular updates.' },
    ],
  },
  {
    slug: 'how-to-automate-repetitive-business-processes',
    status: 'published',
    title: 'How to automate repetitive business processes: a step-by-step guide',
    seoTitle: 'How to Automate Repetitive Business Processes',
    description: 'A step-by-step guide to business process automation: choosing the first process, mapping it, rules vs AI, connecting systems and measuring the results.',
    summary: 'To automate a repetitive business process, pick one frequent, rule-based process, map how it works today, simplify it, then build a workflow that is triggered automatically, validates its input, applies rules (with AI only for steps that need interpretation), updates the right systems and notifies people. Test it with real cases, launch it, and measure the time and errors it removes before automating the next process.',
    category: 'Guide',
    keyword: 'how to automate business processes',
    published: '2026-11-26',
    updated: '2026-11-26',
    services: [5, 3, 8],
    sections: [
      {
        heading: 'Which processes are worth automating?',
        blocks: [
          { type: 'p', text: 'The best first candidates are processes that happen often, follow clear rules and cost time or errors when done by hand. Signs a process is ready:' },
          { type: 'list', items: [
            'The same steps are repeated many times a week.',
            'Someone copies data from one system, email or form into another.',
            'Work waits because a person has to notice it and pass it on.',
            'Mistakes come from missed steps, typos or forgotten follow-ups.',
            'The rules can be written down: if this, then that.',
          ] },
        ],
      },
      {
        heading: 'Step 1: List your repetitive processes',
        blocks: [
          { type: 'p', text: 'Ask each team which tasks they repeat and which ones they dislike. Typical answers: handling new enquiries, data entry, approvals, generating reports, sending reminders and processing forms or documents.' },
        ],
      },
      {
        heading: 'Step 2: Choose the first process',
        blocks: [
          { type: 'p', text: 'Score each candidate on frequency, clarity of rules, the cost of errors and how many systems it touches. Start with one that is frequent and clearly rule-based but not business-critical, so that the first project is quick to deliver and safe to learn from.' },
        ],
      },
      {
        heading: 'Step 3: Map the process as it really happens',
        blocks: [
          { type: 'p', text: 'Write down every step, who does it, which system or document is involved and what decisions are made. Include the exceptions and workarounds: they are where most automation projects run into trouble.' },
        ],
      },
      {
        heading: 'Step 4: Simplify before you automate',
        blocks: [
          { type: 'p', text: 'Remove steps that no longer serve a purpose and agree on one way of doing things. Automating a confusing process only makes the confusion faster.' },
        ],
      },
      {
        heading: 'Step 5: Decide which steps need rules and which need AI',
        blocks: [
          { type: 'p', text: 'Most steps only need rules: when a form is submitted, create a record and notify the owner. Use AI only for steps that need interpretation, such as reading a free-text email, classifying an enquiry or extracting fields from a document. Our [AI development](/services/artificial-intelligence-development) service covers those steps; the rest is conventional [process automation](/services/intelligent-process-automation).' },
        ],
      },
      {
        heading: 'Step 6: Design the workflow',
        blocks: [
          { type: 'p', text: 'A dependable automated workflow has the same building blocks, whatever the process:' },
          { type: 'list', ordered: true, items: WORKFLOW.map((step) => step) },
          { type: 'p', text: 'Validation and monitoring are the steps most often skipped, and the ones that make a workflow trustworthy: invalid input is caught early, and failures are visible instead of silent.' },
        ],
      },
      {
        heading: 'Step 7: Connect the systems',
        blocks: [
          { type: 'p', text: 'Check which of your tools offer APIs, webhooks or exports, and what permissions are needed. Where systems cannot talk to each other directly, an [API integration](/services/api-development-and-integration) or a small connecting service is usually the answer. Integrations always depend on what each system exposes.' },
        ],
      },
      {
        heading: 'Step 8: Test with real cases, then launch',
        blocks: [
          { type: 'p', text: 'Run the workflow on real past examples, including the awkward ones, before switching it on. After launch, keep a person able to review exceptions and watch the monitoring for the first weeks.' },
        ],
      },
      {
        heading: 'Step 9: Measure the result',
        blocks: [
          { type: 'p', text: 'Measure the process before and after: time spent per task, response time, error rate and the volume handled. Those numbers show whether the automation worked and help choose the next process to automate.' },
        ],
      },
      {
        heading: 'Example: automated lead management',
        blocks: [
          { type: 'p', text: 'An enquiry that arrives through a website form can move through these steps without anyone retyping it:' },
          { type: 'list', ordered: true, items: LEAD_STEPS.map((step) => step) },
          { type: 'p', text: 'This is one of the [business solutions](/solutions) we engineer. It is an illustrative workflow, not a client result.' },
        ],
      },
      {
        heading: 'Common mistakes to avoid',
        blocks: [
          { type: 'list', items: [
            'Automating a broken process instead of fixing it first.',
            'Starting with the most complex, business-critical process.',
            'Ignoring exceptions, so the workflow fails on the first unusual case.',
            'Adding AI to steps that simple rules would handle more reliably.',
            'No monitoring, so failures go unnoticed until a customer complains.',
            'Not telling the team how the new workflow works and who handles exceptions.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Do I need AI to automate business processes?', a: 'Usually not for most steps. Rule-based automation handles structured inputs such as forms and status changes. AI is useful only for steps that need interpretation, such as understanding free-text messages or reading documents.' },
      { q: 'Which processes should not be automated?', a: 'Processes that happen rarely, change constantly, depend mainly on human judgement or relationships, or where an error would be very costly without human review. These can still be partly automated, with a person approving the important decisions.' },
      { q: 'How long does it take to automate a business process?', a: 'It depends on the number of steps, the systems involved and whether they offer APIs. A single, well-defined workflow between systems with good APIs is a much smaller project than one that spans many departments, documents and legacy systems.' },
    ],
  },
  {
    slug: 'ai-automation-for-small-businesses',
    status: 'published',
    title: 'AI automation for small businesses: where it helps and how to start',
    seoTitle: 'AI Automation for Small Businesses: Where to Start',
    description: 'Where AI automation saves a small business time, where simple rules work better, what it costs to run, the risks to manage and how to start with one workflow.',
    summary: "AI automation helps a small business most where staff spend time reading, sorting and answering: routine customer questions, incoming emails and enquiries, documents such as invoices or forms, and summaries of long information. Most of a workflow should still be plain rule-based automation; AI is added only for the steps that need interpretation. Start with one frequent, low-risk task, keep a person reviewing the output at first, and measure the time saved before expanding.",
    category: 'Guide',
    keyword: 'AI automation for small business',
    published: '2026-11-29',
    updated: '2026-11-29',
    services: [3, 5, 4],
    sections: [
      {
        heading: 'What is AI automation?',
        blocks: [
          { type: 'p', text: "AI automation is a workflow in which some steps are handled by an AI model instead of fixed rules. A rule can say: when a form is submitted, create a record. It cannot read a customer's free-text email and decide whether it is a complaint, a quote request or a support question. That reading-and-judging step is where AI fits. The rest of the workflow, such as creating records, notifying people and sending replies, remains conventional [process automation](/services/intelligent-process-automation)." },
        ],
      },
      {
        heading: 'Where AI automation helps small businesses',
        blocks: [
          { type: 'table', caption: 'Common small-business tasks and how AI can help', columns: ['Task', 'What AI does', 'What stays with people'], rows: [
            ['Customer questions on the website or chat', 'Answers routine questions from approved information', 'Unusual questions, complaints, commitments and refunds'],
            ['Incoming emails and enquiries', 'Classifies, extracts details and routes them to the right person', 'The reply to important or sensitive messages'],
            ['Invoices, forms and documents', 'Reads fields such as names, dates, amounts and reference numbers', 'Checking low-confidence results and approving payments'],
            ['Long documents and meeting notes', 'Summarizes and highlights action points', 'Decisions based on the summary'],
            ['Product or service descriptions', 'Drafts first versions in a consistent format', 'Final review for accuracy and tone'],
            ['Internal knowledge', 'Answers staff questions from company documents', 'Keeping those documents correct and current'],
          ] },
        ],
      },
      {
        heading: 'Where simple rules work better than AI',
        blocks: [
          { type: 'p', text: 'AI adds cost and a small chance of error to every step it handles. Use plain rules when the input is already structured and the decision is clear:' },
          { type: 'list', items: [
            'Reminders and follow-ups on a schedule.',
            'Moving data from a form or spreadsheet into another system.',
            'Approvals that follow a fixed sequence.',
            'Calculations, such as totals, discounts or due dates.',
            'Status updates that depend on a field changing.',
          ] },
          { type: 'p', text: 'Our guide on [how to automate repetitive business processes](/resources/how-to-automate-repetitive-business-processes) walks through the rule-based part step by step.' },
        ],
      },
      {
        heading: 'What does AI automation cost to run?',
        blocks: [
          { type: 'p', text: 'There are two kinds of cost. Building the workflow is a one-time project: designing it, connecting your systems and testing it. Running it is ongoing: most AI services charge by usage, so the cost grows with the number of messages or documents processed, plus hosting and maintenance. Estimate the monthly volume before you start, and compare the running cost with the staff time the workflow saves.' },
        ],
      },
      {
        heading: 'Risks to manage',
        blocks: [
          { type: 'list', items: [
            'Wrong answers: AI models can produce confident but incorrect output. Limit them to approved information and keep a person reviewing anything that matters.',
            'Customer data: check what data is sent to an AI service, where it is processed and whether the provider uses it for training. Share only what the task needs.',
            'Over-automation: customers should always be able to reach a person.',
            'Silent failures: monitor the workflow so that errors and unusual cases are seen, not lost.',
          ] },
        ],
      },
      {
        heading: 'How to start: a first AI automation project',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Pick one task that is frequent, repetitive and low-risk if it occasionally goes wrong, such as sorting incoming enquiries.',
            'Collect real examples of the input, including messy ones.',
            'Write down what a correct result looks like for each example.',
            'Build the workflow with AI for the interpretation step and rules for everything else.',
            'Run it alongside the current process, with a person checking every result.',
            'Once the results are reliable, let it run on its own for clear cases and keep review for low-confidence ones.',
            'Measure the time saved and the error rate, then choose the next task.',
          ] },
          { type: 'p', text: 'This is how our [AI development](/services/artificial-intelligence-development) projects begin: one specific use case, tested with real examples, before anything is expanded.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is AI automation affordable for a small business?', a: 'It can be, if the project is scoped to one workflow with enough volume to save real staff time. Running costs depend on usage, so estimate how many messages or documents the workflow will handle each month before deciding.' },
      { q: 'Can AI reply to customers on its own?', a: 'For routine, well-defined questions answered from approved information, yes. For complaints, commitments, prices or anything sensitive, AI should draft or route the message and a person should reply.' },
      { q: 'Do we need our own data to use AI automation?', a: 'Not to start. Many tasks, such as classifying emails or reading invoices, use existing pre-trained models. Your own examples are still needed to test that the results are accurate for your business.' },
    ],
  },
  {
    slug: 'saas-application-development-explained',
    status: 'published',
    title: 'SaaS application development explained: architecture, MVP and launch',
    seoTitle: 'SaaS Application Development Explained',
    description: 'How a SaaS product is built: multi-tenant architecture options, accounts and roles, subscription billing, security, MVP scope, launch and the metrics to watch.',
    summary: 'SaaS application development is building software that many customer organizations use through the browser, from one shared platform, usually for a subscription. Compared with ordinary web development, it adds tenant isolation (each customer sees only its own data), self-service sign-up and onboarding, organization accounts with roles, subscription billing and usage limits. A good first release covers one core workflow, launches to real customers, and grows from what they actually use.',
    category: 'Guide',
    keyword: 'SaaS application development explained',
    published: '2026-11-29',
    updated: '2026-11-29',
    services: [12, 1, 9],
    sections: [
      {
        heading: 'What makes a SaaS application different?',
        blocks: [
          { type: 'p', text: 'A [web application](/services/web-application-development) built for one company has one set of users and one owner. A SaaS application serves many customer organizations at once, and each one must feel like it has its own private product. That single difference drives most of the extra engineering:' },
          { type: 'list', items: [
            'Tenancy: every record belongs to a customer organization, and no customer can ever see another customer’s data.',
            'Self-service: people sign up, invite colleagues and configure the product without your team’s help.',
            'Billing: plans, trials, upgrades, invoices and failed payments are handled by the product.',
            'Operations: one deployment serves everyone, so updates, monitoring and backups affect all customers at once.',
          ] },
        ],
      },
      {
        heading: 'Multi-tenant architecture options',
        blocks: [
          { type: 'p', text: 'The main architectural decision is how customer data is separated. There are three common approaches:' },
          { type: 'table', caption: 'Ways to separate customer (tenant) data in a SaaS product', columns: ['Approach', 'How it works', 'Suits', 'Trade-offs'], rows: [
            ['Shared database, tenant ID', 'All customers share tables; every row carries a tenant ID that every query filters on', 'Most new SaaS products', 'Cheapest and simplest to run; isolation depends on the application never forgetting the filter'],
            ['Schema per tenant', 'One database, a separate set of tables for each customer', 'Moderate numbers of larger customers', 'Stronger separation; database changes must be applied to every schema'],
            ['Database per tenant', 'Each customer has its own database', 'Customers with strict isolation or data-location needs', 'Strongest isolation; highest running and maintenance cost'],
          ] },
          { type: 'p', text: 'Many products start with a shared database and add database-level safeguards, such as row-level security, so a missing filter cannot leak data. Moving large customers to their own database later is possible if the code was designed with tenancy in mind from the start.' },
        ],
      },
      {
        heading: 'Accounts, organizations and roles',
        blocks: [
          { type: 'p', text: 'A typical structure is: a user belongs to one or more organizations, and has a role in each, such as owner, admin or member. Plan for invitations, removing users, transferring ownership, and single sign-on if you will sell to larger organizations. Permissions are much harder to add later than to design in at the start.' },
        ],
      },
      {
        heading: 'Subscription billing',
        blocks: [
          { type: 'p', text: 'Billing is usually handled with a payment provider’s subscription features rather than built from scratch, but the product still has to model it:' },
          { type: 'list', items: [
            'Plans and what each plan includes: features, seats or usage limits.',
            'Free trials and what happens when they end.',
            'Upgrades, downgrades and how mid-cycle changes are charged.',
            'Failed payments, retries, grace periods and suspension.',
            'Invoices and taxes, such as GST for customers in India.',
            'Usage tracking, if you charge by volume.',
          ] },
        ],
      },
      {
        heading: 'Security and reliability',
        blocks: [
          { type: 'p', text: 'Because one platform holds every customer’s data, a single weakness affects everyone. Cover the common web application risks listed in the [OWASP Top 10](https://owasp.org/www-project-top-ten/), test tenant isolation explicitly, encrypt data in transit, keep audit logs for important actions, back up data and test restoring it. [Cloud deployment](/services/cloud-deployment-and-infrastructure) should include monitoring and alerts from the first release.' },
        ],
      },
      {
        heading: 'Scoping the MVP',
        blocks: [
          { type: 'p', text: 'A SaaS minimum viable product is the smallest version that a customer would pay for. It usually needs:' },
          { type: 'list', ordered: true, items: [
            'The one core workflow that solves the customer’s main problem.',
            'Sign-up, login and organization accounts with basic roles.',
            'Tenant isolation, done properly from day one.',
            'Simple billing: one or two plans.',
            'An admin view for your own team to support customers.',
          ] },
          { type: 'p', text: 'Leave out what can wait: advanced reports, many integrations, custom branding per customer and complex plan rules. Add them when customers ask.' },
        ],
      },
      {
        heading: 'Launch and iteration',
        blocks: [
          { type: 'p', text: 'Launch to a small group of real customers first and watch how they use the product. Useful measures to track from the start are activation (how many sign-ups reach the core workflow), retention (who keeps using it), churn (who cancels) and monthly recurring revenue. Feature requests should be weighed against these numbers, not only against who asked loudest.' },
          { type: 'p', text: 'See our [SaaS application development](/services/saas-application-development) service for how we take a product from scope to a first release.' },
        ],
      },
    ],
    faqs: [
      { q: 'Should a SaaS product be built as microservices?', a: 'Rarely at the start. A well-structured single application is faster to build, cheaper to run and easier to change while the product is still finding its fit. Parts can be separated later if a clear need appears, such as one component with very different scaling requirements.' },
      { q: 'Can we turn our internal software into a SaaS product?', a: 'Often, but it usually needs real work: adding tenant separation to every part of the data, self-service onboarding, billing and configurable settings for things that were hard-coded for one organization.' },
      { q: 'Where should customer data be hosted?', a: 'It depends on your customers. Some industries and countries have rules about where personal or sensitive data may be stored. Find out your target customers’ requirements before choosing a hosting region.' },
    ],
    sources: [{ label: 'OWASP Top 10 web application security risks', url: 'https://owasp.org/www-project-top-ten/' }],
  },
  {
    slug: 'web-application-development-process',
    status: 'published',
    title: 'The web application development process, stage by stage',
    seoTitle: 'Web Application Development Process: 7 Stages',
    description: 'The seven stages of building a web application, from discovery to support: what happens in each, what you receive, who is involved and what affects timing.',
    summary: 'A web application is built in seven stages: discovery (understanding the business problem), requirement analysis (agreeing what the software must do), architecture and design (how it will be built and how it will look), development, testing and validation, deployment to production, and ongoing support and improvement. Each stage ends with something you can review, so problems are found when they are still cheap to fix.',
    category: 'Guide',
    keyword: 'web application development process',
    published: '2026-11-29',
    updated: '2026-11-29',
    services: [1, 10, 9],
    sections: [
      {
        heading: 'The seven stages at a glance',
        blocks: [
          { type: 'table', caption: 'Web application development stages and what each one produces', columns: ['Stage', 'Main question', 'What you receive'], rows: [
            ['1. Discovery', 'What problem are we solving, and for whom?', 'A shared understanding of goals, users and current processes'],
            ['2. Requirement analysis', 'What exactly must the software do?', 'Agreed requirements, user roles, workflows and project scope'],
            ['3. Architecture & design', 'How will it be built and how will it look?', 'Architecture, database design, technology choices, wireframes and UI designs'],
            ['4. Development', 'Build it', 'Working features delivered in increments you can try'],
            ['5. Testing & validation', 'Does it work correctly and safely?', 'Tested workflows, fixed defects, security and responsiveness checks'],
            ['6. Deployment', 'Make it available to users', 'A production application with hosting, domain, database and documentation'],
            ['7. Support & improvement', 'Keep it working and make it better', 'Fixes, updates, monitoring and new features'],
          ] },
        ],
      },
      {
        heading: 'Stage 1: Discovery',
        blocks: [
          { type: 'p', text: 'Discovery is about the business, not the software. How does the work happen today? Where is time lost or information duplicated? Who will use the application, and what would make it a success? Skipping this stage is the most common reason software ends up technically correct but not useful.' },
        ],
      },
      {
        heading: 'Stage 2: Requirement analysis',
        blocks: [
          { type: 'p', text: 'Requirements turn the goals into specifics: the functions each user role needs, the rules the system must follow, the data it stores, the reports it produces and the systems it must connect to. The output is a written scope that both sides agree on. Anything not in the scope is a change, which keeps estimates honest.' },
        ],
      },
      {
        heading: 'Stage 3: Architecture and design',
        blocks: [
          { type: 'p', text: 'Technical design decides the application structure, the database model, the technology stack, how integrations will work and how the system will be deployed. In parallel, [UI/UX design](/services/ui-ux-and-digital-product-design) produces user journeys, wireframes and visual designs, often as a clickable prototype. Reviewing a prototype costs far less than rebuilding finished screens.' },
        ],
      },
      {
        heading: 'Stage 4: Development',
        blocks: [
          { type: 'p', text: 'Development covers the frontend (what users see), the backend (business logic and APIs), the database and any integrations or automations. Working in short increments, with each one demonstrated, lets you see progress and correct course early instead of seeing everything only at the end.' },
        ],
      },
      {
        heading: 'Stage 5: Testing and validation',
        blocks: [
          { type: 'p', text: 'Testing checks that every workflow works for every role, that data is handled correctly, that errors are handled gracefully and that the application works on the devices people use. Security testing should cover common risks such as those in the [OWASP Top 10](https://owasp.org/www-project-top-ten/). Users from your team should test real tasks before launch: they find problems developers do not.' },
        ],
      },
      {
        heading: 'Stage 6: Deployment',
        blocks: [
          { type: 'p', text: 'Deployment sets up the production environment: hosting, domain, database, configuration, backups and monitoring. Existing data may need to be migrated from spreadsheets or older software. You should receive documentation and access to everything you own. See [cloud deployment and infrastructure](/services/cloud-deployment-and-infrastructure).' },
        ],
      },
      {
        heading: 'Stage 7: Support and improvement',
        blocks: [
          { type: 'p', text: 'Once people use the application every day, real needs become visible. Support covers bug fixes, security updates and monitoring; improvement covers the next features, prioritized by how the application is actually used.' },
        ],
      },
      {
        heading: 'Who is involved',
        blocks: [
          { type: 'list', items: [
            'From your side: a decision-maker who owns the project, and the people who do the work the software supports.',
            'Analysis and project management: turning needs into requirements and keeping scope and schedule on track.',
            'Design: user experience and interface.',
            'Engineering: frontend, backend, database and integrations.',
            'Testing and deployment: quality checks and the production setup.',
          ] },
        ],
      },
      {
        heading: 'What affects the timeline?',
        blocks: [
          { type: 'list', items: [
            'The number of modules, screens and user roles.',
            'Integrations, and whether the other systems have usable APIs.',
            'Data migration from existing sources.',
            'How quickly feedback and decisions are given during the project.',
            'Changes to scope after development has started.',
          ] },
          { type: 'p', text: 'A focused first release, covering the most important workflow, is usually the fastest way to get value. Our [process page](/process) describes how we run each stage, and our [web application development](/services/web-application-development) service covers what we build.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between a website and a web application?', a: 'A website mainly presents information. A web application lets users do work: log in, enter and manage data, follow workflows, see reports. Many projects combine both, such as a public website with a customer portal behind a login.' },
      { q: 'Can stages overlap?', a: 'Yes. In practice design and development often overlap, and development and testing run together in each increment. What matters is that requirements are agreed before building, and that everything is tested before it goes live.' },
      { q: 'Do we need to be technical to take part?', a: 'No. Your role is to explain how the work happens, make decisions on priorities and test the software against real tasks. Technical decisions should be explained in plain terms.' },
    ],
    sources: [{ label: 'OWASP Top 10 web application security risks', url: 'https://owasp.org/www-project-top-ten/' }],
  },
  {
    slug: 'business-website-development-checklist',
    status: 'published',
    title: 'Business website development checklist: plan, build and launch',
    seoTitle: 'Business Website Development Checklist',
    description: 'A practical checklist for a new business website: goals, content, design, mobile, SEO, speed, accessibility, security, privacy, launch and the weeks after.',
    summary: 'Before building a business website, define who it is for and the one action you want visitors to take. Then prepare real content, design for mobile first, set up the technical basics for search engines (unique titles, descriptions, a sitemap, fast pages), make it accessible and secure, add a privacy policy and analytics, and test every form and link before launch. After launch, register the site in Google Search Console and keep improving it from real data.',
    category: 'Guide',
    keyword: 'business website checklist',
    published: '2026-11-29',
    updated: '2026-11-29',
    services: [0, 10, 9],
    sections: [
      {
        heading: 'Planning',
        blocks: [
          { type: 'list', items: [
            'Who are the visitors, and what do they need to know before contacting you?',
            'What is the main action: an enquiry, a call, a booking or a purchase?',
            'Which pages are needed: usually home, services, about, contact, and pages for each main service.',
            'Which features are needed: forms, booking, payments, an admin panel, integrations?',
            'Who will update the content after launch, and how?',
            'Domain name registered in the business’s own name and account.',
          ] },
        ],
      },
      {
        heading: 'Content',
        blocks: [
          { type: 'list', items: [
            'A clear statement of what the business does, for whom and where, at the top of the home page.',
            'One page per main service, each answering what it is, who it is for and how it works.',
            'Real photos and real information: team, address, contact details, examples of work.',
            'Answers to the questions customers actually ask, in plain language.',
            'A clear call to action on every page.',
            'No copied text, and no claims, reviews or numbers you cannot support.',
          ] },
        ],
      },
      {
        heading: 'Design and mobile',
        blocks: [
          { type: 'list', items: [
            'Designed for phones first: many visitors arrive on a phone, and your analytics will show how many.',
            'Readable text sizes and enough contrast.',
            'Contact options easy to find on every page, including tap-to-call on mobile.',
            'Consistent branding: logo, colours and the same business name everywhere.',
          ] },
        ],
      },
      {
        heading: 'Search engine basics (SEO)',
        blocks: [
          { type: 'list', items: [
            'A unique title and meta description for every page.',
            'One main heading (H1) per page, with logical subheadings.',
            'Page content present in the HTML, not only after scripts run.',
            'Descriptive alt text on meaningful images.',
            'An XML sitemap and a robots.txt that does not block important pages.',
            'One canonical address per page (for example, always https and always the same www or non-www form).',
            'Structured data for the organization, matching the visible information.',
          ] },
          { type: 'p', text: 'Google’s [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) explains these basics in more detail.' },
        ],
      },
      {
        heading: 'Speed',
        blocks: [
          { type: 'p', text: 'Google’s Core Web Vitals describe a good page experience as: the main content appears within 2.5 seconds (Largest Contentful Paint), the page responds to taps within 200 milliseconds (Interaction to Next Paint), and the layout does not jump while loading (Cumulative Layout Shift of 0.1 or less), measured for most visits ([web.dev](https://web.dev/articles/vitals)). In practice: compress images and use modern formats, size images correctly, load below-the-fold media lazily and avoid unnecessary scripts.' },
        ],
      },
      {
        heading: 'Accessibility',
        blocks: [
          { type: 'list', items: [
            'All functions usable with a keyboard.',
            'Form fields with visible labels and clear error messages.',
            'Sufficient colour contrast, and no information conveyed by colour alone.',
            'Videos and animations that do not autoplay with sound, and respect reduced-motion settings.',
          ] },
          { type: 'p', text: 'The [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) are the reference standard; level AA is the usual target.' },
        ],
      },
      {
        heading: 'Security and privacy',
        blocks: [
          { type: 'list', items: [
            'HTTPS on every page, with the plain http address redirecting to it.',
            'Software, plugins and dependencies kept up to date.',
            'Forms protected against spam and validated on the server.',
            'Backups, and a tested way to restore them.',
            'A privacy policy that describes what data the site collects and why.',
          ] },
          { type: 'p', text: 'If the site collects personal data from people in India, the [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/data-protection-framework) applies; take legal advice on what it requires for your business.' },
        ],
      },
      {
        heading: 'Before launch',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Test every form end to end and confirm that the enquiry actually arrives.',
            'Check every link and button.',
            'Check every page on a phone, a tablet and a desktop.',
            'Remove placeholder text and test pages, or mark them noindex.',
            'Set up analytics and decide which actions count as conversions.',
            'Set up redirects from old addresses if the site replaces an older one.',
          ] },
        ],
      },
      {
        heading: 'After launch',
        blocks: [
          { type: 'list', items: [
            'Verify the site in Google Search Console and submit the sitemap.',
            'Create or update the Google Business Profile with the same name, address and website.',
            'Watch which searches bring visitors and which pages they leave from.',
            'Add content that answers new customer questions.',
            'Review speed, security updates and broken links regularly.',
          ] },
          { type: 'p', text: 'Our [website development](/services/website-development) service covers this checklist from planning to launch.' },
        ],
      },
    ],
    faqs: [
      { q: 'How many pages does a business website need?', a: 'As many as there are distinct things visitors need to understand. Most businesses need a home page, a page for each main service, an about page and a contact page. A separate page per service is better than one long page because each can answer its own questions and be found for its own searches.' },
      { q: 'Should a small business use a website builder or a custom website?', a: 'A website builder suits a simple brochure site that one person updates. A custom website suits businesses that need specific features, integrations, better performance or full control over the design and the code.' },
      { q: 'How long does it take for a new website to appear in Google?', a: 'There is no fixed time. Submitting a sitemap in Google Search Console and having other sites link to yours helps Google find it; ranking for competitive searches takes longer and depends on content quality and competition.' },
    ],
    sources: [
      { label: 'Google Search Central: SEO starter guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
      { label: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
      { label: 'W3C: Web Content Accessibility Guidelines (WCAG) 2.2', url: 'https://www.w3.org/TR/WCAG22/' },
      { label: 'MeitY: Data protection framework (Digital Personal Data Protection Act, 2023)', url: 'https://www.meity.gov.in/data-protection-framework' },
    ],
  },
  {
    slug: 'ai-integration-in-business-applications',
    status: 'published',
    title: 'AI integration in business applications: a practical guide',
    seoTitle: 'AI Integration in Business Applications',
    description: 'How to add AI to existing business software: choosing use cases, integration patterns, connecting company data, testing accuracy, security, cost and monitoring.',
    summary: 'To integrate AI into a business application, start with one task the application already supports where AI saves effort, such as answering questions, extracting data from documents or summarizing records. Connect an AI model through an API, give it only the data that task needs and the user is allowed to see, test its output against real examples, add safeguards such as human review for important actions, then monitor accuracy and cost after launch.',
    category: 'Guide',
    keyword: 'AI integration in business applications',
    published: '2026-11-29',
    updated: '2026-11-29',
    services: [3, 8, 4],
    sections: [
      {
        heading: 'Good first use cases',
        blocks: [
          { type: 'list', items: [
            'Search and questions over company documents, policies or product information.',
            'Extracting fields from uploaded documents into forms.',
            'Summarizing long records, tickets or conversation histories.',
            'Classifying and routing incoming requests.',
            'Drafting replies or descriptions that a person reviews.',
          ] },
          { type: 'p', text: 'Each of these sits inside a workflow the application already has, which makes the value easy to measure: less time per task, faster response, fewer manual steps.' },
        ],
      },
      {
        heading: 'Integration patterns',
        blocks: [
          { type: 'table', caption: 'Common ways to integrate AI into an application', columns: ['Pattern', 'How it works', 'Typical use'], rows: [
            ['Direct model call', 'The application sends text or a document to a model API and uses the response', 'Summaries, classification, drafting, extraction'],
            ['Retrieval-augmented generation (RAG)', 'Relevant passages are found in your documents first, then given to the model with the question', 'Answering questions from company knowledge'],
            ['Tool or function calling', 'The model chooses from actions the application exposes, such as looking up an order, and the application runs them', 'Assistants that perform supported tasks'],
            ['Batch processing', 'Records are processed in the background on a schedule', 'Tagging or enriching large sets of existing data'],
          ] },
          { type: 'p', text: 'Most business features combine a direct model call or RAG with normal application logic. Connecting the model to your systems is ordinary [API development and integration](/services/api-development-and-integration) work.' },
        ],
      },
      {
        heading: 'Connecting company data safely',
        blocks: [
          { type: 'list', items: [
            'Send the model only the data the task needs.',
            'Apply the same permissions as the rest of the application: a user’s AI answers must come only from what that user may see.',
            'Check the AI provider’s terms on data retention, processing location and use of data for training.',
            'Keep sensitive personal data out of prompts unless there is a clear need and a legal basis.',
          ] },
        ],
      },
      {
        heading: 'Choosing a model',
        blocks: [
          { type: 'p', text: 'Compare models on the task itself, using your own examples, not on general benchmarks. The trade-offs are accuracy on your task, speed, cost per request, the size of input it can handle and where data is processed. A smaller, cheaper model is often enough for classification and extraction; harder reasoning or writing tasks may justify a larger one.' },
        ],
      },
      {
        heading: 'Testing accuracy',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Collect a set of real examples with known correct answers, including difficult cases.',
            'Run the AI feature on all of them and score the results.',
            'Adjust instructions, retrieved data or the model, and score again.',
            'Keep the set and re-run it after every change, so improvements in one place do not break another.',
          ] },
        ],
      },
      {
        heading: 'Security risks specific to AI',
        blocks: [
          { type: 'p', text: 'AI features add risks that ordinary code does not have. The most important is prompt injection: text inside a document, email or web page that tries to instruct the model to ignore its rules or reveal data. Treat all model input as untrusted, never let model output run actions without the application checking permissions, and require confirmation for anything that changes data or contacts customers. The [OWASP Top 10 for Large Language Model Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) lists these risks and mitigations.' },
        ],
      },
      {
        heading: 'Cost and monitoring after launch',
        blocks: [
          { type: 'list', items: [
            'Track the number of requests and the cost per feature.',
            'Cache repeated results and limit input to what is needed.',
            'Log inputs and outputs (respecting privacy) so problems can be investigated.',
            'Collect user feedback on answers, and review low-rated ones.',
            'Re-run your test set when the provider updates a model.',
          ] },
          { type: 'p', text: 'Our [artificial intelligence development](/services/artificial-intelligence-development) service integrates AI into new and existing applications this way. For predictions trained on your own data, see [machine learning solutions](/services/machine-learning-solutions).' },
        ],
      },
    ],
    faqs: [
      { q: 'Can AI be added to software we already use?', a: 'Usually, if the software has an API or you control its code. AI features can also run alongside an existing system, reading and writing data through its API. What is possible depends on what the system exposes.' },
      { q: 'What is retrieval-augmented generation (RAG)?', a: 'RAG is a technique where the application first searches your own documents for passages relevant to a question, then gives those passages to the AI model so that it answers from your information rather than only from its general training.' },
      { q: 'How do we stop an AI feature from giving wrong answers?', a: 'You cannot remove the risk entirely, but you can reduce it: answer from retrieved company information, tell the model to say when it does not know, test against real examples, show sources to users and keep a person reviewing important outputs.' },
    ],
    sources: [{ label: 'OWASP Top 10 for Large Language Model Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' }],
  },
  {
    slug: 'how-to-choose-a-software-development-company',
    status: 'published',
    title: 'How to choose a software development company',
    seoTitle: 'How to Choose a Software Development Company',
    description: 'The criteria, questions and warning signs to use when choosing a software development company, what a good proposal contains and what the contract should cover.',
    summary: 'Choose a software development company by how well it understands your problem, not only by its technology list. Look for relevant past work you can see, a clear process with regular demonstrations, honest answers about risks and costs, written ownership of the code and data, and support after launch. Compare at least two proposals on scope and assumptions, not just on price, and be wary of anyone who quotes a fixed price before understanding your requirements.',
    category: 'Guide',
    keyword: 'how to choose a software development company',
    published: '2026-11-29',
    updated: '2026-11-29',
    services: [11, 2, 1],
    sections: [
      {
        heading: 'What to look for',
        blocks: [
          { type: 'list', items: [
            'Understanding: they ask about your business, users and current process before talking about technology.',
            'Relevant work: projects you can see or try, similar in type or complexity to yours.',
            'Process: a defined way of working with requirements, design, regular demonstrations, testing and deployment.',
            'Communication: a named contact, a clear schedule of updates, and plain-language explanations.',
            'Honesty: willingness to say when something is not possible, not needed, or better bought than built.',
            'Support: a clear arrangement for fixes, updates and changes after launch.',
          ] },
        ],
      },
      {
        heading: 'Questions to ask',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Can you show us something similar you have built, and explain your role in it?',
            'Who will actually work on our project, and who is our main contact?',
            'How will you understand and document our requirements?',
            'How often will we see working software?',
            'How do you test, and how do you handle security?',
            'What happens when we want to change something mid-project?',
            'Who owns the code, the designs and the data, and what do we receive at the end?',
            'Where will the application be hosted, and who controls those accounts?',
            'What support do you offer after launch, and on what terms?',
          ] },
        ],
      },
      {
        heading: 'What a good proposal contains',
        blocks: [
          { type: 'list', items: [
            'A summary of your problem in their own words, showing they understood it.',
            'The scope: what is included and, just as important, what is not.',
            'Assumptions the estimate depends on, such as API availability or the data you will provide.',
            'Phases or milestones with what is delivered in each.',
            'The pricing model and payment schedule.',
            'Risks they see and how they will handle them.',
          ] },
        ],
      },
      {
        heading: 'Pricing models compared',
        blocks: [
          { type: 'table', caption: 'Fixed price compared with time and materials', columns: ['', 'Fixed price', 'Time and materials'], rows: [
            ['How it works', 'One agreed price for an agreed scope', 'You pay for the time actually spent, at agreed rates'],
            ['Suits', 'Small, well-defined projects with stable requirements', 'Projects where requirements will evolve, or ongoing development'],
            ['Changes', 'Each change needs a new estimate', 'Changes are easy; the budget moves with them'],
            ['Your risk', 'Low on price, but scope may be interpreted narrowly', 'Budget needs active tracking and regular reporting'],
          ] },
          { type: 'p', text: 'Many projects combine the two: a fixed price for discovery and requirements, then an estimate for development based on the agreed scope.' },
        ],
      },
      {
        heading: 'Contract essentials',
        blocks: [
          { type: 'list', items: [
            'Ownership of intellectual property, and when it transfers.',
            'Delivery of source code, documentation and all account credentials.',
            'Confidentiality and how your data is handled.',
            'Acceptance: how you confirm that a milestone is complete.',
            'Warranty period for defects found after launch.',
            'Support and maintenance terms, if any.',
            'How either side can end the contract, and what is handed over if they do.',
          ] },
          { type: 'p', text: 'Take legal advice on the final contract. Our guide to [custom software vs off-the-shelf software](/resources/custom-software-vs-off-the-shelf-software) covers ownership questions from the other side.' },
        ],
      },
      {
        heading: 'Warning signs',
        blocks: [
          { type: 'list', items: [
            'A fixed price or deadline given before they understand your requirements.',
            'No questions about your business, only about features.',
            'No working examples they can show.',
            'Reluctance to put code ownership and handover in writing.',
            'Hosting, domain or app-store accounts registered in their name rather than yours.',
            'Promises of guaranteed results, such as rankings or revenue.',
            'No testing or deployment process they can describe.',
          ] },
        ],
      },
      {
        heading: 'A simple way to decide',
        blocks: [
          { type: 'p', text: 'Shortlist two or three companies, give each the same written description of your needs, and compare their questions as much as their proposals. A paid discovery phase with your preferred company is a low-risk way to test how they work before committing to the full project. You can read [about PrimpTech](/about), see [how we work](/process) and [get in touch](/contact) if you would like us to be one of the companies you compare.' },
        ],
      },
    ],
    faqs: [
      { q: 'Should we choose a local or a remote software company?', a: 'Either can work. What matters more is a reliable communication rhythm, overlapping working hours for meetings and a clear process. A local company can be useful when in-person workshops or on-site understanding of the process matter.' },
      { q: 'Is the cheapest proposal a good choice?', a: 'Only if it covers the same scope with the same assumptions. Large price differences usually come from different interpretations of the scope, missing testing or deployment, or no support after launch, so compare what is included line by line.' },
      { q: 'What should we prepare before contacting a software company?', a: 'A short description of the problem, who will use the software, how the work is done today, any existing systems it must work with, your timeline and an indication of budget. A rough description is enough to start; requirements are refined together.' },
    ],
  },
];

const wordCount = (article: Article) => [article.summary, ...article.sections.flatMap((section) => [section.heading, ...section.blocks.flatMap((block) =>
  block.type === 'p' ? [block.text] : block.type === 'list' ? block.items : [block.caption, ...block.rows.flat()])]), ...article.faqs.flatMap((f) => [f.q, f.a])]
  .join(' ').split(/\s+/).length;

/** Published articles, newest first, with reading time. */
export const ARTICLES = ARTICLES_DATA
  .filter((article) => article.status === 'published')
  .sort((a, b) => b.published.localeCompare(a.published))
  .map((article) => ({ ...article, readingMinutes: Math.max(1, Math.round(wordCount(article) / 200)) }));
export type PublishedArticle = (typeof ARTICLES)[number];

export const getArticle = (slug: string) => ARTICLES.find((article) => article.slug === slug) ?? null;
/** Published guides that support a service page (by SERVICES index). */
export const articlesForService = (serviceIndex: number) => ARTICLES.filter((article) => article.services.includes(serviceIndex));
/** Plain text with [anchor](/path) links reduced to their anchor text (for schema, llms.txt). */
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
