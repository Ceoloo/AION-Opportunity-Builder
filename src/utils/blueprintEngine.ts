import { QuestionnaireData, BlueprintData } from '../types';

export function generateSmartBlueprint(
  data: QuestionnaireData,
  firstName: string = 'Builder'
): BlueprintData {
  const skills = data.skills || [];
  const hasSkill = (s: string) => skills.some((x) => x.toLowerCase().includes(s.toLowerCase()));
  const interest = data.interest || 'ai_automation';
  const capital = data.investmentCapital || 'lean_starter';
  const goal = data.monthlyIncomeGoal || 5000;
  const isFaceless = data.contentComfort === 'faceless';
  const isTech = data.technicalLevel === 'tech_savvy' || data.technicalLevel === 'developer';
  const prefersProducts = data.businessModelPreference === 'digital_products';
  const prefersSoftware = data.businessModelPreference === 'micro_saas';

  // Base Archetype determination
  let builderType = 'The AI Workflow Operator';
  let builderArchetypeTag = 'High-Speed Productized Systems';
  let recommendedBusinessModel = 'AI Operations & Lead Automation Service for Niche Agencies';
  let targetCustomer = 'Busy boutique marketing agencies and real estate brokerages (team size 3–15) struggling with lead response times.';
  let painfulProblem = 'They lose up to 40% of inbound leads because they take over 2 hours to reply, and their account managers spend 15+ hours weekly copying data across spreadsheets.';
  let whyTheyPay = 'A single closed deal for them is worth $2,000–$5,000. Paying you $750/mo to guarantee instant lead capture and auto-CRM sync gives them a 5x-10x immediate ROI.';
  let howToReachThem = 'Direct Loom/Screen audit in Instagram & LinkedIn DMs showing a 45-second video fixing their exact inquiry response gap.';
  let coreOffer = 'The "Instant-Response Lead System": Custom automated Make.com + ChatGPT integration that responds to every lead in 90 seconds and qualifies them automatically.';
  let starterPricing = {
    entryPrice: '$500 one-time setup',
    recurringOrRetainer: '$350/month maintenance & webhook monitoring',
    growthTier: '$1,200/month full workflow operations suite',
  };
  let revenueOpportunity = `$${goal.toLocaleString()}/mo potential (${Math.max(2, Math.round(goal / 750))} active retainers)`;

  // Deep branching based on skills & interests
  if (hasSkill('short_video') || hasSkill('writing')) {
    if (interest === 'creator_media' || interest === 'fitness_wellness') {
      builderType = 'The AI Content Repurposing Architect';
      builderArchetypeTag = 'Organic Growth Multiplier';
      recommendedBusinessModel = 'AI-Assisted Short-Form Repurposing & Hook Engineering';
      targetCustomer = 'Podcasters, high-ticket fitness coaches, and newsletter writers who have long-form video but zero daily Reels/Shorts.';
      painfulProblem = 'They spend hours recording good content but get zero organic reach because cutting 10-15 viral vertical clips takes 12 hours of manual editing a week.';
      whyTheyPay = 'Organic clips drive high-intent coaching clients. They gladly pay $1,200/mo to get 20 viral-edited reels every month without touching video software.';
      howToReachThem = 'Rip 1 podcast clip from their YouTube, use AI to edit it with dynamic captions and a killer hook, and DM it to them: "Made this for you free—want 15 more next month?"';
      coreOffer = 'The "Zero-Effort Short-Form Flywheel": Turn 1 monthly Zoom/podcast episode into 20 polished Reels, TikToks, and carousels using OpusClip, Submagic, and Claude.';
      starterPricing = {
        entryPrice: '$350 test sprint (5 sample reels)',
        recurringOrRetainer: '$950/month (15 reels + hooks + scheduling)',
        growthTier: '$1,800/month (30 clips + carousel versions + newsletter blurb)',
      };
      revenueOpportunity = `$${goal.toLocaleString()}/mo potential (${Math.max(2, Math.round(goal / 950))} clients)`;
    }
  } else if (hasSkill('coding_tech') || prefersSoftware || (isTech && interest === 'ai_automation')) {
    builderType = 'The Micro-AI Tool Architect';
    builderArchetypeTag = 'Scalable Recurring Software';
    recommendedBusinessModel = 'Single-Problem Micro-AI Workflow / Custom Internal Tool';
    targetCustomer = 'E-commerce store owners or freelance copywriters needing repetitive prompt pipelines.';
    painfulProblem = 'They burn $500+/mo on generic bloated tools with 100 features when they just need 1 reliable prompt pipeline that outputs ready-to-use product descriptions or ad angles.';
    whyTheyPay = 'It saves them 10 hours a week on Shopify inventory uploads and eliminates copywriter bottlenecks.';
    howToReachThem = 'Build a free public demo on X / Instagram / Reddit showing the tool outputting 10 winning ad variations in 3 seconds, linking to a simple Stripe/LemonSqueezy checkout.';
    coreOffer = 'The "E-Com Velocity Suite": A focused web app that takes 1 product URL and auto-generates 5 hook scripts, 3 email drops, and 20 SEO tags via Gemini Flash.';
    starterPricing = {
      entryPrice: '$19/month solo license',
      recurringOrRetainer: '$49/month agency license (multi-brand)',
      growthTier: '$299 one-time lifetime deal for initial 50 adopters',
    };
    revenueOpportunity = `$${goal.toLocaleString()}/mo potential (${Math.max(50, Math.round(goal / 39))} subscribers)`;
  } else if (hasSkill('visual_design') || prefersProducts) {
    builderType = 'The Digital Asset & Template Producer';
    builderArchetypeTag = 'High-Margin Passive Ecosystem';
    recommendedBusinessModel = 'AI-Augmented Notion Workflows & Brand Asset Kits';
    targetCustomer = 'Solo freelancers, startup founders, and students wanting aesthetic, functional business dashboards.';
    painfulProblem = 'They waste days starting from scratch in Notion, Figma, or Canva, resulting in messy systems that slow down their daily work.';
    whyTheyPay = 'A $29 to $79 one-time template solves their organizational chaos in 10 seconds flat.';
    howToReachThem = 'Instagram Reels and Pinterest pins showcasing "Day in the Life of my Clean Notion OS" with a free mini-checklist linking to the Gumroad product.';
    coreOffer = 'The "Solopreneur OS + AI Prompt Library": A pre-engineered workspace connecting content calendar, client CRM, and 100+ fine-tuned business prompts.';
    starterPricing = {
      entryPrice: '$27 basic template package',
      recurringOrRetainer: '$67 bundle with automated video tutorial and prompt library',
      growthTier: '$197 premium package with private monthly community access',
    };
    revenueOpportunity = `$${goal.toLocaleString()}/mo potential (${Math.max(30, Math.round(goal / 47))} sales/month)`;
  } else if (interest === 'local_biz') {
    builderType = 'The Local AI Growth Consultant';
    builderArchetypeTag = 'High-Cashflow Local Market Dominance';
    recommendedBusinessModel = 'Local Business AI Review & Missed-Call Auto-Text System';
    targetCustomer = 'High-ticket local service providers: roofing contractors, cosmetic dentists, medspas, plumbers.';
    painfulProblem = 'When they are on a job or treating a patient, 60% of incoming calls go to voicemail. 80% of those callers immediately dial a competitor.';
    whyTheyPay = 'One roof repair or dental implant is worth $3,000–$10,000. Saving just ONE missed call per month pays for your entire year of service.';
    howToReachThem = 'Call their business at 6:30 PM. When it hits voicemail, screenshot your missed call and walk in or email the owner: "I tried to give you business yesterday and lost $4k to your competitor. Here is how my 2-line AI auto-text fixes this today."';
    coreOffer = 'The "Zero-Missed-Revenue Package": Missed-call text back bot + Google Review booster that messages past clients asking for 5-star reviews.';
    starterPricing = {
      entryPrice: '$300 setup fee',
      recurringOrRetainer: '$299/month ongoing software & support',
      growthTier: '$699/month complete local lead capture & reactivation',
    };
    revenueOpportunity = `$${goal.toLocaleString()}/mo potential (${Math.max(3, Math.round(goal / 450))} local retainers)`;
  }

  return {
    builderType,
    builderArchetypeTag,
    matchScore: 95 + (firstName.length % 5),
    recommendedBusinessModel,
    revenueOpportunity,
    targetCustomer,
    painfulProblem,
    whyTheyPay,
    howToReachThem,
    coreOffer,
    starterPricing,
    revenueModel: prefersProducts
      ? 'One-time purchases + digital upsells + micro-subscriptions'
      : prefersSoftware
      ? 'Monthly SaaS recurring revenue + annual discount upfront cash'
      : 'Monthly recurring retainers + upfront setup fee for immediate cashflow',
    aiSoftwareStack: [
      {
        tool: isTech ? 'Make.com & Zapier' : 'ChatGPT Plus & Claude 3.5',
        role: 'Core workflow automation and dynamic copy creation',
        cost: capital === 'zero_bootstrap' ? 'Free tier / $0' : '$20/month',
      },
      {
        tool: hasSkill('short_video') ? 'OpusClip & Submagic' : 'Canva Pro & Notion',
        role: hasSkill('short_video') ? 'AI clipping, captions and b-roll placement' : 'Asset packaging, branding, and delivery hub',
        cost: capital === 'zero_bootstrap' ? 'Free tier / $0' : '$12–$25/month',
      },
      {
        tool: 'Stripe / LemonSqueezy',
        role: 'Payment processing & instant customer checkout links',
        cost: 'Free (2.9% fee per transaction only)',
      },
      {
        tool: 'Loom / Screen Studio',
        role: 'Recording personalized 60-second video audits for outreach',
        cost: 'Free version',
      },
    ],
    customerAcquisitionStrategy: {
      primaryChannel: isFaceless
        ? 'Targeted Cold Email & Instagram DM Audits (Behind the scenes)'
        : 'Value-First Video Audits via Instagram & LinkedIn DMs',
      keyTactics: [
        'Identify 20 ideal clients who fit your target customer profile on Instagram or Google Maps.',
        'Record a 45-second screen recording demonstrating the exact fix or improvement they need.',
        'Send with zero sales pressure: "Hey [Name], saw your page and noticed [pain point]. Made a 40s screen walkthrough on how to fix it with AI. No pitch, mind if I drop the link here?"',
        'Follow up with a simple low-risk trial offer or $0 proof-of-concept sprint.',
      ],
      quickColdPitchSnippet:
        `"Hey [Name]! Loved your recent post about [Topic]. Noticed you get tons of questions in comments that go unanswered for hours. I put together a quick 45-sec Loom showing how an AI workflow can answer them instantly and book calls on autopilot. Mind if I send the link?"`,
    },
    first1000Roadmap: [
      {
        milestone: '$0 ➔ Validate Offer',
        targetDays: 'Days 1–2',
        action: 'Pick your single high-value niche and build 1 working demo/case asset using free AI tools.',
      },
      {
        milestone: '$350 ➔ First Test Client',
        targetDays: 'Days 3–5',
        action: 'Send 25 personalized value-first DM audits. Close your first pilot client at a low-friction introductory rate.',
      },
      {
        milestone: '$1,000 ➔ Solid Foundation',
        targetDays: 'Days 6–7',
        action: 'Deliver exceptional results for Client #1, get a written testimonial, and pitch 2 more clients at the standard $500–$750 rate.',
      },
    ],
    sevenDayMission: [
      {
        day: 1,
        title: 'Niche Lock & Problem Definition',
        objective: 'Select your single target buyer and define the exact $1,000+ headache you will eliminate.',
        tasks: [
          'Choose 1 specific customer group (e.g. Medspa owners or Fitness creators).',
          'Audit 5 competitor offerings to confirm pricing and identify what they do poorly.',
          'Draft your 1-sentence value proposition.',
        ],
      },
      {
        day: 2,
        title: 'Build the AI Prototype / Demo',
        objective: 'Construct a 100% functional sample workflow or asset using your recommended stack.',
        tasks: [
          'Set up your free accounts on the recommended AI software stack.',
          'Build a working sample (e.g. an automated lead notification or 3 sample viral clips).',
          'Test it on yourself or a friend to ensure it works smoothly.',
        ],
      },
      {
        day: 3,
        title: 'Asset Packaging & Social Proof Prep',
        objective: 'Create a clean, shareable delivery link with zero bloated website overhead.',
        tasks: [
          'Create a 1-page Notion or Google Doc explaining the exact deliverables.',
          'Record a 60-second Loom showing the prototype in action.',
          'Set up a Stripe payment link or checkout page.',
        ],
      },
      {
        day: 4,
        title: 'Prospect List & Targeted Curation',
        objective: 'Find 30 verified ideal clients with active budgets.',
        tasks: [
          'Search Instagram hashtags, location tags, or niche directories for 30 qualified prospects.',
          'Note down owner first names and the specific gap you spotted on their profile.',
          'Categorize into Priority A (warm/active) and Priority B.',
        ],
      },
      {
        day: 5,
        title: 'Launch Value-First Outreach Wave',
        objective: 'Start 15 conversations using the permission-based outreach script.',
        tasks: [
          'Send 15 personalized DMs asking permission to share your custom 45-second fix.',
          'Do not pitch immediately—wait for them to say "Sure, send it over!".',
          'Send the custom video link within 10 minutes of their reply.',
        ],
      },
      {
        day: 6,
        title: 'Objection Handling & Pilot Offer',
        objective: 'Convert 2–3 interested replies into closed pilot agreements.',
        tasks: [
          'Answer technical questions simply without confusing jargon.',
          'Offer the "Low-Risk Pilot": "Let me set this up for you this week at 50% off in exchange for a testimonial if you love it."',
          'Send the payment link directly in chat.',
        ],
      },
      {
        day: 7,
        title: 'First Delivery & Testimonial Collection',
        objective: 'Over-deliver for client #1 and activate your referral flywheel.',
        tasks: [
          'Complete the installation or deliver the assets within 24 hours.',
          'Send a celebration message and screenshot the client’s positive feedback.',
          'Use the testimonial screenshot to close your next 2 clients at full price.',
        ],
      },
    ],
    biggestRisk: {
      risk: 'Over-complicating the tech stack before talking to real paying humans.',
      mitigation:
        'Never spend more than 1 day tweaking tools before starting outbound conversations. The market will teach you what to build faster than your imagination.',
    },
    recommendedNextSkill: {
      skill: 'Permission-Based Conversational Selling in DMs',
      why: 'AI does the fulfillment, but your income is capped by how naturally you can initiate conversations with decision makers without feeling awkward.',
      howToLearn: 'Study CEO LOO’s DM scripts and practice sending 10 free value audits every single morning before checking your feed.',
    },
    summaryHeadline: `The ${skills[0] ? skills[0] + '-Powered' : 'AI-Enabled'} Business Model Tailored for ${firstName}`,
  };
}
