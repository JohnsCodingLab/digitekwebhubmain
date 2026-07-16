// ─────────────────────────────────────────────
// SITE CONFIGURATION
// ─────────────────────────────────────────────

export const SITE_CONFIG = {
    name: "Digitek Hub",
    tagline: "Digital Solutions & Business Growth Partner",
    description:
        "Digitek Hub is a full-stack software development and digital transformation company helping startups, SMEs, and enterprises build scalable applications — software development, Microsoft Dynamics 365, cloud, branding, and digital strategy.",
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
    whatsapp: {
        display: "Chat on WhatsApp",
        href: "https://wa.me/message/UVP5FK3ABYYJA1",
    },
    address: "21 Glovo Road, Ikoyi, Lagos, Nigeria",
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
    tiktok: { href: "https://www.tiktok.com/@digitek_io", label: "TikTok" },
} as const;

export type NavLink = { label: string; href: string; external?: boolean };

export const NAV_LINKS: NavLink[] = [
    { label: "About", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Careers", href: "/careers" },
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
// dynamic /solutions/[slug] template, replacing
// six near-duplicate page.tsx + CSS file pairs.
// ─────────────────────────────────────────────

export type SolutionDetail = {
    title: string;
    icon: "code" | "cloud" | "microsoft" | "palette" | "bullhorn" | "headset";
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
            "Build secure, scalable web and mobile applications tailored to your business needs.",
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
        title: "Cloud Infrastructure & Migration",
        icon: "cloud",
        slug: "cloud",
        summary:
            "Confident cloud migration with secure, scalable solutions on AWS, Azure & Google Cloud.",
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
        title: "Microsoft Dynamics 365 CRM",
        icon: "microsoft",
        slug: "microsoft-dynamics",
        summary:
            "Automate and simplify your customer journey with CRM and ERP systems powered by Microsoft Dynamics 365.",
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
        title: "Brand Strategy & Visual Identity",
        icon: "palette",
        slug: "brand-strategy",
        summary:
            "Craft a strong, consistent brand that reflects your mission and engages your audience.",
        intro: "We help you tell your story in a way that resonates. Whether you're starting fresh or rebranding for a new phase of growth, our branding solutions create a clear, memorable identity.",
        sections: [
            {
                title: "Logo & Visual Identity Design",
                body: "We create a compelling logo and cohesive visual identity — colors, typography, icons, and imagery — that reflects your brand's essence and stands out in your industry.",
            },
            {
                title: "Messaging, Tone of Voice & Brand Story",
                body: "We define the language your brand uses to speak to your audience — taglines to mission statements — consistent, authentic, and aligned with your values.",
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
    {
        title: "Digital & Social Media Strategy",
        icon: "bullhorn",
        slug: "digital-strategy",
        summary:
            "Attract and convert with SEO, content, and paid media strategies tailored to your audience.",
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
        title: "Customer Support",
        icon: "headset",
        slug: "customer-support",
        summary:
            "Deliver fast, reliable, and personalized customer service with multi-channel support systems.",
        intro: "We help you build world-class support operations that keep your customers happy, loyal, and coming back.",
        sections: [
            {
                title: "24/7 Support Operations (Chat, Phone, Email)",
                body: "Round-the-clock customer service through live chat, email, or phone — customized to your business needs and SLA goals.",
            },
            {
                title: "Helpdesk Setup (Zendesk, Freshdesk, etc.)",
                body: "We set up and customize helpdesk platforms to manage tickets, track issues, and improve response times with automated workflows.",
            },
            {
                title: "Knowledge Base & Self-Service Portals",
                body: "Comprehensive support content — FAQs, guides, videos — to reduce ticket volume and empower customers to self-serve.",
            },
            {
                title: "Support Team Training & SOP Development",
                body: "We help you build and train internal support teams with standardized procedures and tone guides for consistent service delivery.",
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
        imageKey: "yomi",
        linkedin: "https://www.linkedin.com/in/oluwayomi-kolawole0/",
    },
    {
        name: "Franklin Nkwocha",
        role: "Software Engineer",
        imageKey: "franklin",
        linkedin: "https://www.linkedin.com/in/franklin-n/",
    },
    {
        name: "Siddhartha Babu",
        role: "Data Analyst",
        imageKey: "siddarth",
        linkedin: "https://www.linkedin.com/in/siddhartha-babu/",
    },
    {
        name: "Favour Uyonwu",
        role: "UI/UX Designer",
        imageKey: "favour",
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
        title: "Digitek Hub | Digital Solutions & Business Growth Partner",
        description: SITE_CONFIG.description,
    },
    about: {
        title: "About Digitek Hub | Software & Digital Solutions Company",
        description:
            "Digitek Hub blends technology, creativity, and strategy — software development, Microsoft Dynamics 365, cloud architecture, branding, and customer engagement — to help businesses scale securely.",
    },
    solutions: {
        title: "Our Solutions | Digitek Hub",
        description:
            "Explore Digitek Hub's solutions: custom software, cloud infrastructure, Microsoft Dynamics 365, brand strategy, digital marketing, and customer support.",
    },
    contact: {
        title: "Contact Digitek Hub | Talk To Our Team",
        description:
            "Get in touch with Digitek Hub for software development, cloud, CRM, branding, or digital strategy. We usually reply within one business day.",
    },
    careers: {
        title: "Careers at Digitek Hub | Work With Us",
        description:
            "Explore remote-friendly, flexible opportunities at Digitek Hub and join our mission to make work life simpler and more productive.",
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
// PROJECTS — homepage showcase. Swap `imageKey`
// for a real screenshot in /public when available;
// until then these render as solid brand-tinted
// cards (see ProjectsShowcase.tsx), never broken
// <img> tags.
// ─────────────────────────────────────────────

export type Project = {
    name: string;
    category: string;
    imageKey?: string;
    tint: string; // fallback background when no image is supplied yet
    span?: "wide" | "normal";
};

export const PROJECTS: Project[] = [
    {
        name: "IQ-Hub Website",
        category: "Web Design & Development",
        tint: "#3B5B82",
        span: "wide",
    },
    { name: "IQ-Hub Branding", category: "Brand Identity", tint: "#3B5B82" },
    { name: "Digitek Branding", category: "Brand Identity", tint: "#7a0004" },
    {
        name: "Itopozi Website",
        category: "Web Design & Development",
        tint: "#003657",
        span: "wide",
    },
];

export const brandKeywords = [
    "digitek hub",
    "digitek hub software company",
    "digitek hub developers",
    "digitek hub tech solutions",
];
