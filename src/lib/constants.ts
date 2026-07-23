// ─────────────────────────────────────────────
// SITE CONFIGURATION
// ─────────────────────────────────────────────

export const SITE_CONFIG = {
    name: "Digitek Hub",
    tagline: "Digital Transformation Partner",
    description:
        "Digitek Hub is a digital transformation partner helping African businesses use technology to increase revenue, automate operations, and scale faster — through custom software, Microsoft Dynamics 365, AI automation, cloud infrastructure, and digital marketing.",
    baseUrl: "https://www.digitekhub.io",
    networkSiteUrl: "https://network.digitekhub.io",
    blogUrl: "https://www.blog.digitekhub.io/",
    bookingUrl: "https://calendly.com/digitek/new-meeting",
} as const;

export const CONTACT_INFO = {
    phone: { display: "+234 813 936 6884", href: "tel:+2348139366884" },
    email: {
        display: "hello@digitekhub.io",
        href: "mailto:hello@digitekhub.io",
    },
    careersEmail: {
        display: "career@digitekhub.io",
        href: "mailto:career@digitekhub.io?subject=Speculative%20Application&body=Hi%20Digitek%20Hub%20team%2C%0A%0AI%27d%20like%20to%20be%20considered%20for%20future%20opportunities.%0A%0ARole(s)%20I%27m%20interested%20in%3A%20%0ALinkedIn%2Fportfolio%3A%20%0A%0APlease%20find%20my%20CV%20attached.%0A%0AThanks%2C%0A",
    },
    whatsapp: {
        display: "Chat on WhatsApp",
        href: "https://wa.link/tq04f5",
    },
    address: "22 Glovo Road, Ikoyi, Lagos, Nigeria",
    mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.747183021481!2d3.39361331477063!3d6.45310009531187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2b9b7b9b7b%3A0x123456789abcdef0!2s21%20Glovo%20Rd%2C%20Ikoyi%20106104%2C%20Lagos!5e0!3m2!1sen!2sng!4v1678912345678!5m2!1sen!2sng",
} as const;

export const SOCIAL_LINKS = {
    instagram: {
        href: "https://www.instagram.com/digitek_io/",
        label: "Instagram",
    },
    linkedin: {
        href: "https://linkedin.com/company/digitekio/",
        label: "LinkedIn",
    },
    facebook: {
        href: "https://www.facebook.com/profile.php?id=61579287958396",
        label: "Facebook",
    },
    tiktok: { href: "https://www.tiktok.com/@digitek_io", label: "TikTok" },
} as const;

export type NavLink = { label: string; href: string; external?: boolean };

export const NAV_LINKS: NavLink[] = [
    { label: "About", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Gallery", href: "/gallery" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: SITE_CONFIG.blogUrl, external: true },
    {
        label: "Digitek Network",
        href: SITE_CONFIG.networkSiteUrl,
        external: true,
    },
];

// ─────────────────────────────────────────────
// SOLUTIONS — single source of truth. Drives the
// homepage grid, the /solutions index, and the
// dynamic /solutions/[slug] template.
//
// Updated per the "Digital Transformation Partner"
// repositioning brief: outcome-first copy, and
// "Customer Support" swapped for "AI & Business
// Automation" to match the six services called out
// in the new homepage copy deck.
// ─────────────────────────────────────────────

export type SolutionDetail = {
    title: string;
    icon:
        | "code"
        | "cloud"
        | "microsoft"
        | "palette"
        | "bullhorn"
        | "headset"
        | "ai";
    slug: string;
    summary: string;
    intro: string;
    sections: { title: string; body: string }[];
};

export const SOLUTIONS: SolutionDetail[] = [
    {
        title: "Custom Software Development",
        icon: "code",
        slug: "custom-software-development",
        summary:
            "Build web and mobile applications tailored specifically to your business processes — not generic software that forces you to change how you work.",
        intro: "We build modern software solutions tailored to your business goals and infrastructure. Our team of experienced developers crafts user-friendly applications and connects your entire digital ecosystem through seamless system integration.",
        sections: [
            {
                title: "Custom App Development (Web, Mobile, Desktop)",
                body: "We design and develop high-performance applications for all platforms. Whether it's a mobile app for iOS/Android, a web platform, or a cross-platform desktop tool, we deliver responsive, secure, and scalable products that align with your vision.",
            },
            {
                title: "System Architecture & Backend Engineering",
                body: "We ensure your software is built on a rock-solid foundation. Our engineers design clean, maintainable backend systems that power complex business logic, handle high loads, and support future growth.",
            },
            {
                title: "API Development & Third-Party Integrations",
                body: "We create custom APIs and integrate your software with third-party tools — payment gateways, CRMs, ERPs, and analytics platforms — to streamline workflows and improve data consistency across systems.",
            },
            {
                title: "Automation & Workflow Optimization",
                body: "We automate repetitive tasks and optimize operational processes using smart software and integrations, improving productivity and freeing your team to focus on high-value work.",
            },
        ],
    },
    {
        title: "Microsoft Dynamics 365",
        icon: "microsoft",
        slug: "microsoft-dynamics",
        summary:
            "Manage your customers, sales, finance, and operations from one intelligent platform designed to help your business scale efficiently.",
        intro: "Connect your teams, streamline operations, and improve decision-making with Microsoft Dynamics 365 — an intelligent business application suite that grows with you.",
        sections: [
            {
                title: "CRM & ERP Implementation",
                body: "We implement Microsoft Dynamics 365 to unify customer relationship management and enterprise resource planning — sales, service, operations, and finance in one place.",
            },
            {
                title: "Custom Module Development",
                body: "Need more than out-of-the-box functionality? We develop custom modules tailored to your processes — industry-specific workflows, reporting, or third-party integrations.",
            },
            {
                title: "Data Migration & Power BI Dashboards",
                body: "We handle safe, accurate data migration from legacy systems into Dynamics 365, and build custom Power BI dashboards to visualize key metrics in real time.",
            },
            {
                title: "Integration with Office 365 & Third-Party Tools",
                body: "We connect Dynamics 365 with Office apps, SharePoint, Teams, and external systems for a unified digital workspace.",
            },
        ],
    },
    {
        title: "AI & Business Automation",
        icon: "ai",
        slug: "ai-business-automation",
        summary:
            "Automate repetitive tasks, customer support, internal workflows, reporting, and lead management using AI-powered solutions that save time and reduce costs.",
        intro: "We help you put AI to work inside the business — not as a buzzword, but as a practical way to cut manual effort, respond to customers faster, and give your team their time back.",
        sections: [
            {
                title: "AI Customer Support & Chat Automation",
                body: "We build AI-powered chat and support flows that answer common questions instantly, qualify leads, and route complex issues to your team — 24/7.",
            },
            {
                title: "Workflow & Reporting Automation",
                body: "We identify the repetitive, manual steps eating up your team's week — data entry, approvals, status reports — and automate them end-to-end.",
            },
            {
                title: "AI-Assisted Lead Management",
                body: "We connect your forms, inbox, and CRM with automation that scores, routes, and follows up with leads so none fall through the cracks.",
            },
            {
                title: "Custom AI Integrations",
                body: "From internal copilots to document processing, we integrate AI models into your existing tools rather than asking you to adopt a new one.",
            },
        ],
    },
    {
        title: "Cloud Solutions",
        icon: "cloud",
        slug: "cloud",
        summary:
            "Move your business to secure, scalable cloud infrastructure that improves performance, protects your data, and supports business growth.",
        intro: "Modern businesses run in the cloud. We help you move your infrastructure, apps, and data to the cloud — safely and strategically — while enabling long-term agility and cost savings.",
        sections: [
            {
                title: "Cloud Migration & Hybrid Architecture",
                body: "We assess your current environment, plan your migration roadmap, and execute seamless transitions to public, private, or hybrid cloud setups — without downtime or data loss.",
            },
            {
                title: "Infrastructure as a Service (IaaS)",
                body: "We build and manage cloud infrastructure tailored to your needs, providing reliable, on-demand compute, storage, and networking resources.",
            },
            {
                title: "DevOps Automation & CI/CD Pipelines",
                body: "We implement DevOps best practices — automating deployment, testing, and infrastructure management with CI/CD pipelines to speed up development and reduce risk.",
            },
            {
                title: "Cost Optimization & Ongoing Management",
                body: "We monitor your cloud usage and optimize for performance and budget, identifying savings and managing backups and security proactively.",
            },
        ],
    },
    {
        title: "Digital Marketing & SEO",
        icon: "bullhorn",
        slug: "digital-marketing-seo",
        summary:
            "Generate qualified leads through SEO, paid advertising, content marketing, and digital campaigns designed to increase visibility and sales.",
        intro: "We craft performance-driven strategies that increase visibility, engagement, and conversion across digital platforms.",
        sections: [
            {
                title: "Social Media Management & Content Creation",
                body: "We manage your presence across LinkedIn, Instagram, Facebook, and TikTok — content calendars, publishing, community engagement.",
            },
            {
                title: "SEO & Performance-Driven Content Strategy",
                body: "We optimize your website and blog for search engines, backed by keyword research and data, to improve rankings and organic traffic.",
            },
            {
                title: "PPC, Display & Remarketing Campaigns",
                body: "We launch and manage paid campaigns on Google, Facebook, and LinkedIn — maximizing ROI through continuous A/B testing and targeting.",
            },
            {
                title: "Analytics Tracking & KPI Reporting",
                body: "We set up Google Analytics, Facebook Pixel, and custom dashboards to track campaign performance and refine strategy continuously.",
            },
        ],
    },
    {
        title: "Branding & UI/UX Design",
        icon: "palette",
        slug: "branding-ui-ux-design",
        summary:
            "Create memorable brands and digital experiences that build trust, improve engagement, and convert visitors into loyal customers.",
        intro: "We help you tell your story in a way that resonates. Whether you're starting fresh or rebranding for a new phase of growth, our branding and product design work creates a clear, memorable identity.",
        sections: [
            {
                title: "Logo & Visual Identity Design",
                body: "We create a compelling logo and cohesive visual identity — colors, typography, icons, and imagery — that reflects your brand's essence and stands out in your industry.",
            },
            {
                title: "UI/UX Product Design",
                body: "We design intuitive, conversion-focused interfaces for web and mobile products, backed by research and usability testing.",
            },
            {
                title: "Brand Guidelines & Rollout Strategy",
                body: "We document your brand rules and provide a roadmap for rolling it out across digital and print channels, ensuring consistency at every touchpoint.",
            },
            {
                title: "Rebranding & Visual Refresh Services",
                body: "If your brand has evolved, we help reposition and revitalize it — modernizing your look while preserving your equity and values.",
            },
        ],
    },
];

export function findSolution(slug: string) {
    return SOLUTIONS.find((s) => s.slug === slug);
}

// ─────────────────────────────────────────────
// TEAM
// ─────────────────────────────────────────────

export const TEAM_MEMBERS = [
    {
        name: "Oluwayomi Kolawole",
        role: "Project Manager",
        imageKey: "yomi.jpg",
        linkedin: "https://www.linkedin.com/in/oluwayomi-kolawole0/",
    },
    {
        name: "Franklin Nkwocha",
        role: "Software Engineer",
        imageKey: "franklin.jpg",
        linkedin: "https://www.linkedin.com/in/franklin-n/",
    },
    {
        name: "Siddhartha Babu",
        role: "Data Analyst",
        imageKey: "siddarth.jpeg",
        linkedin: "https://www.linkedin.com/in/siddhartha-babu/",
    },
    {
        name: "Favour Uyonwu",
        role: "UI/UX Designer",
        imageKey: "favour.png",
        linkedin: "https://www.linkedin.com/in/favouruyonwu/",
    },
] as const;

// ─────────────────────────────────────────────
// TESTIMONIALS
// ─────────────────────────────────────────────

export type Testimonial = {
    solution: string;
    text: string;
    author: string;
    rating: 1 | 2 | 3 | 4 | 5;
};

export const TESTIMONIALS: Testimonial[] = [
    {
        solution: "Software Development",
        text: "Digitek designed our ITOPOZI Pathway Programme website, and the result was exactly what we needed — clear, engaging, and easy to use. Working with Digitek was smooth; they listened, paid attention to detail, and delivered something we're proud of.",
        author: "Elena M., Operations Manager, Itopozi Ltd",
        rating: 5,
    },
    {
        solution: "Cloud Solutions",
        text: "Partnering with Digitek for our cloud migration made a complex process feel manageable. They provided a clear roadmap, ensured data integrity, and helped us optimize our infrastructure for performance and cost.",
        author: "David Matthew, CTO, IQue Hub",
        rating: 5,
    },
    {
        solution: "Microsoft Dynamics 365",
        text: "Working with Digitek has been a game-changer. Their team delivered a custom software solution that streamlined our workflow, migrated us to the cloud with zero downtime, and implemented Dynamics 365 to improve our customer management.",
        author: "Adaeze Okonkwo, COO, Ipozi Ltd",
        rating: 5,
    },
    {
        solution: "Microsoft Dynamics 365",
        text: "Digitek helped us implement Microsoft Dynamics 365 to bring all of our customer data and sales processes under one roof, with thorough staff training. Visibility across departments has significantly improved decision-making.",
        author: "Nina S., Director of Sales, ClearPath Healthcare",
        rating: 5,
    },
];

export const TESTIMONIALS_SECTION = {
    eyebrow: "Testimonials",
    heading: "Businesses That Trust Digitekhub",
    body: "Hear from organizations that have transformed their operations and accelerated growth with our digital solutions.",
} as const;

// ─────────────────────────────────────────────
// CAREERS
// ─────────────────────────────────────────────

export type Job = {
    id: string;
    title: string;
    location: string;
    department: string;
    type: string;
    description: string;
    isOpen: boolean;
};

export const JOBS: Job[] = [
    {
        id: "graphic-designer",
        title: "Graphic Designer",
        location: "Remote",
        department: "Design",
        type: "Full-time",
        description: "Join our team to design amazing products.",
        isOpen: false,
    },
    {
        id: "business-developer",
        title: "Business Developer",
        location: "Remote",
        department: "Marketing",
        type: "Full-time",
        description: "Lead our marketing efforts and grow our brand.",
        isOpen: false,
    },
    {
        id: "dynamics-developer",
        title: "Microsoft Dynamics 365 Developer",
        location: "Remote",
        department: "Engineering",
        type: "Full-time",
        description: "Collaborate with teams to provide technical expertise.",
        isOpen: false,
    },
];

// ─────────────────────────────────────────────
// SEO — per-page metadata, single source of truth
// ─────────────────────────────────────────────

export const PAGE_METADATA = {
    home: {
        title: "Digitek Hub | Digital Transformation Partner",
        description: SITE_CONFIG.description,
    },
    about: {
        title: "About Digitek Hub | Digital Transformation Partner",
        description:
            "Digitek Hub blends technology, creativity, and strategy — software development, Microsoft Dynamics 365, AI automation, cloud architecture, branding, and digital marketing — to help businesses scale securely.",
    },
    solutions: {
        title: "Our Solutions | Digitek Hub",
        description:
            "Explore Digitek Hub's solutions: custom software, Microsoft Dynamics 365, AI & business automation, cloud infrastructure, digital marketing, and branding & UI/UX design.",
    },
    contact: {
        title: "Contact Digitek Hub | Talk To Our Team",
        description:
            "Get in touch with Digitek Hub for software development, cloud, CRM, AI automation, branding, or digital marketing. We usually reply within one business day.",
    },
    careers: {
        title: "Careers at Digitek Hub | Work With Us",
        description:
            "Explore remote-friendly, flexible opportunities at Digitek Hub and join our mission to make work life simpler and more productive.",
    },
    gallery: {
        title: "Gallery | Digitek Hub",
        description:
            "A look inside Digitek Hub — our team, our workspace, and the events and milestones along the way.",
    },
} as const;

// ─────────────────────────────────────────────
// WHY CHOOSE US — accordion content (Solutions page)
// ─────────────────────────────────────────────

export type WhyChoosePoint = { title: string; body: string };

export const WHY_CHOOSE_POINTS: WhyChoosePoint[] = [
    {
        title: "Tailored Solutions for Your Needs",
        body: "We craft solutions that are specifically designed to address your unique business challenges and objectives.",
    },
    {
        title: "Proven Expertise & Innovation",
        body: "With years of experience and a focus on innovation, we combine the latest technologies with industry best practices to deliver cutting-edge solutions.",
    },
    {
        title: "Seamless Support & Collaboration",
        body: "We work closely with you throughout the entire process, providing ongoing support and ensuring seamless collaboration to achieve your goals.",
    },
];

// ─────────────────────────────────────────────
// WHY BUSINESSES CHOOSE US — homepage checklist,
// distinct from the WHY_CHOOSE_POINTS accordion.
// ─────────────────────────────────────────────

export const WHY_CHOOSE_HOME: string[] = [
    "Business-first approach — not just technology",
    "End-to-end digital transformation",
    "Dedicated support after project delivery",
    "Scalable solutions built for growth",
    "Transparent communication",
    "Experienced team across multiple industries",
    "Focused on measurable ROI",
];

// ─────────────────────────────────────────────
// HOW WE WORK — process section
// ─────────────────────────────────────────────

export type ProcessStep = { step: string; title: string; body: string };

export const PROCESS_STEPS: ProcessStep[] = [
    {
        step: "1",
        title: "Discover",
        body: "We understand your business goals, challenges, and opportunities.",
    },
    {
        step: "2",
        title: "Plan",
        body: "We develop a clear digital strategy tailored to your objectives.",
    },
    {
        step: "3",
        title: "Build",
        body: "Our experts design, develop, and implement your solution.",
    },
    {
        step: "4",
        title: "Launch",
        body: "We deploy, test, train your team, and ensure everything works seamlessly.",
    },
    {
        step: "5",
        title: "Grow",
        body: "We continue optimizing and supporting your business as it scales.",
    },
];

// ─────────────────────────────────────────────
// INDUSTRIES
// ─────────────────────────────────────────────

export const INDUSTRIES: string[] = [
    "Healthcare",
    "Education",
    "Financial Services",
    "Real Estate",
    "Hospitality",
    "Retail",
    "Manufacturing",
    "Startups",
    "Professional Services",
    "Government",
    "NGOs",
    "Telecommunications",
];

// ─────────────────────────────────────────────
// PROJECTS — homepage "Real Solutions. Real
// Business Impact." showcase. Each project is
// either a "website" project (click opens a
// modal that links out to the live site) or a
// "branding" project (click opens a modal with
// an in-page image gallery).
// ─────────────────────────────────────────────

export type Project = {
    id: string;
    name: string;
    category: string;
    type: "website" | "branding";
    imageKey?: string;
    tint: string; // fallback background when no image is supplied yet
    span?: "wide" | "normal";
    summary: string;
    url?: string; // for type: "website"
    gallery?: string[]; // imageKeys, for type: "branding"
};

export const PROJECTS: Project[] = [
    {
        id: "iqhub-website",
        name: "IQ-Hub Website",
        imageKey: "iqhub-web.png",
        category: "Web Design & Development",
        type: "website",
        tint: "#3B5B82",
        span: "wide",
        summary:
            "A full marketing site and client portal rebuild for IQ-Hub, focused on clear service positioning and a faster path to booking a call.",
        url: "https://iq-hub.example.com",
    },
    {
        id: "iqhub-branding",
        name: "IQ-Hub Branding",
        imageKey: "IQBranding.jpeg",
        category: "Brand Identity",
        type: "branding",
        tint: "#3B5B82",
        summary:
            "Logo, color system, and brand guidelines built to give IQ-Hub a consistent look across web, print, and social.",
        gallery: ["IQBranding.jpeg", "iqhub-website.png", "iqhub-web.png"],
    },
    {
        id: "digitek-branding",
        name: "Digitek Branding",
        imageKey: "DigitekBranding.png",
        category: "Brand Identity",
        type: "branding",
        tint: "#7a0004",
        summary:
            "Our own visual identity — the red-and-black system, type pairing, and iconography used across every Digitek Hub touchpoint.",
        gallery: ["DigitekBranding.png", "DigitekLogo.png"],
    },
    {
        id: "itopozi-website",
        name: "Itopozi Website",
        imageKey: "ItopoziWebImg.png",
        category: "Web Design & Development",
        type: "website",
        tint: "#003657",
        span: "wide",
        summary:
            "A clear, engaging site for the Itopozi Pathway Programme, designed to make a complex offering easy to understand and act on.",
        url: "https://itopozi.com",
    },
];

export const brandKeywords = [
    "digitek hub",
    "digitek hub software company",
    "digitek hub developers",
    "digitek hub tech solutions",
    "digital transformation partner africa",
];
