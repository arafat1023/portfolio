// All portfolio copy lives here. Components only lay it out.

export interface Readout {
    label: string;
    from?: string;
    value: string;
}

export interface LedgerRow {
    label: string;
    old?: string;
    next: string;
    note?: string;
}

export interface CaseFile {
    id: string;
    code: string;
    domain: string;
    title: string;
    // Shorter or clearer name for the index table, when the title needs it.
    indexTitle?: string;
    role: string;
    years: string;
    indexDomain: string;
    indexRole: string;
    summary: string;
    owned?: string[];
    readouts?: Readout[];
    ledger?: LedgerRow[];
    status?: string;
    stack?: string;
    figure?: string;
    link?: { href: string; label: string };
    compact?: boolean;
}

export interface OwnProject {
    title: string;
    meta: string;
    live?: boolean;
    paragraphs: string[];
    chips?: string[];
    links: { href: string; label: string }[];
}

export const GITHUB_URL = "https://github.com/arafat1023";
export const LINKEDIN_URL = "https://www.linkedin.com/in/arafat-hossain-dev/";
export const EMAIL = "arafathossain847@gmail.com";

// Order here is the order on the page (and in the index table).
export const caseFiles: CaseFile[] = [
    {
        id: "mri",
        code: "MR-01",
        domain: "Healthcare",
        title: "Clinical MRI platform",
        role: "Architecture lead · team of 3 · Nerddevs · 2023–present",
        years: "2023–now",
        indexDomain: "Healthcare, clinical MRI",
        indexRole: "Architecture lead",
        summary:
            "FDA-regulated decision support for spinal disease. Clinicians upload a lumbar MRI study; background workers run an AI analysis pipeline on GPU servers and return spine and paraspinal-muscle measurements in a report.",
        owned: [
            "Led architecture and end-to-end development: backend services, database schemas and the Azure infrastructure that holds clinical data.",
            "Designed envelope encryption for patient data: an Azure Key Vault key wraps the AES-GCM data keys, the tenant is bound into each ciphertext, a blind index keeps encrypted names searchable, and a dual-write rollout migrated the live system.",
            "Polished and fixed the client's analysis pipeline and ran it on Redis/RQ workers on Azure GPU VMs, with Socket.IO progress and a polling fallback so a missed message never leaves a study stuck.",
            "Built the FDA verification test suite: pytest tests mapped to software requirements, an evidence report generated from real runs, and controlled-failure tests that prove the suite catches failures.",
            "Shipped the clinician web and Electron desktop apps, direct-to-Blob DICOM uploads with file-signature checks, an audit trail, and OTP login for the patient app.",
        ],
        readouts: [
            { label: "Average analysis time", from: "7 min →", value: "<2 min" },
            { label: "Studies per hour, per server", value: "60–70" },
        ],
        stack: "Python · Flask · RQ · Socket.IO · PostgreSQL · Redis · Vue.js · Electron · pytest · Azure (Key Vault, Blob, Functions, ML, GPU VMs)",
    },
    {
        id: "aimate",
        code: "AM-02",
        domain: "AI product",
        title: "AI Mate",
        role: "API architect · Nerddevs · 2023–present",
        years: "2023–now",
        indexDomain: "LLM chat product & gateway",
        indexRole: "API architect",
        summary:
            "A GPT-powered chat app that grew into the LLM gateway other Nerddevs products call. The backend fronts several model providers, streams completions over Socket.IO, and checks token and credit limits before any provider is called.",
        owned: [
            "Designed the REST APIs from OpenAPI specifications for type-safe client and server integration.",
            "Built the full admin dashboard: chatbot configuration, user management and analytics.",
        ],
        readouts: [
            { label: "Users supported", value: "50,000" },
            { label: "Model providers", value: "OpenAI · DeepSeek" },
        ],
        stack: "TypeScript · Express.js · MongoDB · Redis · Socket.IO · Vue.js · Jest",
        link: { href: "https://play.google.com/store/apps/details?id=com.aimate.app", label: "Google Play" },
    },
    {
        id: "biddaan",
        code: "BD-03",
        domain: "EdTech",
        title: "Biddaan",
        role: "Full-stack engineer · Nerddevs · 2023–present",
        years: "2023–now",
        indexDomain: "EdTech, multi-tenant SaaS",
        indexRole: "Full-stack, tenant provisioning",
        summary:
            "A multi-tenant education platform: an LMS for online courses and classes, and a management system for coaching centers covering admissions, batches, fees, exams and attendance. Every institution gets its own site and admin portal, on a Biddaan subdomain or its own domain.",
        owned: [
            "Built tenant provisioning end to end: a TypeScript service that detects the domain pattern, renders the Nginx config, issues or reuses Let's Encrypt certificates, health-checks and rolls back on failure. Per-school subdomains and custom domains, with DNS verified before a site goes live.",
            "Built the Pro subscription flow: package registration, bKash payments, and provisioning that runs after payment, with DNS propagation handled by a background worker.",
            "Built live class comments on a Redis write buffer with a timed saver, and kept posting and reading working through a Redis outage.",
            "Shipped student-portal payments for courses and the online shop, quizzes and exams with leaderboards, YouTube playlist import, SMS credit pools with low-balance alerts, and push notifications.",
            "Moved tenant uploads from Cloudflare R2 to S3 behind CloudFront, under per-school prefixes.",
        ],
        readouts: [
            { label: "Tenant deploy time", from: "10 min →", value: "<2 min" },
            { label: "Tenant domains on automated SSL", value: "130+" },
        ],
        stack: "TypeScript · Vue 3 · React · Express.js · MongoDB · PostgreSQL · TypeORM · Redis · BullMQ · Nginx · AWS S3 + CloudFront · Bitbucket Pipelines",
        link: { href: "https://biddaan.com/", label: "biddaan.com" },
    },
    {
        id: "daency",
        code: "DY-04",
        domain: "Live video",
        title: "Daency",
        role: "",
        years: "2021–22",
        indexDomain: "Live video classes",
        indexRole: "Full-stack",
        summary:
            "Live group-dance classes for international clients, on web and mobile. WebRTC video, Stripe payments, and Redis-backed event-driven job queues; selective muting and dynamic pinning in class.",
        figure: "500+ concurrent users · 30+ live classes",
        link: { href: "https://daency.com/", label: "daency.com" },
        compact: true,
    },
    {
        id: "bikribatta",
        code: "BB-05",
        domain: "Inventory SaaS",
        title: "Bikribatta",
        role: "Module builder (2022) · modernization lead (2026) · Nerddevs",
        years: "2022, 2026",
        indexDomain: "Inventory, POS & accounting SaaS",
        indexRole: "Module builder, modernization lead",
        summary: "A multi-tenant inventory, POS, accounting and HR platform for small businesses, first built in 2017.",
        owned: [
            "Built the accounts, reporting, purchase-order and employee-management modules.",
            "Leading the full modernization of the nine-year-old codebase: runtime, database, a strictly typed server and a new Vue 3 frontend, with the database schema left unchanged.",
            "Proved nothing changed: a contract test over every data model, scenario tests that run purchase, sale, collection and voucher flows on old and new builds and diff the databases, and Playwright tests with accessibility checks.",
        ],
        ledger: [
            { label: "Runtime", old: "Node 12", next: "Node 24" },
            { label: "Database", old: "MongoDB 3.2", next: "7.0" },
            { label: "ODM", old: "Mongoose 5", next: "8" },
            { label: "Server", old: "JavaScript", next: "strict TS" },
            { label: "Frontend", old: "Backbone", next: "Vue 3 + TS" },
            { label: "Screens", next: "269", note: "legacy routes mapped" },
            { label: "Contract", next: "79", note: "models under test" },
        ],
        status: "Code complete · production cutover next",
        link: { href: "https://app.bikribatta.com/", label: "app.bikribatta.com" },
    },
    {
        id: "sheraspace",
        code: "SS-06",
        domain: "Sheraspace",
        title: "Project management tool",
        indexTitle: "Sheraspace PM tool",
        role: "",
        years: "2019–21",
        indexDomain: "Project management",
        indexRole: "Full-stack",
        summary:
            "Accounts, reporting and HR modules built from scratch in React, Flask and PostgreSQL. Reporting on advanced SQL with Chart.js, plus a 3D SketchUp model viewer.",
        figure: "Used by 3 project managers across 3 teams",
        link: { href: "https://sheraspace.com/", label: "sheraspace.com" },
        compact: true,
    },
];

export const ownProjects: OwnProject[] = [
    {
        title: "BinduShop",
        meta: "E-commerce · Sep 2026–now",
        live: true,
        paragraphs: [
            "An online store for the Bangladesh market. Medusa v2 backend with a Next.js storefront, on PostgreSQL and Redis in a pnpm/Turborepo monorepo.",
            "I wrote the custom backend modules: bKash and SSLCommerz payments, Steadfast courier fulfillment and Mailgun email, with event subscribers driving orders, shipments and notifications. Role-based access, audit logging and sales reports in the admin.",
        ],
        chips: ["TypeScript", "Medusa v2", "Next.js", "PostgreSQL", "Redis", "Jest"],
        links: [{ href: "https://bindushop.com", label: "bindushop.com" }],
    },
    {
        title: "Zikr One",
        meta: "Mobile + web · Nov 2025–now",
        live: true,
        paragraphs: [
            "A community dhikr tracker: tap counters, public and private rooms, streaks and live leaderboards, with offline counting that syncs later.",
            "Flutter app on the App Store and Google Play with a Next.js admin. I replaced Firebase with a NestJS REST and Socket.IO API on PostgreSQL (Prisma), porting every security rule and Cloud Function, backed by 300+ unit and end-to-end tests in CI.",
        ],
        chips: ["Flutter", "NestJS", "Socket.IO", "PostgreSQL", "Prisma", "Sentry"],
        links: [
            { href: "https://zikrone.com", label: "zikrone.com" },
            { href: "https://apps.apple.com/us/app/zikr-one/id6819017504", label: "App Store" },
            { href: "https://play.google.com/store/apps/details?id=com.zikrflow.app", label: "Google Play" },
        ],
    },
];

export const openSource: { title: string; meta: string; text: string; href: string }[] = [
    {
        title: "BhashaVoice",
        meta: "Open source · Python",
        text: "Self-hostable voice cloning: clone a voice from a short recording, then generate Bangla or English speech in it.",
        href: "https://github.com/arafat1023/bhashavoice",
    },
    {
        title: "voiceover-studio",
        meta: "Open source · Python + ffmpeg",
        text: "Narrated demo videos in a cloned voice, made entirely on your own machine: script and screenshots in, captioned video out.",
        href: "https://github.com/arafat1023/voiceover-studio",
    },
    {
        title: "QueryPlayground",
        meta: "Open source · React + WASM",
        text: "Practice real PostgreSQL and MongoDB queries in the browser. PostgreSQL 17 runs as WebAssembly through PGlite; no server, no signup.",
        href: "https://github.com/arafat1023/QueryPlayground",
    },
    {
        title: "ZeroShutter",
        meta: "Open source · React + Canvas",
        text: "Privacy-first image editor that never uploads: crop, adjust, watermark and batch-export to ZIP, with EXIF stripped automatically.",
        href: "https://github.com/arafat1023/ZeroShutter",
    },
];

export const skills: [string, string][] = [
    ["Languages", "TypeScript, JavaScript, Python; also Dart, SQL, Bash"],
    ["Backend", "Node.js, Express.js, NestJS, Fastify, Flask, FastAPI"],
    ["Frontend", "React, Vue.js, Next.js, Tailwind CSS"],
    ["Mobile & desktop", "Flutter, Electron"],
    ["Data", "PostgreSQL, MongoDB, Redis"],
    ["Cloud", "Azure, AWS, DigitalOcean, Oracle Cloud, Cloudflare R2"],
    ["DevOps", "GitHub Actions, Bitbucket Pipelines, Docker, Nginx, PM2, Linux"],
    ["Testing", "Jest, Mocha, Vitest, Playwright, pytest"],
];

export const timeline: { when: string; what: string; where: string }[] = [
    { when: "Jan 2023 – now", what: "Senior Software Engineer", where: "Nerddevs Ltd., Dhaka" },
    { when: "Mar – May 2025", what: "ACMP 4.0, management certificate", where: "IBA, University of Dhaka" },
    { when: "Jan 2025", what: "Instructor, Laravel & Django", where: "RUET, EDGE Government Program" },
    { when: "Sep 2021 – Dec 2022", what: "Software Engineer", where: "Nerddevs Ltd., Dhaka" },
    { when: "Mar 2019 – Aug 2021", what: "Software Engineer", where: "Sheraspace Ltd., Dhaka" },
    { when: "2014 – 2018", what: "B.Sc., Computer Science & Engineering", where: "BRAC University" },
];

// Private work, described by technology only.
export const alsoBuilding =
    "Offline-first Flutter apps and SaaS products on Fastify, PostgreSQL and Vue 3.";

// ---------- infrastructure ----------

export const pipeline: { step: string; text: string; tools: string }[] = [
    { step: "Commit", text: "Every change goes through a pull request.", tools: "GitHub · Bitbucket" },
    {
        step: "Test",
        text: "Lint, unit and end-to-end suites, run against real Postgres service containers.",
        tools: "pytest · Jest · Playwright",
    },
    {
        step: "Build",
        text: "Web bundles, Docker images and signed Flutter release builds.",
        tools: "Docker · Flutter",
    },
    {
        step: "Deploy",
        text: "SSH + PM2 reloads, S3 sync with CloudFront invalidation, Play Store uploads.",
        tools: "GitHub Actions · Bitbucket Pipelines",
    },
    {
        step: "Run",
        text: "Nginx edges with automated SSL, Linux servers I administer, managed and self-hosted databases.",
        tools: "Azure · AWS · DigitalOcean",
    },
];

export const clouds: { name: string; note: string; items: string[] }[] = [
    {
        name: "Azure",
        note: "Clinical data platform",
        items: [
            "Key Vault envelope encryption: an RSA key wraps the data key",
            "Blob Storage",
            "Functions",
            "Azure ML endpoints",
            "Ubuntu and NVIDIA GPU VMs",
        ],
    },
    {
        name: "AWS",
        note: "EdTech and SaaS platforms",
        items: ["EC2", "S3 with tenant-scoped uploads", "CloudFront", "Multi-app production hosts"],
    },
    {
        name: "DigitalOcean & more",
        note: "Multi-tenant and own products",
        items: ["Droplets", "Private VPC behind jump hosts", "Oracle Cloud (ARM)", "Cloudflare R2", "Firebase"],
    },
];

export const infraStats: { value: string; label: string }[] = [
    { value: "130+", label: "Tenant domains on automated SSL" },
    { value: "4", label: "Cloud providers in production" },
    { value: "300+", label: "API tests in one CI suite" },
];
