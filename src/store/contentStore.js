import { db, auth, firebaseSignOut } from '../firebase.js';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { uploadDataUrlToStorage } from '../services/imageUploadService.js';

const STORAGE_KEY = 'orvexi_site_content_v1';
const AUTH_KEY = 'orvexi_admin_session';
const AUTH_USER_KEY = 'orvexi_admin_user';

export const MASTER_DEFAULT_PASSWORD = 'Gavyn#123@Olga';

export const DEFAULT_SERVICE_PAGES = [
  // 1. Development
  {
    slug: "web-design-development",
    category: "Development",
    title: "Web Design & Development",
    tagline: "Modern, High-Performance Websites Engineered for Conversion",
    desc: "We create bespoke, responsive, and blazing-fast websites engineered to elevate your brand presence and turn visitors into loyal clients. Built with cutting-edge web technologies, SEO best practices, and accessible UX.",
    features: [
      "Custom UI/UX design tailored to your corporate brand identity",
      "Mobile-first, fully responsive layouts across all screen resolutions",
      "Core Web Vitals optimization for instant loading and high performance",
      "Clean, semantic HTML5/CSS3 and modern JavaScript architectures",
      "Built-in on-page technical SEO, structured schema data, and meta tags",
      "Content Management System (CMS) integration for effortless updates"
    ],
    seoTitle: "Web Design & Development Services in Kigali, Rwanda | ORVEXI",
    seoDesc: "High-performance web design and modern web development services in Kigali, Rwanda by ORVEXI. Fast, responsive, and SEO-engineered corporate websites.",
    seoKeywords: "web design kigali, web development rwanda, corporate website design, custom web developer rwanda, orvexi tech"
  },
  {
    slug: "mobile-app-development",
    category: "Development",
    title: "Mobile App Development",
    tagline: "Native & Cross-Platform iOS and Android Applications",
    desc: "Turn your vision into engaging mobile experiences. We design, engineer, and deploy native and cross-platform mobile apps for iOS and Android featuring offline sync, enterprise security, and intuitive user experiences.",
    features: [
      "Cross-platform engineering (Flutter / React Native) and native development",
      "Secure authentication, biometrics, and role-based access control",
      "Offline caching, real-time background sync, and push notifications",
      "Payment gateway integrations (MTN Mobile Money, Airtel Money, Visa/Mastercard)",
      "App Store (iOS) and Google Play Store submission and compliance management",
      "Ongoing monitoring, crash analytics, and performance optimization"
    ],
    seoTitle: "Mobile App Development (iOS & Android) in Rwanda | ORVEXI",
    seoDesc: "Professional mobile app development services in Rwanda. High-performance cross-platform iOS and Android apps engineered by ORVEXI.",
    seoKeywords: "mobile app development rwanda, android developer kigali, ios app development rwanda, flutter developer rwanda"
  },
  {
    slug: "web-application-development",
    category: "Development",
    title: "Web Application Development",
    tagline: "Scalable Cloud Web Apps & Interactive SaaS Platforms",
    desc: "From complex corporate portals to multi-tenant SaaS platforms, we architect and engineer scalable, robust web applications with modern frontend frameworks, secure REST/GraphQL APIs, and resilient cloud architectures.",
    features: [
      "Custom single-page applications (SPAs) and progressive web apps (PWAs)",
      "Scalable microservices and RESTful API backend integrations",
      "Enterprise-grade database architecture and high-availability clusters",
      "Real-time collaboration, web sockets, and data visualization dashboards",
      "Comprehensive security audits, encryption, and OWASP compliance",
      "Automated CI/CD deployment pipelines for continuous delivery"
    ],
    seoTitle: "Custom Web Application Development Kigali | ORVEXI Software",
    seoDesc: "Architecting scalable web applications, enterprise portals, and SaaS solutions in Kigali, Rwanda with ORVEXI's veteran engineering team.",
    seoKeywords: "web application development, enterprise web apps rwanda, saas development kigali, custom web software rwanda"
  },
  {
    slug: "custom-software-development",
    category: "Development",
    title: "Custom Software Development",
    tagline: "Tailored Enterprise Software Engineered for Operational Excellence",
    desc: "Off-the-shelf software doesn't always fit your exact business workflows. We design and build bespoke enterprise software solutions that automate operations, integrate legacy systems, and give your organization a distinct competitive advantage.",
    features: [
      "Tailored workflow automation and business process optimization",
      "Legacy system modernization and cloud migration strategies",
      "Secure enterprise API integrations and data synchronization bridges",
      "Multi-tier role permissions, audit logging, and compliance reporting",
      "Comprehensive documentation, source code handover, and team training",
      "Dedicated SLA support, server health monitoring, and scaling roadmaps"
    ],
    seoTitle: "Custom Software Development Kigali, Rwanda | ORVEXI",
    seoDesc: "Bespoke enterprise software development, systems integration, and workflow automation in Kigali, Rwanda by ORVEXI.",
    seoKeywords: "custom software development rwanda, enterprise software kigali, software company rwanda, bespoke software engineering"
  },

  // 2. Marketing
  {
    slug: "seo-optimization",
    category: "Marketing",
    title: "Search Engine Optimization (SEO)",
    tagline: "Dominate Search Rankings & Drive Qualified Organic Traffic",
    desc: "Grow your digital footprint and capture high-intent customers on Google. Our data-driven SEO strategies combine technical site audits, keyword research, content optimization, and authoritative backlink building to secure sustainable top-page rankings.",
    features: [
      "In-depth technical SEO audits, crawl budget optimization, and site speed fixes",
      "High-intent keyword research and competitor organic landscape analysis",
      "On-page content optimization, structured schema data, and semantic tagging",
      "Local SEO, Google Business Profile optimization, and local citation building",
      "High-authority digital PR and white-hat link acquisition strategies",
      "Monthly ranking reports, Google Search Console analytics, and conversion tracking"
    ],
    seoTitle: "SEO Services in Kigali, Rwanda | Search Engine Optimization | ORVEXI",
    seoDesc: "Boost your website to the top of Google search results with proven technical, on-page, and local SEO services in Kigali, Rwanda by ORVEXI.",
    seoKeywords: "seo services rwanda, search engine optimization kigali, seo agency rwanda, google ranking kigali, technical seo rwanda"
  },
  {
    slug: "digital-marketing",
    category: "Marketing",
    title: "Digital Marketing",
    tagline: "Data-Driven Multi-Channel Growth & Brand Acceleration",
    desc: "Accelerate your revenue with end-to-end digital marketing campaigns that align with your business goals. We craft holistic strategies spanning paid acquisition, email automation, content marketing, and performance tracking.",
    features: [
      "Multi-channel digital marketing strategy tailored to your industry niche",
      "Audience segmentation, buyer persona research, and journey mapping",
      "High-converting lead generation funnels and landing page optimization",
      "Automated email marketing workflows and customer retention drip campaigns",
      "Performance marketing dashboards tracking CAC, ROAS, and customer LTV",
      "Continuous A/B split testing to optimize conversion rates and marketing spend"
    ],
    seoTitle: "Digital Marketing Agency in Kigali, Rwanda | ORVEXI",
    seoDesc: "Strategic digital marketing services in Rwanda. Drive customer acquisition, brand awareness, and revenue growth with ORVEXI.",
    seoKeywords: "digital marketing rwanda, marketing agency kigali, digital advertising rwanda, growth marketing kigali"
  },
  {
    slug: "social-media-marketing",
    category: "Marketing",
    title: "Social Media Marketing",
    tagline: "Engage Your Community & Build Brand Loyalty Across Platforms",
    desc: "Connect with your target audience where they spend their time. We produce compelling social media campaigns across LinkedIn, Instagram, X (Twitter), Facebook, and TikTok that build genuine brand affinity and generate qualified leads.",
    features: [
      "Cross-platform social media strategy and monthly content calendars",
      "High-impact graphic design, video reels, and interactive carousel assets",
      "Active community management, comment moderation, and audience engagement",
      "Targeted paid social ad campaigns with hyper-focused demographic targeting",
      "Influencer collaboration management and corporate social responsibility spotlights",
      "Comprehensive monthly engagement, reach, and follower conversion reports"
    ],
    seoTitle: "Social Media Marketing Agency Kigali, Rwanda | ORVEXI",
    seoDesc: "Build a vibrant brand presence and drive real customer engagement with professional social media marketing services in Rwanda by ORVEXI.",
    seoKeywords: "social media marketing rwanda, social media management kigali, linkedin marketing rwanda, instagram marketing agency rwanda"
  },
  {
    slug: "google-ads-management",
    category: "Marketing",
    title: "Google Ads Management",
    tagline: "High-ROI Paid Search, Display & Performance Max Campaigns",
    desc: "Maximize your return on ad spend with precision-targeted Google Ads campaigns. We manage Search, Display, Remarketing, and Performance Max campaigns that position your business in front of customers at the exact moment they search for your solutions.",
    features: [
      "Comprehensive keyword bidding strategy and negative keyword pruning",
      "Compelling ad copy creation with dynamic keyword insertion",
      "Conversion tracking setup with Google Tag Manager and GA4 integration",
      "Landing page UX optimization to maximize Google Quality Score and lower CPC",
      "Strategic Remarketing campaigns to re-engage past website visitors",
      "Weekly bid optimization, budget monitoring, and transparent ROI reporting"
    ],
    seoTitle: "Google Ads Management Agency Rwanda | PPC Services | ORVEXI",
    seoDesc: "Drive high-intent leads and sales with expert Google Ads management in Kigali, Rwanda. Certified PPC specialists maximizing your ad spend ROI.",
    seoKeywords: "google ads management rwanda, ppc agency kigali, pay per click rwanda, google advertising kigali, search engine ads rwanda"
  },

  // 3. Creative Branding
  {
    slug: "branding-graphic-design",
    category: "Creative Branding",
    title: "Branding & Graphic Design",
    tagline: "Distinctive Visual Identities That Command Attention",
    desc: "Build an unforgettable corporate identity that sets you apart from competitors. We design cohesive visual brand systems including logos, typography, color palettes, corporate stationery, and marketing collaterals that resonate with your target market.",
    features: [
      "Complete corporate brand identity systems and logo design suites",
      "Comprehensive Brand Guidelines (typography, color rules, logo usage)",
      "Business cards, letterheads, invoice templates, and corporate stationery",
      "Marketing brochures, product packaging, banners, and presentation decks",
      "Vector illustrations, custom iconography, and visual design assets",
      "Full print-ready and digital format asset handovers (AI, EPS, SVG, PNG)"
    ],
    seoTitle: "Branding & Graphic Design Studio Kigali, Rwanda | ORVEXI",
    seoDesc: "Elevate your company with world-class corporate branding, logo design, and graphic design services in Kigali, Rwanda by ORVEXI.",
    seoKeywords: "branding agency rwanda, graphic design kigali, corporate identity design rwanda, logo design rwanda, brand identity kigali"
  },
  {
    slug: "ui-ux-design",
    category: "Creative Branding",
    title: "UI/UX Design",
    tagline: "User-Centered Digital Experiences That Drive Engagement & Retention",
    desc: "Bridge the gap between business objectives and user satisfaction. Our UI/UX design team crafts intuitive user journeys, wireframes, interactive prototypes, and production-ready design systems using Figma that delight users and drive conversion.",
    features: [
      "User research, persona development, and journey mapping",
      "Information architecture, user flows, and wireframe blueprints",
      "Interactive clickable prototypes for user testing and stakeholder review",
      "Comprehensive Figma design systems with reusable component libraries",
      "Design handoff with pixel-perfect CSS specifications for developers",
      "Usability testing, heuristic evaluations, and accessibility compliance (WCAG)"
    ],
    seoTitle: "UI/UX Design Services Kigali, Rwanda | Figma Design | ORVEXI",
    seoDesc: "Intuitive, user-centered UI/UX design services in Kigali, Rwanda. Transform your software and web platforms with ORVEXI's design studio.",
    seoKeywords: "ui ux design rwanda, product design kigali, figma designer rwanda, website interface design kigali, mobile app ui ux rwanda"
  },
  {
    slug: "content-creation",
    category: "Creative Branding",
    title: "Content Creation",
    tagline: "Compelling Storytelling That Educates, Inspires & Converts",
    desc: "Fuel your digital channels with high-value content that speaks directly to your audience's challenges. From thought leadership articles and case studies to video scripts and social graphics, we craft content that positions your brand as an industry leader.",
    features: [
      "SEO-optimized blog posts, thought leadership articles, and whitepapers",
      "Website copywriting that converts visitors into paying customers",
      "Case studies, client success stories, and corporate press releases",
      "Video scriptwriting, visual storyboarding, and micro-video content",
      "Email newsletter editorial design and customer communication campaigns",
      "Editorial calendars and content distribution roadmaps"
    ],
    seoTitle: "Professional Content Creation & Copywriting Services Rwanda | ORVEXI",
    seoDesc: "Engaging copywriting, blog writing, and digital content creation services in Kigali, Rwanda. Tell your story and build authority with ORVEXI.",
    seoKeywords: "content creation rwanda, copywriting services kigali, blog writing rwanda, corporate content agency kigali"
  },
  {
    slug: "website-maintenance-support",
    category: "Creative Branding",
    title: "Website Maintenance & Support",
    tagline: "Proactive Security, 99.9% Uptime & Continuous Performance Updates",
    desc: "Keep your website secure, blazing fast, and always up to date. Our dedicated maintenance and support packages provide regular software updates, daily automated backups, 24/7 security monitoring, and on-demand technical adjustments.",
    features: [
      "24/7 server uptime monitoring and rapid disaster recovery response",
      "Daily automated cloud backups with one-click restoration guarantees",
      "Regular core, plugin, and security patch updates with zero downtime",
      "Malware scanning, firewall configuration, and SSL certificate renewals",
      "Monthly site speed audits and database optimization routines",
      "Dedicated monthly hours for content updates, banner changes, and bug fixes"
    ],
    seoTitle: "Website Maintenance & Technical Support Services Rwanda | ORVEXI",
    seoDesc: "Ensure your website stays fast, secure, and always online with professional website maintenance and support plans in Kigali, Rwanda by ORVEXI.",
    seoKeywords: "website maintenance rwanda, web support kigali, site security updates rwanda, wordpress maintenance rwanda"
  },
  {
    slug: "large-format-printing",
    category: "Creative Branding",
    title: "Large Format Printing",
    tagline: "High-Resolution Banners, Billboards, Signage & Custom Brand Displays",
    desc: "Make a bold physical impression with ORVEXI's large format printing services. From indoor exhibition backdrops and roll-up banners to weather-resistant outdoor billboards, vehicle wraps, and architectural signage, we deliver vibrant, durable print production.",
    features: [
      "High-resolution vinyl banners, billboards, and outdoor hoarding prints",
      "Roll-up stands, X-banners, teardrop flags, and trade show exhibition displays",
      "Indoor wall murals, frosted glass decals, and 3D corporate signage",
      "Vehicle branding wraps, fleet graphics, and perforated window vinyl",
      "UV-resistant, weatherproof inks engineered for long-term outdoor durability",
      "End-to-end pre-press design verification, color calibration, and installation"
    ],
    seoTitle: "Large Format Printing Services Kigali, Rwanda | ORVEXI",
    seoDesc: "Professional large format printing in Kigali, Rwanda. High-resolution banners, billboards, roll-up stands, vehicle wraps, and corporate signage by ORVEXI.",
    seoKeywords: "large format printing kigali, banner printing rwanda, billboard printing kigali, signage rwanda, vehicle branding kigali"
  },
  {
    slug: "publishing-videos-articles-branding",
    category: "Creative Branding",
    title: "Publishing (Videos, Articles & Branding)",
    tagline: "Editorial Articles, Video Production & Multi-Channel Brand Publishing",
    desc: "Tell your brand story with authority across every medium. We produce and publish corporate documentaries, promotional videos, thought-leadership articles, digital magazines, and cohesive brand publications that educate audiences and elevate market trust.",
    features: [
      "Corporate video production, promotional reels, and motion graphics editing",
      "Thought-leadership articles, whitepapers, and SEO-optimized editorial publishing",
      "Digital newsletters, annual reports, and interactive corporate publications",
      "Brand storytelling frameworks and consistent multi-channel voice guidelines",
      "Cross-platform distribution across web, YouTube, LinkedIn, and press channels",
      "Integrated analytics tracking readership, watch time, and audience engagement"
    ],
    seoTitle: "Publishing Services: Videos, Articles & Branding Rwanda | ORVEXI",
    seoDesc: "Full-service corporate publishing in Kigali, Rwanda. Video production, editorial articles, digital publications, and brand storytelling by ORVEXI.",
    seoKeywords: "publishing services rwanda, video production kigali, corporate articles rwanda, brand publishing kigali, digital magazine rwanda"
  },

  // 4. Business Solutions
  {
    slug: "it-consultancy",
    category: "Business Solutions",
    title: "IT Consultancy",
    tagline: "Strategic Technology Advisory for Scalable Enterprise Growth",
    desc: "Navigate digital complexity with confidence. Our registered IT advisory services help organizations modernize legacy infrastructure, select optimal technology stacks, enhance cybersecurity posture, and align IT investments with overarching business goals.",
    features: [
      "Comprehensive technology stack audits and infrastructure health checks",
      "Enterprise IT strategy roadmaps and digital roadmap planning",
      "Cloud migration strategy (AWS, GCP, Azure) and cost optimization",
      "Cybersecurity risk assessments and regulatory compliance advisory",
      "Vendor evaluation, software procurement, and contract negotiations",
      "Fractional CTO advisory and IT team leadership mentoring"
    ],
    seoTitle: "IT Consultancy & Technology Advisory Services Kigali | ORVEXI",
    seoDesc: "Professional IT consultancy services registered with RDB. Enterprise infrastructure planning, cybersecurity, and strategic tech advisory in Rwanda.",
    seoKeywords: "it consultancy rwanda, technology consultant kigali, it advisory services rwanda, cloud consulting kigali"
  },
  {
    slug: "commercial-representation-dealership",
    category: "Business Solutions",
    title: "Commercial Representation & Dealership",
    tagline: "Connecting International Brands with Rwanda & Central/East African Markets",
    desc: "ORVEXI is actively seeking strategic distribution, dealership, and commercial representation partnerships with international manufacturers and suppliers. Based in Kigali, Rwanda—with a long-term vision extending into the Democratic Republic of Congo (DRC)—we provide a dedicated local hub to explore market entry, product distribution, and sustainable brand growth across electric mobility, consumer electronics, and home appliances.",
    features: [
      "Open to authorized dealership & distribution proposals for Rwanda and DRC",
      "Target focus: Electric Vehicles (EVs), Consumer Electronics, and Home Appliances",
      "Local market development, B2B/retail channel setup, and commercial representation",
      "Demonstration, showroom, and digital marketing support for partner brands",
      "Structured import, regulatory compliance, and after-sales coordination readiness",
      "Direct partnership inquiries for consignment, dealer financing, and long-term growth"
    ],
    seoTitle: "Commercial Representation & Dealership Partnerships Rwanda & DRC | ORVEXI",
    seoDesc: "Connect with ORVEXI in Kigali, Rwanda for commercial representation, dealership, and distribution partnerships across Rwanda and the DRC in EVs, electronics, and appliances.",
    seoKeywords: "commercial representation rwanda, dealership partner rwanda, electronics distributor kigali, ev distribution rwanda drc, brand representation east africa"
  },
  {
    slug: "ai-solutions",
    category: "Business Solutions",
    title: "AI Solutions",
    tagline: "Harness Artificial Intelligence to Automate, Predict & Innovate",
    desc: "Transform your operational efficiency with intelligent automation. We design and integrate custom AI solutions, generative AI agents, predictive analytics models, and intelligent workflows tailored to your specific organizational needs.",
    features: [
      "Custom AI chatbot and virtual assistant integration for 24/7 customer support",
      "Intelligent document processing and automated information extraction",
      "Predictive analytics and machine learning models for forecasting",
      "Enterprise LLM integration (OpenAI, Anthropic, Gemini) with private company data",
      "Process automation bots replacing repetitive manual tasks",
      "AI ethics, data privacy compliance, and model evaluation governance"
    ],
    seoTitle: "AI Solutions & Machine Learning Services Kigali, Rwanda | ORVEXI",
    seoDesc: "Empower your business with cutting-edge AI solutions, generative AI integrations, and intelligent automation in Kigali, Rwanda by ORVEXI.",
    seoKeywords: "ai solutions rwanda, artificial intelligence kigali, machine learning rwanda, ai automation kigali, enterprise llm integration rwanda"
  },
  {
    slug: "digital-transformation",
    category: "Business Solutions",
    title: "Digital Transformation",
    tagline: "Modernize Operations & Cultivate a Future-Ready Enterprise",
    desc: "Reimagine the way your organization creates value in a digital-first economy. We guide businesses and institutions through comprehensive digital transformation—from paperless process digitization to integrated enterprise cloud platforms.",
    features: [
      "End-to-end organizational digital maturity assessment and strategy roadmap",
      "Legacy paper-to-cloud digitization and automated approval workflows",
      "Enterprise Resource Planning (ERP) and CRM evaluation and deployment",
      "Change management training and digital tool adoption workshops",
      "Cross-departmental data integration for unified executive visibility",
      "Continuous innovation frameworks to maintain long-term competitive edge"
    ],
    seoTitle: "Digital Transformation Consulting in Kigali, Rwanda | ORVEXI",
    seoDesc: "Accelerate your organization's digital evolution. Strategic digital transformation consulting and enterprise modernization in Rwanda by ORVEXI.",
    seoKeywords: "digital transformation rwanda, business process automation kigali, enterprise modernization rwanda, digital consulting kigali"
  },
  {
    slug: "project-collaboration",
    category: "Business Solutions",
    title: "Project Collaboration",
    tagline: "Dedicated Engineering Teams & Agile Co-Development Partnerships",
    desc: "Scale your technical capabilities seamlessly. We partner with international agencies, technology companies, and public institutions to deliver high-impact digital initiatives with transparent agile governance, daily standups, and shared repositories.",
    features: [
      "Dedicated agile development squads (Engineers, UI/UX Designers, QA, PMs)",
      "Flexible engagement models: staff augmentation, dedicated teams, or fixed-scope",
      "Transparent agile workflows with Jira/Linear, Slack, and daily standup ceremonies",
      "Shared Git repositories, continuous code reviews, and enterprise QA testing",
      "Timezone-aligned collaboration across East Africa, Europe, and the Americas",
      "Strict non-disclosure agreements (NDAs) and full intellectual property transfer"
    ],
    seoTitle: "Technology Project Collaboration & Dedicated Teams Rwanda | ORVEXI",
    seoDesc: "Collaborate with ORVEXI's elite engineering and digital talent. Agile co-development, dedicated teams, and technology partnerships in Kigali, Rwanda.",
    seoKeywords: "project collaboration rwanda, software development partner kigali, dedicated development team rwanda, it outsourcing rwanda"
  }
];

export const DEFAULT_CONTENT = {
  heroSlider: [
    {
      id: "slide-1",
      title: "Technology Solutions",
      highlight: "Built for Africa",
      badge: "",
      subtitle: "A privately registered Rwandan technology company delivering software publishing, IT consultancy, data processing, and web services from Kigali.",
      image: "/images/slide1_kigali_tech.jpg",
      ctaPrimary: { label: "Our Services", url: "/services" },
      ctaSecondary: { label: "Contact Us", url: "/contact" },
      enabled: true
    },
    {
      id: "slide-2",
      title: "Software Engineering & Architecture",
      highlight: "Scalable Platforms",
      badge: "",
      subtitle: "Empowering businesses across Rwanda and East Africa with robust digital architecture, modern cloud solutions, and user-centric systems.",
      image: "/images/slide2_software_team.jpg",
      ctaPrimary: { label: "View Services", url: "/services" },
      ctaSecondary: { label: "Contact Us", url: "/contact" },
      enabled: true
    },
    {
      id: "slide-3",
      title: "Data Processing & Cloud Infrastructure",
      highlight: "Resilient Operations",
      badge: "",
      subtitle: "Enterprise data processing, cloud virtualization, secure database pipelines, and high-availability operations for leading institutions.",
      image: "/images/slide3_datacenter.jpg",
      ctaPrimary: { label: "Explore Portfolio", url: "/portfolio" },
      ctaSecondary: { label: "Get in Touch", url: "/contact" },
      enabled: true
    }
  ],

  about: {
    tag: "About Us",
    title: "Company Overview",
    desc: "We are a privately incorporated Rwandan technology company, registered with the Rwanda Development Board and engaged in software and IT services.",
    paragraphs: [
      "<strong>ORVEXI Ltd</strong> is a Rwandan technology company dedicated to developing innovative, scalable, and accessible digital solutions that empower individuals, businesses, and institutions across Africa and beyond.",
      "Our primary business activity is <strong>Software Publishing</strong>, complemented by software engineering, web and mobile application development, IT consultancy, cloud hosting, domain services, data processing, and digital platform management.",
      "<h3 style=\"margin:1.25rem 0 0.4rem; font-size:1.05rem; color:#fff;\">Our Flagship Product</h3>Our flagship product, <strong>LopRok</strong>, is an innovative web and mobile social music platform designed to empower artists, music producers, and independent creators to create, collaborate, distribute, and monetize their talent through an integrated digital ecosystem. LopRok represents our commitment to developing proprietary technology that addresses market needs, unlocks economic opportunities, and contributes to Africa's growing digital economy.",
      "<h3 style=\"margin:1.25rem 0 0.4rem; font-size:1.05rem; color:#fff;\">Our Portfolio</h3>Beyond our proprietary products, ORVEXI develops customized digital solutions tailored to the operational and commercial needs of businesses and institutions. Our portfolio reflects our capabilities in software development, digital transformation, business automation, and integrated web-based systems. Explore our portfolio to discover our products, projects, and technological capabilities.",
      "<h3 style=\"margin:1.25rem 0 0.4rem; font-size:1.05rem; color:#fff;\">Commercial Representation & Dealership</h3>In addition to our technology operations, ORVEXI is actively seeking strategic commercial representation, dealership, and distribution partnerships with international manufacturers and suppliers looking to enter or expand in <strong>Rwanda</strong> and the <strong>Democratic Republic of Congo (DRC)</strong>—with a focus on electric mobility (EVs), consumer electronics, and home appliances.",
      "<h3 style=\"margin:1.25rem 0 0.4rem; font-size:1.05rem; color:#fff;\">Our Vision</h3>To become a leading African technology company recognized for building innovative, globally competitive digital products and delivering transformative technology solutions.",
      "<h3 style=\"margin:1.25rem 0 0.4rem; font-size:1.05rem; color:#fff;\">Our Mission</h3>To design, develop, and deliver reliable, accessible, and scalable technology solutions that solve real-world challenges, accelerate digital transformation, and create sustainable economic opportunities."
    ],
    officePhoto: "/images/about_office.jpg",
    officeBadge: "Kigali Innovation Hub • Rwanda",
    registration: {
      tin: "1628324",
      date: "20 October 2025",
      type: "Private — Limited by Shares",
      address: "Niboye, Kicukiro\nUmujyi wa Kigali, Rwanda",
      director: "Theophile HARUSHYAMAGARA"
    }
  },

  services: {
    tag: "Services",
    title: "Registered Business Activities",
    desc: "The following services are formally registered with the Rwanda Development Board as our authorised business activities (effective 30 July 2025).",
    items: [
      {
        code: "J5820",
        title: "Software Publishing",
        desc: "Development and publishing of software products, including licensing, distribution, and maintenance of proprietary software applications.",
        primary: true
      },
      {
        code: "J6201",
        title: "Computer Programming Activities",
        desc: "Custom software design, coding, testing, and maintenance services tailored to client requirements across web, mobile, and desktop platforms.",
        primary: false
      },
      {
        code: "J6202",
        title: "IT Consultancy & Facilities Management",
        desc: "Professional advisory on IT infrastructure planning, systems architecture, and management of client computer facilities and technology environments.",
        primary: false
      },
      {
        code: "J6209",
        title: "Other IT & Computer Services",
        desc: "Supplementary technology services including system integration, technical support, IT training, and other computer-related professional activities.",
        primary: false
      },
      {
        code: "J6311",
        title: "Data Processing & Hosting",
        desc: "Management and processing of client data, cloud hosting solutions, database administration, and related data infrastructure services.",
        primary: false
      },
      {
        code: "J6312",
        title: "Web Portals",
        desc: "Design, development, and management of web portals and online platforms that aggregate content and provide internet-based services to users.",
        primary: false
      }
    ]
  },

  portfolio: {
    tag: "Portfolio",
    title: "Our Work & Live Platforms",
    desc: "Explore live digital products, web portals, and software systems designed and deployed by our team.",
    items: [
      {
        id: "loprok",
        title: "LopRok",
        subtitle: "Music Creator & Streaming Studio",
        category: "Media & Creator Platform",
        desc: "Comprehensive digital studio and social platform for artists, producers, and beatmakers. Enables creators to stream instrumentals, record vocals, share beats, and collaborate worldwide.",
        url: "https://loprok.com/home",
        image: "/images/slide1_kigali_tech.jpg",
        tags: ["Next.js", "PWA", "Live Audio Streaming", "Mobile Studio"],
        badge: "",
        quote: "$2,800",
        discountPrice: "$2,200",
        discountBadge: "Sale",
        showQuote: true,
        orderBtnText: "Get Similar",
        btnText: "Visit",
        features: [
          "A live website & web application",
          "One year management and consultancy",
          "Audio streaming studio & social creator platform"
        ]
      },
      {
        id: "sanex",
        title: "SANEX Core",
        subtitle: "Liquid Waste & Sanitation Systems",
        category: "Environmental & Sanitation Tech",
        desc: "Specialized enterprise web platform powering sustainable liquid waste management, decentralized wastewater treatment monitoring, and professional sanitation logistics across Rwanda.",
        url: "https://sanex.rw/",
        image: "/images/about_office.jpg",
        tags: ["Enterprise Web", "Environmental Systems", "Operations Tracker"],
        badge: "",
        quote: "$3,500",
        showQuote: true,
        orderBtnText: "Get Similar",
        btnText: "Visit",
        features: [
          "A live enterprise operations & logistics portal",
          "One year management and consultancy",
          "Decentralized wastewater treatment monitoring system"
        ]
      },
      {
        id: "asserwa",
        title: "ASSERWA",
        subtitle: "Forum of Sewage Emptiers in Rwanda",
        category: "Institutional & Industry Portal",
        desc: "Official institutional web platform uniting Rwanda's professional sewage emptiers and sanitation service providers. Features certified member directories, compliance frameworks, and national advocacy initiatives.",
        url: "https://asserwa.com/",
        image: "/images/slide2_software_team.jpg",
        tags: ["Member Directory", "Institutional Portal", "Governance"],
        badge: "",
        quote: "$2,200",
        showQuote: true,
        orderBtnText: "Get Similar",
        btnText: "Visit",
        features: [
          "A live institutional portal & member directory",
          "One year management and consultancy",
          "National sanitation advocacy & compliance framework"
        ]
      },
      {
        id: "equiterra",
        title: "Equiterra Consulting",
        subtitle: "Multi-Sectoral Advisory Dashboard",
        category: "Analytics & Strategic Advisory",
        desc: "Executive consultancy analytics platform delivering data-driven insights, capacity-building intelligence, and strategic advisory across climate change finance, universal health systems, and public governance.",
        url: "https://equiterraconsulting.com/",
        image: "/images/slide3_datacenter.jpg",
        tags: ["Analytics Dashboard", "Strategic Intelligence", "SDGs & Climate"],
        badge: "",
        quote: "$2,500",
        showQuote: true,
        orderBtnText: "Get Similar",
        btnText: "Visit",
        features: [
          "A live strategic advisory & analytics platform",
          "One year management and consultancy",
          "Multi-sectoral intelligence dashboards & reporting tools"
        ]
      },
      {
        id: "tontine",
        title: "Ikimina (SCDT Tontine)",
        subtitle: "Cooperative Savings & Loan App",
        category: "Fintech & Cooperative Savings",
        desc: "Cloud-hosted community microfinance system designed to track cooperative tontine contribution cycles, member balances, rotating savings, and group loan distributions seamlessly.",
        url: "https://studio--studio-1670844393-18cbb.us-central1.hosted.app/",
        image: "/images/slide1_kigali_tech.jpg",
        tags: ["Cloud Hosted", "Microfinance App", "Cooperative Tontine"],
        badge: "",
        quote: "$1,800",
        showQuote: true,
        orderBtnText: "Get Similar",
        btnText: "Live Demo",
        features: [
          "A live cooperative microfinance web app",
          "One year management and consultancy",
          "Automated contribution cycles & rotating savings ledger"
        ]
      },
      {
        id: "nbs-dashboard",
        title: "SUNCASA Kigali (NbS)",
        subtitle: "Nature-Based Solutions Impact Dashboard",
        category: "Environmental & Climate Analytics",
        desc: "Interactive environmental impact PWA and GIS dashboard communicating Nature-based Solutions (NbS) across the Lower Nyabarongo watershed, tracking terracing, afforestation, flood resilience, and green employment.",
        url: "https://nbs-455962--nbs-project-7deac.us-central1.hosted.app/",
        image: "/images/slide2_software_team.jpg",
        tags: ["Impact Dashboard", "GIS Mapping", "PWA", "Climate Analytics"],
        badge: "",
        quote: "$3,200",
        showQuote: true,
        orderBtnText: "Get Similar",
        btnText: "Live Demo",
        features: [
          "A live watershed impact PWA & GIS platform",
          "One year management and consultancy",
          "Interactive GIS mapping & climate resilience tracking"
        ]
      }
    ]
  },

  contact: {
    tag: "Service Requests & Contact",
    title: "Request a Service or Consultation",
    desc: "Submit a service request, schedule a technical consultation, or reach out to our team in Kigali.",
    submitBtnText: "Submit Service Request",
    notificationEmail: "ceo@orvexi.rw",
    services: [
      "Software Publishing & Custom Development",
      "Computer Programming Activities",
      "IT Consultancy & Systems Advisory",
      "Data Processing & Cloud Infrastructure",
      "Web Portals & Enterprise Platforms",
      "Commercial Representation & Dealership",
      "General Technical Consultation"
    ],
    timeSlots: [
      "Morning (09:00 - 12:00)",
      "Afternoon (12:00 - 16:00)",
      "Late Afternoon (16:00 - 18:00)",
      "Flexible / Any Time"
    ],
    channels: [
      "Website Direct",
      "Google Search",
      "LinkedIn",
      "Referral / Partner",
      "Client Recommendation",
      "Other"
    ],
    successTitle: "Service Request Submitted",
    successDesc: "Thank you! Your request has been queued in our operations management pipeline. Our team will review your requirements and get in touch to confirm your appointment.",
    address: "Niboye, Kicukiro\nUmujyi wa Kigali, Rwanda",
    phone: "+250 788 810 675",
    email: "orvexi@loprok.com",
    tin: "1628324",
    rraLink: "https://etax.rra.gov.rw/nidAssignedTIN/"
  },

  settings: {
    brandName: "ORVEXI",
    tagline: "Software & IT Solutions | Kigali, Rwanda",
    logoUrl: "/Logo-WHITE.png",
    logoHeight: 34,
    footerLogoHeight: 34,
    footerText: "We deliver technology solutions from Kigali — software, IT consultancy, data hosting, and web services.",
    adminPassword: MASTER_DEFAULT_PASSWORD,
    recoveryEmail: "orvexi@loprok.com"
  },

  servicePages: DEFAULT_SERVICE_PAGES
};

class ContentStore {
  constructor() {
    this.listeners = new Set();
    this.cloudSyncStatus = { status: 'connecting', error: null, lastSynced: 0 };
    this.content = this.loadInitialContent();
    this.initFirestoreSync();
  }

  getSyncStatus() {
    return this.cloudSyncStatus;
  }

  loadInitialContent() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const settings = { ...DEFAULT_CONTENT.settings, ...(parsed.settings || {}) };

        // Guarantee password is set to user's desired password
        if (!settings.adminPassword ||
          settings.adminPassphrase === 'admin' ||
          settings.adminPassphrase === 'orvexi' ||
          settings.adminPassphrase === 'orvexi2026' ||
          settings.adminPassword === 'admin') {
          settings.adminPassword = MASTER_DEFAULT_PASSWORD;
        }

        let heroSlider = Array.isArray(parsed.heroSlider) && parsed.heroSlider.length > 0
          ? parsed.heroSlider
          : DEFAULT_CONTENT.heroSlider;

        // Strip out "RDB Registered", TINs, and classification codes from cached slider, and ensure secondary button is Contact Us
        heroSlider = heroSlider.map(s => {
          let updatedBadge = s.badge;
          if (s.badge && (
            s.badge.includes('1628324') ||
            s.badge.includes('RDB Registered') ||
            s.badge.includes('Code') ||
            s.badge.includes('J6311') ||
            s.badge.includes('J5820')
          )) {
            updatedBadge = '';
          }
          const ctaSec = s.ctaSecondary || {};
          let updatedCtaSec = ctaSec;
          if (!ctaSec.label || ctaSec.label === 'Explore Portfolio' || ctaSec.label === 'Get in Touch') {
            updatedCtaSec = { label: 'Contact Us', url: '/contact' };
          }
          return { ...s, badge: updatedBadge, ctaSecondary: updatedCtaSec };
        });

        // Strip out wrapping / inconsistent badges (Enterprise, Flagship Platform, etc.) and ensure image exists
        let portfolio = { ...DEFAULT_CONTENT.portfolio, ...(parsed.portfolio || {}) };
        if (Array.isArray(portfolio.items)) {
          const unwantedBadges = ['Enterprise', 'Flagship Platform', 'National Forum', 'Consulting Dashboard', 'Fintech Application', 'Demo Dashboard'];
          portfolio.items = portfolio.items.map((p, idx) => {
            const defItem = DEFAULT_CONTENT.portfolio.items[idx] || {};
            const rawBadge = p.badge || defItem.badge || '';
            const badge = unwantedBadges.includes(rawBadge) ? '' : rawBadge;
            return {
              ...defItem,
              ...p,
              image: p.image || defItem.image || '/images/slide1_kigali_tech.jpg',
              badge,
              quote: (p.quote !== undefined && p.quote !== null && p.quote !== '') ? p.quote : (defItem.quote || ''),
              discountPrice: (p.discountPrice !== undefined && p.discountPrice !== null) ? String(p.discountPrice).trim() : (defItem.discountPrice || ''),
              discountBadge: (p.discountBadge !== undefined && p.discountBadge !== null) ? String(p.discountBadge).trim() : (defItem.discountBadge || ''),
              showQuote: p.showQuote !== undefined ? Boolean(p.showQuote) : (defItem.showQuote !== false),
              orderBtnText: (p.orderBtnText && p.orderBtnText !== 'Order Similar Website') ? p.orderBtnText : (defItem.orderBtnText || 'Get Similar'),
              features: Array.isArray(p.features) ? p.features : (defItem.features || [])
            };
          });
        }

        // Ensure all default servicePages exist and merge customizations
        let servicePages = Array.isArray(parsed.servicePages) && parsed.servicePages.length > 0
          ? parsed.servicePages
          : DEFAULT_SERVICE_PAGES;

        const existingSlugs = new Set(servicePages.map(s => s.slug));
        for (const defService of DEFAULT_SERVICE_PAGES) {
          if (!existingSlugs.has(defService.slug)) {
            servicePages.push(defService);
          }
        }

        const merged = {
          ...DEFAULT_CONTENT,
          ...parsed,
          _lastModified: parsed._lastModified || 0,
          about: { ...DEFAULT_CONTENT.about, ...(parsed.about || {}) },
          services: { ...DEFAULT_CONTENT.services, ...(parsed.services || {}) },
          servicePages,
          portfolio,
          contact: { ...DEFAULT_CONTENT.contact, ...(parsed.contact || {}) },
          settings,
          heroSlider
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch (e) { }
        return merged;
      }
    } catch (e) {
      console.warn('Could not parse stored content:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  }

  async initFirestoreSync() {
    if (!db) {
      this.cloudSyncStatus = { status: 'error', error: 'Firestore uninitialized' };
      return;
    }
    try {
      const docRef = doc(db, 'settings', 'site_content');
      const docSnap = await getDoc(docRef);

      let remoteContent = null;
      let remoteTime = 0;

      if (docSnap.exists()) {
        const remoteData = docSnap.data();
        if (remoteData && remoteData.content) {
          remoteContent = remoteData.content;
          remoteTime = remoteData.lastModified || (remoteData.updatedAt ? new Date(remoteData.updatedAt).getTime() : 0);
        }
      }

      // Also check dedicated section documents to bypass single-doc 1MB quotas
      try {
        const portSnap = await getDoc(doc(db, 'content', 'portfolio'));
        if (portSnap.exists()) {
          const portData = portSnap.data();
          if (portData && portData.portfolio) {
            if (!remoteContent) remoteContent = {};
            remoteContent.portfolio = portData.portfolio;
            const pTime = portData.lastModified || 0;
            if (pTime > remoteTime) remoteTime = pTime;
          }
        }
      } catch (pe) { }

      try {
        const slideSnap = await getDoc(doc(db, 'content', 'heroSlider'));
        if (slideSnap.exists()) {
          const slideData = slideSnap.data();
          if (slideData && slideData.heroSlider) {
            if (!remoteContent) remoteContent = {};
            remoteContent.heroSlider = slideData.heroSlider;
            const sTime = slideData.lastModified || 0;
            if (sTime > remoteTime) remoteTime = sTime;
          }
        }
      } catch (se) { }

      try {
        const srvSnap = await getDoc(doc(db, 'content', 'services'));
        if (srvSnap.exists()) {
          const srvData = srvSnap.data();
          if (srvData && srvData.services) {
            if (!remoteContent) remoteContent = {};
            remoteContent.services = srvData.services;
            const svTime = srvData.lastModified || 0;
            if (svTime > remoteTime) remoteTime = svTime;
          }
        }
      } catch (sve) { }

      try {
        const srvPageSnap = await getDoc(doc(db, 'content', 'servicePages'));
        if (srvPageSnap.exists()) {
          const srvPageData = srvPageSnap.data();
          if (srvPageData && srvPageData.servicePages) {
            if (!remoteContent) remoteContent = {};
            remoteContent.servicePages = srvPageData.servicePages;
            const spTime = srvPageData.lastModified || 0;
            if (spTime > remoteTime) remoteTime = spTime;
          }
        }
      } catch (spe) { }

      this.cloudSyncStatus = { status: 'synced', lastSynced: Date.now(), error: null };

      if (remoteContent) {
        const localTime = this.content._lastModified || 0;
        const hasUnsyncedPhotos = this.hasBase64Images();

        // If local content was saved more recently than remote Firestore data,
        // or contains local base64 images that must be migrated to Firebase Storage,
        // do NOT overwrite local changes with stale cloud data.
        if (localTime > remoteTime || hasUnsyncedPhotos) {
          console.info('Preserving newer local content / unsynced images and uploading to Cloud Storage & Firestore.');
          await this.syncAllContent();
          return;
        }

        this.content = {
          ...this.content,
          ...remoteContent,
          _lastModified: remoteTime,
          settings: {
            ...this.content.settings,
            ...(remoteContent.settings || {}),
            adminPassword: remoteContent.settings?.adminPassword || this.content.settings.adminPassword
          }
        };
        this.persistLocally();
        this.notify();
      } else {
        // First cloud sync on newly created Firestore database: push all current local content up to cloud
        await this.syncAllContent();
      }
    } catch (err) {
      console.warn('Firestore remote sync unavailable:', err.message);
      this.cloudSyncStatus = {
        status: 'error',
        error: err.code || err.message
      };
      this.notify();
    }
  }

  hasBase64Images() {
    if (!this.content) return false;
    if (this.content.portfolio?.items?.some(it => it.image && typeof it.image === 'string' && it.image.startsWith('data:image/'))) return true;
    if (this.content.heroSlider?.some(s => s.image && typeof s.image === 'string' && s.image.startsWith('data:image/'))) return true;
    if (this.content.about?.officePhoto && typeof this.content.about.officePhoto === 'string' && this.content.about.officePhoto.startsWith('data:image/')) return true;
    if (this.content.team?.members?.some(m => m.image && typeof m.image === 'string' && m.image.startsWith('data:image/'))) return true;
    return false;
  }

  async migrateDataUrlsToStorage() {
    if (!this.content) return;
    let modified = false;

    // 1. Portfolio items
    if (this.content.portfolio?.items?.length) {
      for (let i = 0; i < this.content.portfolio.items.length; i++) {
        const item = this.content.portfolio.items[i];
        if (item.image && typeof item.image === 'string' && item.image.startsWith('data:image/')) {
          const safeTitle = (item.title || 'project').toLowerCase().replace(/[^a-z0-9]/g, '_');
          const url = await uploadDataUrlToStorage(item.image, 'projects', `${safeTitle}.jpg`);
          if (url && url !== item.image) {
            item.image = url;
            modified = true;
          }
        }
      }
    }

    // 2. Hero slides
    if (this.content.heroSlider?.length) {
      for (let i = 0; i < this.content.heroSlider.length; i++) {
        const slide = this.content.heroSlider[i];
        if (slide.image && typeof slide.image === 'string' && slide.image.startsWith('data:image/')) {
          const url = await uploadDataUrlToStorage(slide.image, 'slides', `slide_${i + 1}.jpg`);
          if (url && url !== slide.image) {
            slide.image = url;
            modified = true;
          }
        }
      }
    }

    // 3. About office photo
    if (this.content.about?.officePhoto && typeof this.content.about.officePhoto === 'string' && this.content.about.officePhoto.startsWith('data:image/')) {
      const url = await uploadDataUrlToStorage(this.content.about.officePhoto, 'about', 'office.jpg');
      if (url && url !== this.content.about.officePhoto) {
        this.content.about.officePhoto = url;
        modified = true;
      }
    }

    // 4. Team members
    if (this.content.team?.members?.length) {
      for (let i = 0; i < this.content.team.members.length; i++) {
        const mem = this.content.team.members[i];
        if (mem.image && typeof mem.image === 'string' && mem.image.startsWith('data:image/')) {
          const safeName = (mem.name || 'member').toLowerCase().replace(/[^a-z0-9]/g, '_');
          const url = await uploadDataUrlToStorage(mem.image, 'team', `${safeName}.jpg`);
          if (url && url !== mem.image) {
            mem.image = url;
            modified = true;
          }
        }
      }
    }

    if (modified) {
      this.persistLocally();
      this.notify();
    }
  }

  /**
   * Comprehensive synchronization of all website sections to Cloud Firestore
   */
  async syncAllContent() {
    if (!db) return false;
    try {
      // 0. Auto-migrate any local base64 images to permanent Firebase Storage URLs
      await this.migrateDataUrlsToStorage();

      const now = Date.now();
      const nowIso = new Date().toISOString();

      // Deep clone and clean to eliminate any undefined values or non-serializable entities
      const cleanContent = JSON.parse(JSON.stringify(this.content));

      // 1. Save main content document
      await setDoc(doc(db, 'settings', 'site_content'), {
        content: cleanContent,
        updatedAt: nowIso,
        lastModified: now
      }, { merge: true });

      // 2. Also save section documents to prevent single-doc 1MB quotas
      const sections = ['portfolio', 'heroSlider', 'services', 'servicePages', 'about', 'team', 'testimonials', 'contact', 'faq', 'settings'];
      for (const sec of sections) {
        if (cleanContent[sec]) {
          await setDoc(doc(db, 'content', sec), {
            [sec]: cleanContent[sec],
            updatedAt: nowIso,
            lastModified: now
          }, { merge: true });
        }
      }

      this.cloudSyncStatus = { status: 'synced', lastSynced: now, error: null };
      this.notify();
      return true;
    } catch (err) {
      console.warn('Firestore write failed:', err.message);
      this.cloudSyncStatus = {
        status: 'error',
        error: err.code || err.message
      };
      this.notify();
      return false;
    }
  }

  async syncToFirestore(timestamp = Date.now()) {
    return await this.syncAllContent();
  }

  getContent() {
    return this.content;
  }

  async saveContent(newContent) {
    const now = Date.now();
    this.content = {
      ...this.content,
      ...newContent,
      _lastModified: now
    };
    this.persistLocally();
    this.notify();

    const cloudOk = await this.syncToFirestore(now);
    return cloudOk;
  }

  persistLocally() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.content));
    } catch (e) {
      console.warn('Failed to save to localStorage (quota or restriction), attempting cleanup:', e);
      try {
        // Prune temporary keys from localStorage
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const key = localStorage.key(i);
          if (key && (key.startsWith('temp_') || key.startsWith('cache_'))) {
            localStorage.removeItem(key);
          }
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.content));
      } catch (err2) {
        console.error('Critical localStorage save failure:', err2);
      }
    }
  }

  resetToDefaults() {
    this.content = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
    this.persistLocally();
    this.notify();
    if (db) {
      try {
        const docRef = doc(db, 'settings', 'site_content');
        setDoc(docRef, { content: this.content, updatedAt: new Date().toISOString() });
      } catch (e) { }
    }
    return this.content;
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify() {
    for (const listener of this.listeners) {
      try {
        listener(this.content);
      } catch (err) {
        console.error('Error in content subscriber:', err);
      }
    }
  }

  exportJSON() {
    return JSON.stringify(this.content, null, 2);
  }

  importJSON(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (!data || typeof data !== 'object') throw new Error('Invalid JSON format');
      this.content = {
        ...DEFAULT_CONTENT,
        ...data,
        settings: {
          ...DEFAULT_CONTENT.settings,
          ...(data.settings || {}),
          adminPassword: data.settings?.adminPassword || this.content.settings.adminPassword
        }
      };
      this.persistLocally();
      this.notify();
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  // --- Auth Session Management ---
  isAdminAuthenticated() {
    return sessionStorage.getItem(AUTH_KEY) === 'true' || localStorage.getItem(AUTH_KEY) === 'true';
  }

  getAdminUser() {
    try {
      const stored = sessionStorage.getItem(AUTH_USER_KEY) || localStorage.getItem(AUTH_USER_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) { }
    return { name: 'Admin', email: this.content.settings?.recoveryEmail || 'orvexi@loprok.com', provider: 'password' };
  }

  loginAdmin(password, remember = false) {
    const validPassword = this.content.settings?.adminPassword || MASTER_DEFAULT_PASSWORD;
    if (password === validPassword) {
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem(AUTH_KEY, 'true');
      storage.setItem(AUTH_USER_KEY, JSON.stringify({
        name: 'Administrator',
        email: this.content.settings?.recoveryEmail || 'orvexi@loprok.com',
        provider: 'password'
      }));
      this.notify();
      return true;
    }
    return false;
  }

  loginWithGoogle(user, remember = false) {
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(AUTH_KEY, 'true');
    storage.setItem(AUTH_USER_KEY, JSON.stringify({
      name: user.displayName || 'Google Admin',
      email: user.email || '',
      photo: user.photoURL || '',
      provider: 'google'
    }));
    this.notify();
    return true;
  }

  async resetAdminPassword(newPassword) {
    if (!newPassword || newPassword.length < 4) {
      return { success: false, error: 'Password must be at least 4 characters long.' };
    }
    const settings = {
      ...this.content.settings,
      adminPassword: newPassword
    };
    await this.saveContent({ settings });
    return { success: true };
  }

  logoutAdmin() {
    sessionStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_USER_KEY);

    if (auth) {
      firebaseSignOut(auth).catch(() => { });
    }

    this.notify();
  }
}

export const contentStore = new ContentStore();
