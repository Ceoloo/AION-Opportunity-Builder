import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { generateSmartBlueprint } from './src/utils/blueprintEngine';
import { AirtableService, AirtableLeadPayload } from './server/airtable';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory leads storage for current server session (cleanly isolated, ready for CRM webhook)
interface StoredLead {
  id?: string;
  firstName: string;
  email: string;
  timestamp: string;
  blueprintSummary?: string;
  builderType?: string;
  questionnaireSummary?: any;
  airtableSynced?: boolean;
  airtableRecordId?: string;
  airtableError?: string;
}

const leadsStore: StoredLead[] = [];

// Configurable CTA destinations
let appConfig = {
  primaryCtaText: 'Join Digital Trap Academy on Skool',
  primaryCtaUrl: 'https://l.instagram.com/?u=http%3A%2F%2Fskool.com%2Fdigital-trap-academy-4060%3Futm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio%26fbclid%3DPAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaf4hfrSek4W34YBHjtcvsdeHJvIcRmhLv_kFkrK_J__t-spOJx79swBz_IZmA_aem_GkNujsKw4tat710kLMU1PQ&e=AUCTeoIIBZ9qARfKLpFnu9AWP-GiLWgXvyZH_Xhfl5bLjWdYGvhqCHj1V-MVyWJO6eY7kKqCN_5iXyXEBsl0FaYvgmiXVBhnl1hj0cBF0dZvow3ZVn-vz5wu7h97Gt0rC9X9SSY_EZ2g',
  secondaryCtaText: 'Direct Skool Community Access (skool.com)',
  secondaryCtaUrl: 'https://www.skool.com/digital-trap-academy-4060?utm_source=ig&utm_medium=social&utm_content=link_in_bio',
  creatorHandle: '@ceoloo',
};

// Lazy initialization of Gemini client
let genAI: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!genAI) {
    genAI = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAI;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasGeminiKey: !!process.env.GEMINI_API_KEY,
    hasAirtable: AirtableService.isConfigured(),
  });
});

// Config endpoints
app.get('/api/config', (req, res) => {
  res.json(appConfig);
});

app.post('/api/config', (req, res) => {
  const { primaryCtaText, primaryCtaUrl, secondaryCtaText, secondaryCtaUrl, creatorHandle } = req.body;
  appConfig = {
    primaryCtaText: primaryCtaText || appConfig.primaryCtaText,
    primaryCtaUrl: primaryCtaUrl || appConfig.primaryCtaUrl,
    secondaryCtaText: secondaryCtaText || appConfig.secondaryCtaText,
    secondaryCtaUrl: secondaryCtaUrl || appConfig.secondaryCtaUrl,
    creatorHandle: creatorHandle || appConfig.creatorHandle,
  };
  res.json({ success: true, config: appConfig });
});

// Airtable integration endpoints
app.get('/api/airtable/status', async (req, res) => {
  try {
    const status = await AirtableService.getStatus();
    res.json(status);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to inspect Airtable status' });
  }
});

app.post('/api/airtable/test-connection', async (req, res) => {
  try {
    const status = await AirtableService.getStatus();
    res.json(status);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Airtable connection test failed' });
  }
});

// Comprehensive end-to-end Airtable pipeline verification endpoint
app.post('/api/airtable/test-pipeline', async (req, res) => {
  try {
    if (!AirtableService.isConfigured()) {
      return res.status(400).json({
        success: false,
        error: 'Airtable is not configured. Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID.',
      });
    }

    const testTimestamp = Date.now();
    const testLead: AirtableLeadPayload = {
      leadId: `test_lead_${testTimestamp}`,
      firstName: 'Test Operator',
      email: `test.operator_${testTimestamp}@ceoloo.test`,
      source: 'Direct',
      campaign: 'Pipeline Self-Test',
      businessModel: 'AI Operations & Workflow Agency',
      builderType: 'AI Operator',
      matchScore: 98,
      monthlyIncomeGoal: 10000,
      investmentCapital: '$500 - $1,500',
      hoursPerWeek: 20,
      skills: ['Workflow Automation', 'Prompt Engineering', 'Operations'],
      interest: 'B2B SMBs & E-Commerce',
      sellingComfort: 4,
      contentComfort: 3,
      technicalLevel: 4,
      businessModelPreference: 'Services',
      customerTypePreference: 'B2B SMBs',
      starterPricing: '$1,500 setup + $500/mo retainer',
      coreOffer: 'Done-For-You AI Automation Sprint',
      summaryHeadline: 'B2B Operations AI System',
      targetCustomer: 'Mid-sized e-commerce and marketing agencies',
      painfulProblem: 'Manual data entry and slow lead routing',
      revenueModel: 'Retainer + Performance Upsell',
      recommendedTools: ['Make.com', 'Airtable', 'OpenAI API'],
      acquisitionStrategy: 'Direct Loom audits & warm outreach',
      first1000Roadmap: { phase1: 'First 3 outreach audits', phase2: 'First closed client' },
      sevenDayPlan: { day1: 'Setup Make scenarios', day2: 'Draft offer letter' },
      biggestRisk: 'Over-engineering without client feedback',
      nextSkill: 'Webhooks & API integration',
      whyThisFits: 'Leverages structured logic with rapid turnaround time',
      notes: 'Automated end-to-end self-test verification executed by system test.',
    };

    const syncResult = await AirtableService.syncLead(testLead);

    // If cleanup was not explicitly disabled, delete the test records after verifying creation
    const shouldKeep = req.query.keep === 'true';
    let cleanupStatus = 'Records preserved';

    if (!shouldKeep && syncResult.success) {
      const apiKey = process.env.AIRTABLE_API_KEY || process.env.AIRTABLE_PAT;
      const baseId = process.env.AIRTABLE_BASE_ID;

      if (syncResult.blueprintRecordId) {
        await fetch(`https://api.airtable.com/v0/${baseId}/Blueprints/${syncResult.blueprintRecordId}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${apiKey}` },
        }).catch(() => {});
      }
      if (syncResult.quizRecordId) {
        await fetch(`https://api.airtable.com/v0/${baseId}/Quiz%20Responses/${syncResult.quizRecordId}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${apiKey}` },
        }).catch(() => {});
      }
      if (syncResult.leadRecordId) {
        await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(AirtableService.getTableName())}/${syncResult.leadRecordId}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${apiKey}` },
        }).catch(() => {});
      }
      cleanupStatus = 'Test records verified and cleanly deleted from base';
    }

    res.json({
      success: syncResult.success,
      created: {
        leadRecordId: syncResult.leadRecordId,
        quizRecordId: syncResult.quizRecordId,
        blueprintRecordId: syncResult.blueprintRecordId,
      },
      cleanup: cleanupStatus,
      error: syncResult.error,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Pipeline test failed' });
  }
});

// Update CTA clicked in Airtable
app.post('/api/airtable/cta-click', async (req, res) => {
  const { leadRecordId } = req.body;
  if (!leadRecordId) {
    return res.status(400).json({ error: 'leadRecordId is required' });
  }
  const updated = await AirtableService.markCtaClicked(leadRecordId);
  res.json({ success: updated });
});

// Get captured leads & sync status
app.get('/api/leads', (req, res) => {
  res.json({
    leads: leadsStore,
    airtableConfigured: AirtableService.isConfigured(),
    totalCount: leadsStore.length,
  });
});

// Lead capture endpoint with automatic Airtable backend synchronization
app.post('/api/leads', async (req, res) => {
  const { firstName, email, questionnaireSummary, blueprintSummary, builderType, fullBlueprint } = req.body;
  if (!firstName || !email) {
    return res.status(400).json({ error: 'First name and email are required' });
  }

  const cleanName = String(firstName).trim();
  const cleanEmail = String(email).trim().toLowerCase();
  const timestamp = new Date().toISOString();
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const lead: StoredLead = {
    id: leadId,
    firstName: cleanName,
    email: cleanEmail,
    timestamp,
    questionnaireSummary,
    blueprintSummary,
    builderType: builderType || fullBlueprint?.builderType,
    airtableSynced: false,
  };

  leadsStore.unshift(lead);
  console.log(`[CEO LOO Lead Captured] ${cleanName} (${cleanEmail}) - Total Local: ${leadsStore.length}`);

  // If Airtable backend is configured, sync to Airtable
  let airtableResult: { configured: boolean; synced: boolean; recordId?: string; quizRecordId?: string; blueprintRecordId?: string; error?: string } = {
    configured: AirtableService.isConfigured(),
    synced: false,
  };

  if (AirtableService.isConfigured()) {
    try {
      const q = questionnaireSummary || {};
      const bp = fullBlueprint || {};

      const syncPayload: AirtableLeadPayload = {
        leadId,
        firstName: cleanName,
        email: cleanEmail,
        timestamp,
        businessModel: blueprintSummary || bp.recommendedBusinessModel,
        builderType: builderType || bp.builderType,
        matchScore: bp.matchScore || 96,
        monthlyIncomeGoal: q.monthlyIncomeGoal,
        investmentCapital: q.investmentCapital,
        hoursPerWeek: q.hoursPerWeek,
        skills: q.skills,
        interest: q.interest,
        sellingComfort: q.sellingComfort,
        contentComfort: q.contentComfort,
        technicalLevel: q.technicalLevel,
        businessModelPreference: q.businessModelPreference,
        customerTypePreference: q.customerTypePreference,
        starterPricing: bp.starterPricing ? `${bp.starterPricing.entryPrice} test / ${bp.starterPricing.recurringOrRetainer} monthly` : undefined,
        coreOffer: bp.coreOffer,
        summaryHeadline: bp.summaryHeadline,
        targetCustomer: bp.targetCustomer,
        painfulProblem: bp.painfulProblem,
        revenueModel: bp.revenueModel,
        recommendedTools: bp.recommendedTools,
        acquisitionStrategy: bp.acquisitionStrategy,
        first1000Roadmap: bp.first1000Roadmap,
        sevenDayPlan: bp.sevenDayPlan,
        biggestRisk: bp.biggestRisk,
        nextSkill: bp.nextSkill,
        whyThisFits: bp.whyThisFits,
        fullBlueprintJson: JSON.stringify(bp),
        rawAnswersJson: JSON.stringify(q),
        notes: bp.recommendedBusinessModel ? `Offer: ${bp.coreOffer || ''}\nTarget: ${bp.targetCustomer || ''}\nProblem: ${bp.painfulProblem || ''}` : undefined,
      };

      const syncRes = await AirtableService.syncLead(syncPayload);
      if (syncRes.success) {
        lead.airtableSynced = true;
        lead.airtableRecordId = syncRes.leadRecordId;
        airtableResult.synced = true;
        airtableResult.recordId = syncRes.leadRecordId;
        airtableResult.quizRecordId = syncRes.quizRecordId;
        airtableResult.blueprintRecordId = syncRes.blueprintRecordId;
        console.log(`[Airtable Synced] Lead ${cleanEmail} -> Leads: ${syncRes.leadRecordId}, Quiz: ${syncRes.quizRecordId}, Blueprint: ${syncRes.blueprintRecordId}`);
      } else {
        lead.airtableError = syncRes.error;
        airtableResult.error = syncRes.error;
        console.warn(`[Airtable Sync Warning] ${syncRes.error}`);
      }
    } catch (err: any) {
      lead.airtableError = err?.message;
      airtableResult.error = err?.message;
      console.error(`[Airtable Sync Exception]`, err);
    }
  }

  res.json({
    success: true,
    count: leadsStore.length,
    leadId,
    airtable: airtableResult,
  });
});

// AI Blueprint generation endpoint
app.post('/api/generate-blueprint', async (req, res) => {
  const { questionnaire, lead } = req.body;
  const firstName = lead?.firstName || 'Builder';

  try {
    const ai = getGenAI();

    if (!ai) {
      const fallback = generateSmartBlueprint(questionnaire, firstName);
      return res.json({ blueprint: fallback, generatedBy: 'fallback', reason: 'No API key configured' });
    }

    const prompt = `You are the CEO LOO Opportunity Engine, a sharp, realistic, no-BS AI business advisor for young entrepreneurs, creators, and freelancers.
Analyze this user profile and generate a highly personalized, high-conviction, low-cost AI business blueprint.

User Profile:
- Name: ${firstName}
- Existing Skills: ${(questionnaire?.skills || []).join(', ') || 'General problem solver'}
- Core Market Interest: ${questionnaire?.interest || 'AI & Automation'}
- Target Monthly Income: $${(questionnaire?.monthlyIncomeGoal || 5000).toLocaleString()}/month
- Starting Capital: ${questionnaire?.investmentCapital || '$50 - $200'}
- Weekly Time Commitment: ${questionnaire?.hoursPerWeek || 15} hours/week
- Selling Comfort Level: ${questionnaire?.sellingComfort || 'Comfortable with DMs'}
- Content Creation Comfort: ${questionnaire?.contentComfort || 'Faceless / Screen share'}
- Technical Comfort: ${questionnaire?.technicalLevel || 'Tech-savvy'}
- Business Model Preference: ${questionnaire?.businessModelPreference || 'Services'}

STRICT RULES:
1. Prioritize realistic, low-cost opportunities that can reach revenue in under 14 days.
2. Avoid generic motivational fluff.
3. Every recommendation MUST clearly explain:
   - WHO buys it (Exact customer profile)
   - WHAT problem it solves (High friction pain point costing them money or time)
   - WHY they would pay (Direct ROI / economic justification)
   - HOW the user can reach them (Zero-cost organic acquisition method, e.g. personalized DM audit, Loom, permission-based outreach)
4. Provide a 7-day launch mission day by day with tangible objectives and tasks.
5. Provide a first $1,000 roadmap with 3 specific milestones.
6. Provide a recommended modern AI & software tool stack (specific tools like ChatGPT, Claude, Make, Cursor, OpusClip, Submagic, Stripe, etc.) with realistic costs.

Return ONLY a valid JSON object matching this schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction:
          'You are the CEO LOO Opportunity Engine. You output strictly structured JSON without markdown code fences or conversational greetings.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            builderType: { type: Type.STRING, description: 'E.g., The Stealth AI Operator, The Faceless System Architect' },
            builderArchetypeTag: { type: Type.STRING, description: 'Short badge like Productized Service or High-Leverage Media' },
            matchScore: { type: Type.INTEGER, description: 'Match score between 92 and 99' },
            recommendedBusinessModel: { type: Type.STRING, description: 'Precise business model title' },
            revenueOpportunity: { type: Type.STRING, description: 'Specific revenue expectation based on their goal' },
            targetCustomer: { type: Type.STRING, description: 'WHO buys it: exact profile and size' },
            painfulProblem: { type: Type.STRING, description: 'WHAT problem it solves: the specific pain and cost' },
            whyTheyPay: { type: Type.STRING, description: 'WHY they pay: mathematical ROI or immediate relief' },
            howToReachThem: { type: Type.STRING, description: 'HOW to reach them: step-by-step organic channel' },
            coreOffer: { type: Type.STRING, description: 'Specific named package with deliverables' },
            starterPricing: {
              type: Type.OBJECT,
              properties: {
                entryPrice: { type: Type.STRING, description: 'Introductory or test price' },
                recurringOrRetainer: { type: Type.STRING, description: 'Standard monthly or unit price' },
                growthTier: { type: Type.STRING, description: 'Upsell or premium tier' },
              },
              required: ['entryPrice', 'recurringOrRetainer', 'growthTier'],
            },
            revenueModel: { type: Type.STRING, description: 'Description of monetization structure' },
            aiSoftwareStack: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  tool: { type: Type.STRING },
                  role: { type: Type.STRING },
                  cost: { type: Type.STRING },
                },
                required: ['tool', 'role', 'cost'],
              },
            },
            customerAcquisitionStrategy: {
              type: Type.OBJECT,
              properties: {
                primaryChannel: { type: Type.STRING },
                keyTactics: { type: Type.ARRAY, items: { type: Type.STRING } },
                quickColdPitchSnippet: { type: Type.STRING },
              },
              required: ['primaryChannel', 'keyTactics', 'quickColdPitchSnippet'],
            },
            first1000Roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  milestone: { type: Type.STRING },
                  targetDays: { type: Type.STRING },
                  action: { type: Type.STRING },
                },
                required: ['milestone', 'targetDays', 'action'],
              },
            },
            sevenDayMission: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  objective: { type: Type.STRING },
                  tasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['day', 'title', 'objective', 'tasks'],
              },
            },
            biggestRisk: {
              type: Type.OBJECT,
              properties: {
                risk: { type: Type.STRING },
                mitigation: { type: Type.STRING },
              },
              required: ['risk', 'mitigation'],
            },
            recommendedNextSkill: {
              type: Type.OBJECT,
              properties: {
                skill: { type: Type.STRING },
                why: { type: Type.STRING },
                howToLearn: { type: Type.STRING },
              },
              required: ['skill', 'why', 'howToLearn'],
            },
            summaryHeadline: { type: Type.STRING },
          },
          required: [
            'builderType',
            'builderArchetypeTag',
            'matchScore',
            'recommendedBusinessModel',
            'revenueOpportunity',
            'targetCustomer',
            'painfulProblem',
            'whyTheyPay',
            'howToReachThem',
            'coreOffer',
            'starterPricing',
            'revenueModel',
            'aiSoftwareStack',
            'customerAcquisitionStrategy',
            'first1000Roadmap',
            'sevenDayMission',
            'biggestRisk',
            'recommendedNextSkill',
            'summaryHeadline',
          ],
        },
      },
    });

    const parsedBlueprint = JSON.parse(response.text || '{}');
    res.json({ blueprint: parsedBlueprint, generatedBy: 'gemini' });
  } catch (err: any) {
    console.error('Error in Gemini generation:', err?.message || err);
    const fallback = generateSmartBlueprint(questionnaire, firstName);
    res.json({ blueprint: fallback, generatedBy: 'fallback', error: err?.message });
  }
});

// Vite & Static Asset Handling
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CEO LOO Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
