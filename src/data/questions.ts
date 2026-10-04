export interface QuestionOption {
  id: string;
  label: string;
  description?: string;
  badge?: string;
  iconName?: string;
  tag?: string;
  colorTheme?: string;
}

export interface QuestionDefinition {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  type: 'multi_select' | 'single_card' | 'slider';
  options?: QuestionOption[];
  sliderConfig?: {
    min: number;
    max: number;
    step: number;
    defaultValue: number;
    format: (value: number) => string;
    descriptionMap: (value: number) => { label: string; sub: string };
  };
  helpText?: string;
}

export const QUESTIONS: QuestionDefinition[] = [
  {
    id: 'skills',
    number: 1,
    title: 'What are you already good at?',
    subtitle: 'Select 1 to 3 core strengths you already have or feel confident picking up.',
    type: 'multi_select',
    helpText: 'Select 1 to 3 strengths',
    options: [
      {
        id: 'short_video',
        label: 'Short-Form Video',
        description: 'CapCut, Reels, TikTok pace & viral hooks',
        badge: 'Viral Pace',
        tag: 'CapCut • Reels • TikTok',
        iconName: 'Video',
        colorTheme: 'cyan',
      },
      {
        id: 'writing',
        label: 'Writing & Copy',
        description: 'Emails, hooks, threads, storytelling, scripts',
        badge: 'High Conversion',
        tag: 'Hooks • Threads • Scripts',
        iconName: 'PenTool',
        colorTheme: 'purple',
      },
      {
        id: 'visual_design',
        label: 'Graphic & Visuals',
        description: 'Canva, branding, thumbnails, Figma, UI',
        badge: 'Aesthetics',
        tag: 'Figma • Canva • Branding',
        iconName: 'Palette',
        colorTheme: 'pink',
      },
      {
        id: 'coding_tech',
        label: 'Coding & No-Code',
        description: 'Python, Zapier, Make, Notion databases, APIs',
        badge: 'Automation',
        tag: 'Make • Python • Zapier',
        iconName: 'Code2',
        colorTheme: 'emerald',
      },
      {
        id: 'sales_comms',
        label: 'Sales & DM Pitching',
        description: 'DM conversations, objection handling, closing deals',
        badge: 'Cash Flow',
        tag: 'Closing • DMs • Pitching',
        iconName: 'MessageSquareShare',
        colorTheme: 'amber',
      },
      {
        id: 'prompt_engineering',
        label: 'AI & Prompt Systems',
        description: 'ChatGPT, Claude workflows, image & LLM pipelines',
        badge: 'Top Trend',
        tag: 'ChatGPT • Claude • Prompts',
        iconName: 'Bot',
        colorTheme: 'lime',
      },
      {
        id: 'research',
        label: 'Research & Trends',
        description: 'Spotting viral formats, competitor audits, market gaps',
        badge: 'Alpha',
        tag: 'Viral Trends • Gaps • Data',
        iconName: 'Search',
        colorTheme: 'indigo',
      },
      {
        id: 'speaking',
        label: 'Hosting & Speaking',
        description: 'Podcasts, community spaces, phone clarity & vibe',
        badge: 'Influence',
        tag: 'Podcasts • Spaces • Voice',
        iconName: 'Mic',
        colorTheme: 'rose',
      },
      {
        id: 'community',
        label: 'Community & Audience',
        description: 'Discord management, DMs, member engagement',
        badge: 'Retention',
        tag: 'Discord • DMs • Growth',
        iconName: 'Users',
        colorTheme: 'sky',
      },
      {
        id: 'organization',
        label: 'Operations & SOPs',
        description: 'Project management, SOPs, workflows, clean execution',
        badge: 'Systems',
        tag: 'Notion • SOPs • Flow',
        iconName: 'Workflow',
        colorTheme: 'orange',
      },
    ],
  },
  {
    id: 'interest',
    number: 2,
    title: 'What are you most interested in?',
    subtitle: 'You’ll build faster when the market aligns with your natural curiosity.',
    type: 'single_card',
    options: [
      {
        id: 'ai_automation',
        label: 'AI & Automation Systems',
        description: 'Workflows, AI chatbots, prompting, workflow replacement',
        badge: 'High Demand',
        iconName: 'Bot',
      },
      {
        id: 'creator_media',
        label: 'Creator Economy & Media',
        description: 'YouTubers, newsletters, podcasts, brand sponsorships',
        badge: 'Fast Growth',
        iconName: 'Sparkles',
      },
      {
        id: 'local_biz',
        label: 'Local Businesses & Main Street',
        description: 'Gyms, medspas, contractors, dentists, restaurants',
        badge: 'Fastest Cashflow',
        iconName: 'Store',
      },
      {
        id: 'ecommerce_brands',
        label: 'E-commerce & Physical Brands',
        description: 'Shopify brands, TikTok Shop affiliates, apparel',
        badge: 'Scalable',
        iconName: 'ShoppingBag',
      },
      {
        id: 'fitness_wellness',
        label: 'Fitness, Health & Longevity',
        description: 'Coaches, trainers, wellness brands, biohacking',
        badge: 'Passionate Niches',
        iconName: 'Activity',
      },
      {
        id: 'finance_wealth',
        label: 'Finance, Investing & Real Estate',
        description: 'Realtors, finance creators, investors, bookkeepers',
        badge: 'High Budget',
        iconName: 'TrendingUp',
      },
      {
        id: 'knowledge_education',
        label: 'Education & Career Upskilling',
        description: 'Online academies, bootcamps, consultants, students',
        badge: 'High Margin',
        iconName: 'GraduationCap',
      },
    ],
  },
  {
    id: 'monthlyIncomeGoal',
    number: 3,
    title: 'How much money do you want to make monthly?',
    subtitle: 'Be realistic for your first 3 to 6 months. High numbers require higher ticket offers.',
    type: 'slider',
    sliderConfig: {
      min: 1000,
      max: 25000,
      step: 1000,
      defaultValue: 5000,
      format: (val: number) => `$${val.toLocaleString()}/mo`,
      descriptionMap: (val: number) => {
        if (val <= 2000) {
          return {
            label: 'Starter Cashflow & Proof of Concept',
            sub: 'Ideal for validating your first 1-2 paying clients while keeping low stress.',
          };
        }
        if (val <= 5000) {
          return {
            label: 'Replace a Standard 9-to-5 Job',
            sub: '3 clients at $1,500/mo or 10 clients at $500/mo. Clear freedom milestone.',
          };
        }
        if (val <= 10000) {
          return {
            label: 'The $10K/mo High-Leverage Agency / Micro-SaaS',
            sub: 'Requires productized delivery, automated onboarding, and outbound routines.',
          };
        }
        return {
          label: 'Scale-Stage Digital Firm ($25K+/mo)',
          sub: 'Requires team contractors or scalable recurring software/product ecosystem.',
        };
      },
    },
  },
  {
    id: 'investmentCapital',
    number: 4,
    title: 'How much money can you invest to start?',
    subtitle: 'Zero dollar bootstrap is 100% fine—AI lets you leverage sweat equity.',
    type: 'single_card',
    options: [
      {
        id: 'zero_bootstrap',
        label: '$0 — Total Bootstrap',
        description: 'Free tiers only (ChatGPT free, Canva free, organic Instagram/X DMs)',
        badge: 'Zero Risk',
        iconName: 'Zap',
      },
      {
        id: 'lean_starter',
        label: '$50 – $200 — Lean Tech Stack',
        description: 'Can afford Claude Pro / ChatGPT Plus, custom domain, basic tools',
        badge: 'Sweet Spot',
        iconName: 'Layers',
      },
      {
        id: 'growth_budget',
        label: '$200 – $500 — Pro Foundation',
        description: 'Can afford Make.com paid, specialized AI APIs, email scraper / warm up',
        badge: 'Speed Boost',
        iconName: 'Rocket',
      },
      {
        id: 'high_leverage',
        label: '$500 – $1,000+ — Serious Momentum',
        description: 'Budget for micro-testing paid traffic, premium software, legal setup',
        badge: 'Max Velocity',
        iconName: 'ShieldCheck',
      },
    ],
  },
  {
    id: 'hoursPerWeek',
    number: 5,
    title: 'How many hours per week can you commit?',
    subtitle: 'Your blueprint will match your available time so you don’t burn out.',
    type: 'slider',
    sliderConfig: {
      min: 5,
      max: 45,
      step: 5,
      defaultValue: 15,
      format: (val: number) => `${val} hrs/week`,
      descriptionMap: (val: number) => {
        if (val <= 10) {
          return {
            label: 'Focused Night & Weekend Sprint (1–2 hrs/day)',
            sub: 'Requires high-ticket services or asynchronous digital products.',
          };
        }
        if (val <= 20) {
          return {
            label: 'Serious Part-Time Hustle (2–3 hrs/day)',
            sub: 'Sufficient to run outbound outreach, build client assets, and test offers.',
          };
        }
        if (val <= 30) {
          return {
            label: 'Aggressive Growth Sprint (4–5 hrs/day)',
            sub: 'Rapid customer feedback loop and high-volume delivery capability.',
          };
        }
        return {
          label: 'Full-Time All-In Mode (6–8 hrs/day)',
          sub: 'Fastest runway to building complex workflows, daily outreach, and scaling.',
        };
      },
    },
  },
  {
    id: 'sellingComfort',
    number: 6,
    title: 'How comfortable are you with selling?',
    subtitle: 'Be completely honest. Some businesses thrive in DMs without ever picking up a phone.',
    type: 'single_card',
    options: [
      {
        id: 'inbound_only',
        label: 'Low / Inbound Only',
        description: 'I hate aggressive cold pitching. Prefer warm content, landing pages & inbound DMs.',
        iconName: 'Shield',
      },
      {
        id: 'casual_dm',
        label: 'Comfortable with DMs & Texting',
        description: 'Happy to have casual chats, audit their profile in Instagram/LinkedIn DMs.',
        badge: 'Recommended',
        iconName: 'MessageCircle',
      },
      {
        id: 'zoom_calls',
        label: 'Happy to Jump on 15-Min Calls',
        description: 'Can do short discovery or demo calls if the client is qualified.',
        iconName: 'PhoneCall',
      },
      {
        id: 'hungry_closer',
        label: 'High Conviction Closer',
        description: 'Not afraid of rejection. Love cold calling, aggressive outreach, and closing big deals.',
        badge: 'High Ticket',
        iconName: 'Award',
      },
    ],
  },
  {
    id: 'contentComfort',
    number: 7,
    title: 'How comfortable are you creating content?',
    subtitle: 'Content is free organic leverage, but faceless and system-based paths exist too.',
    type: 'single_card',
    options: [
      {
        id: 'faceless',
        label: '100% Faceless / Behind-the-Scenes',
        description: 'Do not want to show my face or record my voice. Prefer B2B systems & client work.',
        iconName: 'EyeOff',
      },
      {
        id: 'text_carousels',
        label: 'Text, Carousels & Screen Shares',
        description: 'Can write threads, build visual slides, or record screen walkthroughs.',
        iconName: 'FileText',
      },
      {
        id: 'short_video',
        label: 'Comfortable Doing Talking Heads / Reels',
        description: 'Can talk directly to an iPhone camera for 30–60 second quick clips.',
        badge: 'Viral Potential',
        iconName: 'Smartphone',
      },
      {
        id: 'personal_brand',
        label: 'All-In on Personal Brand',
        description: 'Want to build my name, host podcasts, and be the recognizable face of the business.',
        badge: 'Max Authority',
        iconName: 'Flame',
      },
    ],
  },
  {
    id: 'technicalLevel',
    number: 8,
    title: 'How technical are you?',
    subtitle: 'Modern AI lets anyone automate, but knowing your comfort level ensures the right stack.',
    type: 'single_card',
    options: [
      {
        id: 'non_technical',
        label: 'Non-Technical / Casual User',
        description: 'I use standard apps, Google Docs, and basic ChatGPT prompts. Keep it simple.',
        iconName: 'User',
      },
      {
        id: 'tech_savvy',
        label: 'Tech-Savvy / No-Code Builder',
        description: 'Can connect tools with Zapier/Make, configure Notion, build prompt workflows.',
        badge: 'AI Operator',
        iconName: 'Cpu',
      },
      {
        id: 'developer',
        label: 'Developer / Technical Builder',
        description: 'Comfortable with JavaScript, Python, Webhooks, APIs, and modern dev tools.',
        badge: 'High Leverage',
        iconName: 'Terminal',
      },
    ],
  },
  {
    id: 'businessModelPreference',
    number: 9,
    title: 'Do you prefer selling services, products, content, software, or unsure?',
    subtitle: 'This directs your core monetization architecture.',
    type: 'single_card',
    options: [
      {
        id: 'services',
        label: 'Productized Services',
        description: 'Done-For-You client work (fastest to hit first $1,000 with $0 budget).',
        badge: 'Fastest Cash',
        iconName: 'Briefcase',
      },
      {
        id: 'digital_products',
        label: 'Digital Products & Templates',
        description: 'Notion systems, prompt packs, mini-guides, resource databases.',
        badge: 'Passive Upside',
        iconName: 'Package',
      },
      {
        id: 'content_media',
        label: 'Content, Community & Media',
        description: 'Paid newsletters, curated membership, sponsorships, affiliate deals.',
        badge: 'Compounding',
        iconName: 'Users',
      },
      {
        id: 'micro_saas',
        label: 'Micro-SaaS & AI Wrappers',
        description: 'Niche software tool, AI web app, monthly subscription recurring revenue.',
        badge: 'High Valuation',
        iconName: 'Boxes',
      },
      {
        id: 'unsure',
        label: 'Unsure — Whatever Makes Money Fastest',
        description: 'Analyze my profile and tell me the highest ROI opportunity right now.',
        badge: 'AI Decides',
        iconName: 'Compass',
      },
    ],
  },
];
