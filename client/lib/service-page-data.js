// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SERVICE PAGE DATA
// Each service has: metadata, hero config, features, faqs
// All share the same component shell
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const BRANDING_DATA = {
  meta: {
    title: "Branding & Design Services | InspireMe Media Networks Nigeria",
    description:
      "World-class branding and design services in Nigeria. Logo design, visual identity, brand guidelines, packaging, and positioning. Build a brand that commands respect.",
    canonical: "https://inspirememedianetworks.com/services/branding",
  },
  hero: {
    number: "01 / 06",
    label: "Branding & Design",
    headline: ["Identity That", "Commands", "Respect."],
    tagline:
      "Your brand is not what you say it is. It's what they feel when they see it.",
    sub: "We build brand identities that go beyond logos. From visual language and brand guidelines to packaging and positioning — we make your brand unmistakable in any room.",
  },
  features: [
    {
      title: "Brand Strategy & Positioning",
      body: "Deep research into your market, audience, and competitors to define a clear brand position that sets you apart.",
    },
    {
      title: "Logo Design & Visual Identity",
      body: "A complete visual identity system — logo, color palette, typography, iconography — built to work across every touchpoint.",
    },
    {
      title: "Brand Guidelines",
      body: "A comprehensive brand standards document that ensures consistent application across all channels and team members.",
    },
    {
      title: "Packaging Design",
      body: "Product packaging that stands out on the shelf and communicates your brand story at the point of purchase.",
    },
    {
      title: "Brand Collateral",
      body: "Business cards, letterheads, presentation templates, and all physical brand touchpoints.",
    },
    {
      title: "Rebrand & Brand Refresh",
      body: "Strategic repositioning for established brands ready to evolve — without losing the equity they've built.",
    },
  ],
  faqs: [
    {
      q: "How long does a branding project take?",
      a: "A full brand identity project typically takes 4–8 weeks from discovery to final delivery, depending on scope. We provide a detailed timeline at the start of every engagement.",
    },
    {
      q: "Do you work with startups or only established businesses?",
      a: "Both. Whether you're launching your first brand or repositioning an established one, we have a process designed for your stage of growth.",
    },
    {
      q: "What do I need to prepare before we start?",
      a: "Ideally: a brief describing your business, target audience, competitors, and any references you like. Don't worry if you don't have all of this — we guide you through a discovery session.",
    },
    {
      q: "Do you own the final logo and brand assets?",
      a: "No. You own 100% of all final deliverables. We retain the right to display the work in our portfolio unless you request otherwise.",
    },
    {
      q: "Can you help us roll out the new brand internally?",
      a: "Yes. We offer brand rollout support, internal communication templates, and onboarding guides to help your team adopt the new identity consistently.",
    },
  ],
  ctaService: "Branding",
};

export const WEB_DATA = {
  meta: {
    title: "Web Development Services Nigeria | InspireMe Media Networks",
    description:
      "Professional web design and development in Nigeria. Custom websites, web apps, e-commerce, and CMS platforms built for speed, conversion, and scale.",
    canonical: "https://inspirememedianetworks.com/services/web",
  },
  hero: {
    number: "02 / 06",
    label: "Web Development",
    headline: ["Websites That", "Work as Hard", "as You Do."],
    tagline:
      "Your website is your hardest-working employee. Is it doing its job?",
    sub: "We design and build high-performance websites and web applications that don't just look world-class — they generate leads, build trust, and convert visitors into customers 24/7.",
  },
  features: [
    {
      title: "Custom Website Design & Development",
      body: "Bespoke websites designed from scratch around your brand, your audience, and your business goals.",
    },
    {
      title: "Web Application Development",
      body: "Complex web apps, dashboards, portals, and platforms built with React, Next.js, and modern backend technologies.",
    },
    {
      title: "E-commerce Development",
      body: "Online stores built to convert — Shopify, WooCommerce, or fully custom — with seamless checkout and inventory management.",
    },
    {
      title: "CMS Integration",
      body: "WordPress, Webflow, or headless CMS setups that give your team full control over content without touching code.",
    },
    {
      title: "Performance Optimisation",
      body: "Speed audits, Core Web Vitals fixes, caching, and CDN configuration to keep your site fast and Google happy.",
    },
    {
      title: "Maintenance & Support",
      body: "Monthly retainer plans covering updates, backups, security patches, and content changes so you can focus on your business.",
    },
  ],
  faqs: [
    {
      q: "How much does a website cost?",
      a: "Website projects vary based on scope and complexity. Entry-level business websites start from ₦300,000. We provide detailed, transparent quotes after an initial consultation.",
    },
    {
      q: "How long does a website take to build?",
      a: "A standard business website takes 4–6 weeks. Complex web applications or e-commerce platforms typically take 8–16 weeks depending on features.",
    },
    {
      q: "Will my website be mobile-responsive?",
      a: "Every website we build is mobile-first. We design and test across all device sizes before delivery.",
    },
    {
      q: "Do you host and maintain the website after launch?",
      a: "We offer ongoing maintenance retainers covering hosting coordination, security, updates, and content changes. We can also work with your existing hosting provider.",
    },
    {
      q: "Can I update the website myself after it's built?",
      a: "Yes. All our websites include a CMS or content management system so you can update text, images, and pages without technical knowledge.",
    },
  ],
  ctaService: "Web Development",
};

export const MARKETING_DATA = {
  meta: {
    title: "Digital Marketing Agency Nigeria | InspireMe Media Networks",
    description:
      "Results-driven digital marketing services in Nigeria. Social media management, content strategy, email marketing, and paid advertising. Grow your brand online.",
    canonical: "https://inspirememedianetworks.com/services/marketing",
  },
  hero: {
    number: "03 / 06",
    label: "Digital Marketing",
    headline: ["Stop Posting.", "Start", "Growing."],
    tagline: "We don't just manage your pages — we build revenue machines.",
    sub: "Full-funnel digital marketing ecosystems — from social media strategy and content creation to paid advertising and email automation — that turn your online presence into a consistent growth engine.",
  },
  features: [
    {
      title: "Social Media Strategy & Management",
      body: "Platform-specific strategies for Instagram, LinkedIn, TikTok, and Facebook — content calendars, community management, and growth tactics.",
    },
    {
      title: "Content Creation",
      body: "High-quality copywriting, graphics, and short-form video content designed to stop the scroll and drive action.",
    },
    {
      title: "Paid Social Advertising",
      body: "Meta, TikTok, and LinkedIn ad campaigns targeted precisely at your ideal customers — with clear ROI reporting.",
    },
    {
      title: "Email Marketing & Automation",
      body: "Newsletters, drip sequences, and automated workflows that nurture leads and convert subscribers into customers.",
    },
    {
      title: "Influencer Marketing",
      body: "Strategic influencer partnerships in the Nigerian market — from nano-influencers to macro campaigns.",
    },
    {
      title: "Monthly Analytics & Reporting",
      body: "Clear, jargon-free reports every month showing exactly what's working, what's not, and what we're doing about it.",
    },
  ],
  faqs: [
    {
      q: "How long before I see results from digital marketing?",
      a: "Organic social media typically shows meaningful growth in 3–6 months. Paid advertising can drive results within the first 30 days. We set realistic expectations from day one.",
    },
    {
      q: "Which social media platforms should my business be on?",
      a: "It depends on your audience and industry. We conduct a platform audit in our onboarding process to identify where your customers actually are.",
    },
    {
      q: "Do you create all the content or do we need to provide assets?",
      a: "We handle full content creation — copywriting, design, and video. We may request brand assets, product photos, or approvals, but the creative heavy lifting is ours.",
    },
    {
      q: "What does a typical retainer include?",
      a: "Our standard retainer covers strategy, content creation (posts, stories, reels), community management, monthly analytics, and a monthly strategy call.",
    },
    {
      q: "Do you manage ad budgets on our behalf?",
      a: "Yes. We manage ad spend on your platforms with full transparency — you always have direct access to your ad accounts and billing.",
    },
  ],
  ctaService: "Digital Marketing",
};

export const SEO_DATA = {
  meta: {
    title: "SEO & SEM Services Nigeria | InspireMe Media Networks",
    description:
      "Rank higher on Google and drive qualified traffic with InspireMe's SEO and SEM services in Nigeria. Technical SEO, content optimisation, and Google Ads management.",
    canonical: "https://inspirememedianetworks.com/services/seo",
  },
  hero: {
    number: "04 / 06",
    label: "SEO & SEM",
    headline: ["Be Found", "First.", "Always."],
    tagline:
      "Your customers are searching for you right now. Are you where they can find you?",
    sub: "We engineer search dominance through data-driven SEO strategies and precision-targeted paid search campaigns that bring buyers — not just visitors — to your website.",
  },
  features: [
    {
      title: "Technical SEO Audit & Fixes",
      body: "A thorough audit of your site's technical health — crawlability, indexing, site speed, Core Web Vitals, and structured data.",
    },
    {
      title: "Keyword Research & Strategy",
      body: "Identifying the exact terms your target customers use to search, mapped to your content and conversion funnel.",
    },
    {
      title: "On-Page SEO Optimisation",
      body: "Title tags, meta descriptions, headers, internal linking, and content optimisation aligned to target keywords.",
    },
    {
      title: "Local SEO & Google Business",
      body: "Optimising your Google Business Profile and local citations to dominate local search results in Lagos and beyond.",
    },
    {
      title: "Google Ads (PPC)",
      body: "Search, display, and shopping campaigns targeting high-intent keywords with precision bidding and A/B tested ad copy.",
    },
    {
      title: "SEO Performance Reporting",
      body: "Monthly reports covering keyword rankings, organic traffic growth, conversion tracking, and competitor movement.",
    },
  ],
  faqs: [
    {
      q: "How long does SEO take to show results?",
      a: "SEO is a medium-to-long term strategy. Most clients see meaningful ranking improvements within 3–6 months, with significant traffic growth by month 6–12.",
    },
    {
      q: "What's the difference between SEO and SEM?",
      a: "SEO (Search Engine Optimisation) focuses on organic rankings through content and technical improvements. SEM (Search Engine Marketing) includes paid advertising like Google Ads for immediate visibility.",
    },
    {
      q: "Do you guarantee first-page rankings?",
      a: "No reputable agency guarantees specific rankings — Google's algorithm is complex and ever-changing. We guarantee transparent work, clear reporting, and strategies proven to improve organic visibility over time.",
    },
    {
      q: "How much should I budget for Google Ads?",
      a: "For meaningful results in Nigerian markets, we typically recommend a minimum ad spend of ₦100,000/month. We provide full transparency on how every naira is allocated.",
    },
    {
      q: "Can you optimise a website that someone else built?",
      a: "Absolutely. We conduct a full technical audit of any existing website and implement improvements regardless of the platform it was built on.",
    },
  ],
  ctaService: "SEO & SEM",
};

export const PRINTING_DATA = {
  meta: {
    title: "Printing & Production Services Nigeria | InspireMe Media Networks",
    description:
      "Premium printing services in Nigeria. Business cards, brochures, banners, branded merchandise, and large-format printing. Print design and production by InspireMe.",
    canonical: "https://inspirememedianetworks.com/services/printing",
  },
  hero: {
    number: "05 / 06",
    label: "Printing & Production",
    headline: ["Print That", "Speaks Before", "You Do."],
    tagline:
      "In a digital world, tangible brand materials create deeper impressions than any screen.",
    sub: "We deliver premium print design and production that makes your brand as powerful in the real world as it is online — from business cards to large-format exhibition displays.",
  },
  features: [
    {
      title: "Business Cards & Stationery",
      body: "Premium business cards, letterheads, compliment slips, and envelopes that make a lasting first impression.",
    },
    {
      title: "Brochures & Flyers",
      body: "Professionally designed and printed marketing collateral for campaigns, events, and sales support.",
    },
    {
      title: "Roll-Up Banners & Exhibition Displays",
      body: "Large-format display solutions for events, trade shows, and exhibitions — designed to command attention.",
    },
    {
      title: "Branded Merchandise",
      body: "Custom branded items — mugs, bags, pens, apparel — that keep your brand in front of clients every day.",
    },
    {
      title: "Packaging & Gift Boxes",
      body: "Custom branded packaging that elevates the unboxing experience and reinforces premium brand perception.",
    },
    {
      title: "Vehicle Branding & Signage",
      body: "Fleet wraps, office signage, and environmental graphics that turn every surface into a brand touchpoint.",
    },
  ],
  faqs: [
    {
      q: "Do you handle both design and printing?",
      a: "Yes. We provide an end-to-end service — from concept and design to print-ready files and physical production. You get one point of contact for everything.",
    },
    {
      q: "What file formats do you need for printing?",
      a: "We handle all file preparation in-house. If you're bringing your own design, we accept PDF, AI, or PSD files. We review and prepare all files for print before production.",
    },
    {
      q: "What's your typical turnaround time for print orders?",
      a: "Standard orders: 3–5 business days after design approval. Rush orders can be arranged for urgent requirements at an additional charge.",
    },
    {
      q: "Do you deliver within Lagos and other cities?",
      a: "We deliver within Lagos and can arrange nationwide delivery to other major cities including Abuja, Port Harcourt, and Ibadan.",
    },
    {
      q: "Can I order small quantities?",
      a: "Yes. We accommodate both small-run and bulk orders. Pricing scales with quantity — we'll provide options at different volume levels.",
    },
  ],
  ctaService: "Print",
};

export const VIDEO_DATA = {
  meta: {
    title: "Video Production Company Nigeria | InspireMe Media Networks",
    description:
      "Professional video production in Nigeria. Brand films, commercials, social media videos, documentaries, and product videos. Cinematic storytelling by InspireMe.",
    canonical: "https://inspirememedianetworks.com/services/video",
  },
  hero: {
    number: "06 / 06",
    label: "Video Production",
    headline: ["Stories That", "Stop the", "Scroll."],
    tagline:
      "In a world of scrolling thumbs, video is the only thing that makes them stop.",
    sub: "We produce cinematic, story-driven video content that captures your brand's essence, engages your audience emotionally, and compels them to act. From single-day shoots to full-scale productions.",
  },
  features: [
    {
      title: "Brand Films & Corporate Videos",
      body: "Cinematic brand stories that communicate your identity, values, and vision to every audience who encounters them.",
    },
    {
      title: "TV & Online Commercials",
      body: "High-production commercials for broadcast, YouTube, and social platforms — scripted, shot, and edited to convert.",
    },
    {
      title: "Social Media Video Content",
      body: "Short-form content for Reels, TikTok, and YouTube Shorts — designed specifically for the platforms where your audience lives.",
    },
    {
      title: "Product Launch Videos",
      body: "Compelling product demonstrations and launch films that showcase your offering in its best light.",
    },
    {
      title: "Event Coverage & Highlight Films",
      body: "Professional multi-camera event coverage with same-day or next-day highlight edits for maximum reach.",
    },
    {
      title: "Motion Graphics & Animation",
      body: "Animated explainers, logo animations, lower thirds, and visual effects that elevate any video production.",
    },
  ],
  faqs: [
    {
      q: "What does a typical brand film cost?",
      a: "Brand film pricing depends on duration, crew size, location, and post-production complexity. Introductory brand films start from ₦500,000. We provide detailed quotes after a brief consultation.",
    },
    {
      q: "Do you handle scriptwriting and storyboarding?",
      a: "Yes. Our pre-production service includes concept development, scriptwriting, storyboarding, and shot lists. The strongest films start with the strongest scripts.",
    },
    {
      q: "How long does video production take?",
      a: "A typical brand film takes 2–4 weeks from briefing to final delivery: 1 week pre-production, 1–2 days shooting, 1–2 weeks post-production and revisions.",
    },
    {
      q: "Do you provide the final files in multiple formats?",
      a: "Yes. We deliver master files plus platform-optimised versions for YouTube, Instagram, LinkedIn, and broadcast — sized and formatted for each.",
    },
    {
      q: "Can you shoot outside Lagos?",
      a: "Yes. We travel for productions across Nigeria and internationally. Travel and accommodation costs are factored into project quotes.",
    },
  ],
  ctaService: "Video Production",
};
