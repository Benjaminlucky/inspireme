// ── Portfolio project data ──
// Add real images to /public/portfolio/ and update imagePath fields

export const PROJECTS = [
  {
    slug: "graygold-realty",
    num: "01",
    client: "GrayGold Realty",
    title: "Luxury Real Estate Platform",
    headline: "Turning a property brand into a digital destination.",
    tags: ["Branding", "Web Development"],
    category: "web",
    year: "2024",
    duration: "10 weeks",
    result: "340% increase in qualified leads in 90 days",
    challenge:
      "GrayGold Realty had a strong property portfolio but a digital presence that didn't reflect their premium positioning. Competitors were outranking them on Google and their website wasn't converting visitors into enquiries.",
    solution:
      "We rebuilt their entire digital identity from the ground up — a new brand system, a high-performance Next.js website with YouTube video embeds, property search, and a PHP REST API backend. Every detail was engineered to convert.",
    results: [
      "340% increase in qualified leads within 90 days",
      "Top 3 Google ranking for key Lagos property terms",
      "4.8s → 1.2s page load time improvement",
      "WhatsApp enquiry integration driving 60% of new leads",
    ],
    services: ["Brand Identity", "Web Development", "SEO", "API Development"],
    palette: ["#0a0808", "#f95006", "#cc2200"],
    featured: true,
    clientQuote:
      "InspireMe transformed how our clients see us online. The new platform doesn't just look premium — it performs like it.",
    clientName: "CEO, GrayGold Realty",
    metrics: [
      { value: "340%", label: "Lead Increase" },
      { value: "1.2s", label: "Load Time" },
      { value: "Top 3", label: "Google Rank" },
      { value: "60%", label: "WhatsApp Leads" },
    ],
    deliverables: [
      "Brand identity system & guidelines",
      "Custom Next.js frontend (React, Tailwind)",
      "PHP REST API backend",
      "Property search & filtering",
      "YouTube video embed system",
      "WhatsApp integration",
      "Full SEO implementation with JSON-LD",
      "Google Search Console setup",
    ],
    process: [
      {
        phase: "Discovery",
        weeks: "1–2",
        desc: "Brand audit, competitor analysis, technical requirements mapping, and stakeholder interviews.",
      },
      {
        phase: "Design",
        weeks: "3–4",
        desc: "Brand identity, UI/UX wireframes, design system, and client approval rounds.",
      },
      {
        phase: "Build",
        weeks: "5–8",
        desc: "Frontend development, API architecture, CMS integration, and property search implementation.",
      },
      {
        phase: "Launch",
        weeks: "9–10",
        desc: "SEO setup, performance optimisation, testing, deployment, and team handover.",
      },
    ],
  },
  {
    slug: "alaafin-imperial-court",
    num: "02",
    client: "Alaafin Imperial Court",
    title: "Smart City Brand Identity",
    headline: "Heritage meets modernity — a brand worthy of royalty.",
    tags: ["Branding", "Print"],
    category: "branding",
    year: "2024",
    duration: "8 weeks",
    result: "₦120M in property enquiries post-launch",
    challenge:
      "A premium real estate development honouring HIM Oba Lamidi Olayiwola Adeyemi III needed a brand identity that communicated both cultural prestige and modern smart city vision to high-net-worth investors.",
    solution:
      "We developed a complete brand system drawing from Yoruba royal symbolism combined with contemporary luxury aesthetics. The identity covered investor prospectus, site signage, digital assets, and launch collateral.",
    results: [
      "₦120M in investor enquiries within launch week",
      "Brand featured in 3 major Nigerian property publications",
      "Full sellout of Phase 1 plots within 60 days of launch",
    ],
    services: [
      "Brand Strategy",
      "Visual Identity",
      "Print Production",
      "Investor Collateral",
    ],
    palette: ["#080a0a", "#f95006", "#996600"],
    featured: true,
    clientQuote:
      "The brand they created perfectly honours the legacy of HIM while positioning the development for the future. Investors were impressed from the first page.",
    clientName: "Project Director, Alaafin Imperial Court",
    metrics: [
      { value: "₦120M", label: "Enquiries" },
      { value: "60 days", label: "Phase 1 Sellout" },
      { value: "3", label: "Media Features" },
      { value: "8 wks", label: "Delivery" },
    ],
    deliverables: [
      "Brand strategy & positioning document",
      "Complete visual identity system",
      "Royal-inspired logo & symbol suite",
      "64-page investor prospectus",
      "Site entrance signage designs",
      "Digital marketing assets",
      "Launch event collateral",
      "Brand guidelines document",
    ],
    process: [
      {
        phase: "Research",
        weeks: "1–2",
        desc: "Cultural research, royal symbolism study, luxury real estate benchmarking, and investor persona development.",
      },
      {
        phase: "Concept",
        weeks: "3–4",
        desc: "Three brand directions presented, refined to final concept with client and royal family approval.",
      },
      {
        phase: "Design",
        weeks: "5–7",
        desc: "Full identity rollout across all print and digital touchpoints.",
      },
      {
        phase: "Deliver",
        weeks: "8",
        desc: "Print production oversight, digital asset delivery, and brand guidelines handover.",
      },
    ],
  },
  {
    slug: "estate-syndicates",
    num: "03",
    client: "Estate Syndicates",
    title: "Investment Web Application",
    headline: "A platform that makes real estate investment accessible to all.",
    tags: ["Web Development", "SEO"],
    category: "web",
    year: "2023",
    duration: "14 weeks",
    result: "Top 3 Google ranking for target keywords in 60 days",
    challenge:
      "Estate Syndicates needed a full-stack investment platform allowing multiple investor tiers, property listings, and secure user accounts — built fast, built to scale.",
    solution:
      "We architected a React/Express/MongoDB platform with full authentication, forgot/reset password flows, investor dashboards, and Brevo email integration. SEO-optimised from day one.",
    results: [
      "Top 3 Google position within 60 days",
      "₦45M in investment interest in first quarter",
      "Zero critical security incidents since launch",
      "Sub-2s load times on all key pages",
    ],
    services: [
      "Full-Stack Development",
      "UI/UX Design",
      "Technical SEO",
      "Email Integration",
    ],
    palette: ["#020a04", "#f95006", "#00aa44"],
    featured: true,
    clientQuote:
      "The platform they built handles everything — investor accounts, property listings, emails — without a single major issue since launch.",
    clientName: "Founder, Estate Syndicates",
    metrics: [
      { value: "Top 3", label: "Google Rank" },
      { value: "₦45M", label: "Q1 Investment" },
      { value: "<2s", label: "Page Load" },
      { value: "0", label: "Security Issues" },
    ],
    deliverables: [
      "React/Vite frontend application",
      "Node.js/Express REST API",
      "MongoDB database architecture",
      "JWT authentication system",
      "Forgot/reset password flows",
      "Investor dashboard UI",
      "Brevo email integration",
      "Full technical SEO setup",
    ],
    process: [
      {
        phase: "Architecture",
        weeks: "1–2",
        desc: "System design, database schema, API endpoint mapping, and tech stack finalisation.",
      },
      {
        phase: "UI/UX",
        weeks: "3–4",
        desc: "Wireframes, component design, design system, and user flow testing.",
      },
      {
        phase: "Development",
        weeks: "5–12",
        desc: "Frontend and backend development, auth implementation, testing, and email integration.",
      },
      {
        phase: "Launch",
        weeks: "13–14",
        desc: "SEO implementation, performance tuning, security audit, and deployment.",
      },
    ],
  },
  {
    slug: "gabvic-homes",
    num: "04",
    client: "Gabvic Homes",
    title: "Campaign & Video Production",
    headline: "A brand film that sells properties before the sales team does.",
    tags: ["Video Production", "Digital Marketing"],
    category: "video",
    year: "2024",
    duration: "6 weeks",
    result: "2.4M organic reach in 30 days",
    challenge:
      "Gabvic Homes had premium properties but no compelling visual content to drive social media engagement or support their sales team during site visits.",
    solution:
      "We produced a cinematic brand film plus a suite of social media content — reels, testimonial videos, and property walkthroughs. Paired with a targeted Meta ad campaign.",
    results: [
      "2.4M organic reach within 30 days",
      "180% increase in Instagram follower growth",
      "Brand film used as primary sales tool by all agents",
      "47 direct property enquiries from a single reel",
    ],
    services: [
      "Video Production",
      "Social Media Content",
      "Meta Advertising",
      "Copywriting",
    ],
    palette: ["#0a0208", "#f95006", "#8800cc"],
    featured: true,
    clientQuote:
      "Our agents now open every client meeting by showing the brand film. It closes deals faster than any brochure we've ever made.",
    clientName: "Head of Sales, Gabvic Homes",
    metrics: [
      { value: "2.4M", label: "Organic Reach" },
      { value: "180%", label: "Follower Growth" },
      { value: "47", label: "Reel Enquiries" },
      { value: "6 wks", label: "Delivery" },
    ],
    deliverables: [
      "3-minute cinematic brand film",
      "12 Instagram Reels (30–60s)",
      "4 property walkthrough videos",
      "3 client testimonial videos",
      "Meta ad campaign setup & management",
      "Ad copywriting & A/B variants",
      "Monthly analytics report",
      "All raw footage & edited masters",
    ],
    process: [
      {
        phase: "Pre-Production",
        weeks: "1–2",
        desc: "Script development, storyboarding, location scouting, talent casting, and shoot scheduling.",
      },
      {
        phase: "Production",
        weeks: "3",
        desc: "3-day shoot across property sites. Cinematic lighting, drone footage, and testimonial recordings.",
      },
      {
        phase: "Post-Production",
        weeks: "4–5",
        desc: "Colour grading, sound design, motion graphics, subtitle creation, and platform formatting.",
      },
      {
        phase: "Campaign",
        weeks: "6",
        desc: "Meta campaign setup, audience targeting, A/B testing, and first-month performance review.",
      },
    ],
  },
  {
    slug: "kemchuta-homes",
    num: "05",
    client: "Kemchuta Homes",
    title: "Full-Stack Property Platform",
    headline: "A seamless digital home for a growing real estate brand.",
    tags: ["Web Development", "Branding"],
    category: "web",
    year: "2023",
    duration: "12 weeks",
    result: "220% increase in online enquiries",
    challenge:
      "Kemchuta Homes needed a unified digital platform that could serve both their realtor team and end customers — with separate auth flows, property management, and email notifications.",
    solution:
      "Built a React/Vite frontend with a Node.js/Express/MongoDB backend, implementing dual user types (Realtor and Admin), Resend email integration, and a full forgot/reset password system.",
    results: [
      "220% increase in online enquiries post-launch",
      "Realtor onboarding time reduced by 70%",
      "Zero downtime since launch",
      "Resend email delivery rate of 99.2%",
    ],
    services: [
      "Web Development",
      "Brand Identity",
      "Email Integration",
      "UX Design",
    ],
    palette: ["#080a04", "#f95006", "#226600"],
    featured: false,
    clientQuote:
      "Having a platform that works for both our team and our customers changed everything about how we operate.",
    clientName: "MD, Kemchuta Homes",
    metrics: [
      { value: "220%", label: "More Enquiries" },
      { value: "70%", label: "Faster Onboard" },
      { value: "99.2%", label: "Email Delivery" },
      { value: "0", label: "Downtime" },
    ],
    deliverables: [
      "React/Vite frontend",
      "Node.js/Express/MongoDB backend",
      "Dual auth system (Realtor + Admin)",
      "Resend transactional email",
      "Password reset flows",
      "Property listing management",
      "Brand identity refresh",
      "Responsive mobile design",
    ],
    process: [
      {
        phase: "Discovery",
        weeks: "1–2",
        desc: "User research, realtor workflow mapping, technical requirements, and system architecture.",
      },
      {
        phase: "Design",
        weeks: "3–4",
        desc: "UI/UX for both user types, brand refresh, component library.",
      },
      {
        phase: "Build",
        weeks: "5–10",
        desc: "Full-stack development, auth implementation, email integration, testing.",
      },
      {
        phase: "Launch",
        weeks: "11–12",
        desc: "Deployment, team training, performance tuning, and post-launch monitoring.",
      },
    ],
  },
  {
    slug: "phran6-properties",
    num: "06",
    client: "Phran6 Properties",
    title: "Brand Strategy & Identity",
    headline:
      "Building a brand that earns trust before the first conversation.",
    tags: ["Branding", "Digital Marketing"],
    category: "branding",
    year: "2023",
    duration: "6 weeks",
    result: "Brand recognition grew 3× in target market within 6 months",
    challenge:
      "A new property listing platform entering a crowded Lagos market needed to stand out immediately and build trust with both sellers and buyers from day one.",
    solution:
      "We developed the complete brand strategy — positioning, tagline, visual identity, tone of voice guide, and a 90-day digital marketing launch plan targeting Lagos, Abuja, Ibadan, and Enugu.",
    results: [
      "3× brand recognition growth in 6 months",
      "Tagline adopted across all marketing channels",
      "1,200 social media followers in first 30 days",
      "Secured 3 enterprise property listing contracts",
    ],
    services: [
      "Brand Strategy",
      "Visual Identity",
      "Tagline Development",
      "Marketing Strategy",
    ],
    palette: ["#0a0804", "#f95006", "#cc8800"],
    featured: false,
    clientQuote:
      '"Building Value. Securing the Future." — InspireMe nailed exactly what we needed to say to our market.',
    clientName: "Founder, Phran6 Properties",
    metrics: [
      { value: "3×", label: "Brand Recognition" },
      { value: "1,200", label: "30-Day Followers" },
      { value: "3", label: "Enterprise Clients" },
      { value: "6 wks", label: "Delivery" },
    ],
    deliverables: [
      "Brand strategy document",
      "Brand positioning & tagline",
      "Logo & visual identity system",
      "Color & typography system",
      "Brand voice & tone guide",
      "90-day marketing launch plan",
      "Social media templates",
      "Brand guidelines PDF",
    ],
    process: [
      {
        phase: "Research",
        weeks: "1",
        desc: "Market analysis, competitor audit, target audience research, and positioning workshops.",
      },
      {
        phase: "Strategy",
        weeks: "2",
        desc: "Brand positioning, tagline development, voice and tone definition.",
      },
      {
        phase: "Identity",
        weeks: "3–5",
        desc: "Logo design, visual system, collateral design, and template creation.",
      },
      {
        phase: "Handover",
        weeks: "6",
        desc: "Brand guidelines delivery, marketing plan, team presentation, and asset transfer.",
      },
    ],
  },
];

export const CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "branding", label: "Branding" },
  { id: "web", label: "Web & Tech" },
  { id: "video", label: "Video" },
  { id: "marketing", label: "Marketing" },
];
