export interface AirtableLeadPayload {
  leadId?: string;
  firstName: string;
  email: string;
  timestamp?: string;
  source?: string;
  campaign?: string;
  businessModel?: string;
  builderType?: string;
  matchScore?: number;
  monthlyIncomeGoal?: number | string;
  investmentCapital?: string;
  hoursPerWeek?: number;
  skills?: string[];
  interest?: string;
  sellingComfort?: number | string;
  contentComfort?: number | string;
  technicalLevel?: number | string;
  businessModelPreference?: string;
  customerTypePreference?: string;
  starterPricing?: string;
  coreOffer?: string;
  summaryHeadline?: string;
  targetCustomer?: string;
  painfulProblem?: string;
  revenueModel?: string;
  recommendedTools?: string[];
  acquisitionStrategy?: string;
  first1000Roadmap?: any;
  sevenDayPlan?: any;
  biggestRisk?: string;
  nextSkill?: string;
  whyThisFits?: string;
  fullBlueprintJson?: string;
  rawAnswersJson?: string;
  notes?: string;
}

export interface AirtableStatus {
  configured: boolean;
  baseId?: string;
  baseName?: string;
  tableName: string;
  connected: boolean;
  message: string;
  recordCount?: number;
  tablesFound?: string[];
  recommendedFields: { name: string; type: string; description: string }[];
}

const RECOMMENDED_FIELDS = [
  { name: 'Lead ID', type: 'Single line text', description: 'Unique identifier for the lead' },
  { name: 'First Name', type: 'Single line text', description: "User's first name" },
  { name: 'Email', type: 'Email', description: "User's email address" },
  { name: 'Builder Type', type: 'Single select', description: 'Matched founder archetype' },
  { name: 'Recommended Business', type: 'Single line text', description: 'Primary business model' },
  { name: 'Monthly Income Goal', type: 'Currency', description: 'Target revenue' },
  { name: 'Startup Budget', type: 'Currency', description: 'Starting capital' },
  { name: 'Weekly Hours', type: 'Number', description: 'Available hours per week' },
  { name: 'Sales Comfort', type: 'Number (1-5)', description: 'Sales willingness score' },
  { name: 'Content Comfort', type: 'Number (1-5)', description: 'Content creation score' },
  { name: 'Technical Skill', type: 'Number (1-5)', description: 'Technical capability score' },
  { name: 'Preferred Business Model', type: 'Single select', description: 'Model preference' },
  { name: 'Funnel Stage', type: 'Single select', description: 'Current stage in conversion funnel' },
  { name: 'Lead Score', type: 'Number', description: 'Calculated qualification score' },
  { name: 'Notes', type: 'Long text', description: 'Full questionnaire & blueprint summary' },
];

export class AirtableService {
  private static getApiKey(): string | undefined {
    return process.env.AIRTABLE_API_KEY || process.env.AIRTABLE_PAT;
  }

  private static getBaseId(): string | undefined {
    return process.env.AIRTABLE_BASE_ID;
  }

  /**
   * Intelligently resolves the target primary leads table name.
   * If AIRTABLE_TABLE_NAME is unset, matches the Base Name ('CEO LOO Lead Magnet OS'),
   * or defaults to 'Leads', it uses 'Leads'.
   */
  public static getTableName(): string {
    const raw = process.env.AIRTABLE_TABLE_NAME?.trim();
    if (!raw || raw === 'CEO LOO Lead Magnet OS' || raw.toLowerCase() === 'leads') {
      return 'Leads';
    }
    return raw;
  }

  public static isConfigured(): boolean {
    return Boolean(this.getApiKey() && this.getBaseId());
  }

  /**
   * Diagnostic connection test that checks base access and discovers tables
   */
  public static async getStatus(): Promise<AirtableStatus> {
    const apiKey = this.getApiKey();
    const baseId = this.getBaseId();
    const tableName = this.getTableName();

    if (!apiKey || !baseId) {
      return {
        configured: false,
        tableName,
        connected: false,
        message: 'Airtable is not configured. Add AIRTABLE_API_KEY and AIRTABLE_BASE_ID to environment secrets.',
        recommendedFields: RECOMMENDED_FIELDS,
      };
    }

    try {
      // Step 1: Check if we can inspect metadata
      let baseName: string | undefined;
      let tablesFound: string[] = [];

      try {
        const metaRes = await fetch(`https://api.airtable.com/v0/meta/bases/${baseId}/tables`, {
          headers: { Authorization: `Bearer ${apiKey}` },
        });
        if (metaRes.ok) {
          const metaData: any = await metaRes.json();
          if (Array.isArray(metaData.tables)) {
            tablesFound = metaData.tables.map((t: any) => t.name);
          }
        }
      } catch {
        // metadata endpoint may not have schema.bases:read, continue gracefully
      }

      // Step 2: Query the leads table directly
      const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?maxRecords=1`;
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'User-Agent': 'CEO-LOO-Applet',
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errType = (errorData as any)?.error?.type || response.statusText;
        const errMsg = (errorData as any)?.error?.message || response.status;
        return {
          configured: true,
          baseId: `${baseId.slice(0, 5)}...${baseId.slice(-3)}`,
          tableName,
          connected: false,
          message: `Airtable query error (${errType}): ${errMsg}`,
          tablesFound: tablesFound.length ? tablesFound : undefined,
          recommendedFields: RECOMMENDED_FIELDS,
        };
      }

      const data: any = await response.json();
      return {
        configured: true,
        baseId: `${baseId.slice(0, 5)}...${baseId.slice(-3)}`,
        baseName: 'CEO LOO Lead Magnet OS',
        tableName,
        connected: true,
        message: `Successfully connected to base ${baseId} (${tablesFound.length ? tablesFound.join(', ') : tableName}).`,
        recordCount: Array.isArray(data.records) ? data.records.length : 0,
        tablesFound: tablesFound.length ? tablesFound : undefined,
        recommendedFields: RECOMMENDED_FIELDS,
      };
    } catch (err: any) {
      return {
        configured: true,
        baseId: `${baseId.slice(0, 5)}...${baseId.slice(-3)}`,
        tableName,
        connected: false,
        message: `Network error connecting to Airtable: ${err?.message || 'Unknown error'}`,
        recommendedFields: RECOMMENDED_FIELDS,
      };
    }
  }

  /**
   * Helper to parse numeric values from currency or range strings
   */
  private static parseCurrency(val: any, defaultVal: number = 0): number {
    if (typeof val === 'number') return val;
    if (!val) return defaultVal;
    const str = String(val).replace(/[^0-9.]/g, '');
    const num = parseFloat(str);
    return isNaN(num) ? defaultVal : num;
  }

  private static parseScore(val: any, defaultVal: number = 3): number {
    if (typeof val === 'number') return val;
    if (!val) return defaultVal;
    const num = parseInt(String(val).match(/\d+/)?.[0] || '', 10);
    return isNaN(num) ? defaultVal : Math.max(1, Math.min(5, num));
  }

  /**
   * Map builder archetype to match standard choice options
   */
  private static mapBuilderType(raw?: string): string {
    if (!raw) return 'AI Operator';
    const lower = raw.toLowerCase();
    if (lower.includes('stealth') || lower.includes('operator') || lower.includes('automation')) return 'AI Operator';
    if (lower.includes('creator') || lower.includes('audience')) return 'Creator Entrepreneur';
    if (lower.includes('sales') || lower.includes('closer') || lower.includes('outbound')) return 'Sales Operator';
    if (lower.includes('product') || lower.includes('template') || lower.includes('gumroad')) return 'Digital Product Builder';
    if (lower.includes('service') || lower.includes('agency') || lower.includes('retainer')) return 'Service Business Builder';
    if (lower.includes('tech') || lower.includes('developer') || lower.includes('code')) return 'Technical Builder';
    return 'AI Operator';
  }

  /**
   * Map preferred business model to standard choice options
   */
  private static mapBusinessModel(raw?: string): string {
    if (!raw) return 'Services';
    const lower = raw.toLowerCase();
    if (lower.includes('service') || lower.includes('audit')) return 'Services';
    if (lower.includes('product') || lower.includes('digital')) return 'Digital Products';
    if (lower.includes('content') || lower.includes('creator')) return 'Content';
    if (lower.includes('software') || lower.includes('micro-saas') || lower.includes('app')) return 'Software';
    if (lower.includes('agency')) return 'Agency';
    if (lower.includes('freelance')) return 'Freelance';
    return 'Services';
  }

  /**
   * Complete multi-table relational sync:
   * 1. Creates record in 'Leads'
   * 2. Creates record in 'Quiz Responses' (linked to Lead)
   * 3. Creates record in 'Blueprints' (linked to Lead & Quiz Response)
   */
  public static async syncLead(lead: AirtableLeadPayload): Promise<{
    success: boolean;
    leadRecordId?: string;
    quizRecordId?: string;
    blueprintRecordId?: string;
    error?: string;
  }> {
    const apiKey = this.getApiKey();
    const baseId = this.getBaseId();
    const leadsTable = this.getTableName();

    if (!apiKey || !baseId) {
      return {
        success: false,
        error: 'Airtable credentials not configured.',
      };
    }

    const uniqueLeadId = lead.leadId || `lead_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const parsedGoal = this.parseCurrency(lead.monthlyIncomeGoal, 5000);
    const parsedBudget = this.parseCurrency(lead.investmentCapital, 250);
    const weeklyHours = typeof lead.hoursPerWeek === 'number' ? lead.hoursPerWeek : 15;
    const salesComfort = this.parseScore(lead.sellingComfort, 3);
    const contentComfort = this.parseScore(lead.contentComfort, 3);
    const technicalSkill = this.parseScore(lead.technicalLevel, 3);
    const builderType = this.mapBuilderType(lead.builderType);
    const preferredModel = this.mapBusinessModel(lead.businessModelPreference);
    const leadScore = lead.matchScore || 95;

    const fullNotes = [
      `CEO LOO Opportunity Blueprint Lead`,
      `===============================`,
      `Name: ${lead.firstName}`,
      `Email: ${lead.email}`,
      `Model: ${lead.businessModel || 'AI Automation'}`,
      `Archetype: ${builderType}`,
      `Match Conviction: ${leadScore}%`,
      `Monthly Target: $${parsedGoal.toLocaleString()}`,
      `Startup Capital: $${parsedBudget.toLocaleString()}`,
      `Weekly Time: ${weeklyHours} hrs/week`,
      `Strengths: ${(lead.skills || []).join(', ') || 'N/A'}`,
      `Market: ${lead.interest || 'N/A'}`,
      `Offer: ${lead.coreOffer || 'N/A'}`,
      `Pricing: ${lead.starterPricing || 'N/A'}`,
      lead.notes ? `\nNotes: ${lead.notes}` : '',
    ].filter(Boolean).join('\n');

    // 1. Insert into Leads table
    const leadFields: Record<string, any> = {
      'Lead ID': uniqueLeadId,
      'First Name': lead.firstName,
      'Email': lead.email,
      'Source': lead.source || 'Direct',
      'Campaign': lead.campaign || 'CEO LOO Opportunity Blueprint',
      'Builder Type': builderType,
      'Recommended Business': lead.businessModel || 'AI Systems Operator',
      'Monthly Income Goal': parsedGoal,
      'Startup Budget': parsedBudget,
      'Weekly Hours': weeklyHours,
      'Sales Comfort': salesComfort,
      'Content Comfort': contentComfort,
      'Technical Skill': technicalSkill,
      'Preferred Business Model': preferredModel,
      'Funnel Stage': 'Blueprint Generated',
      'Qualified Lead': parsedGoal >= 3000,
      'Lead Score': leadScore,
      'Notes': fullNotes,
    };

    let leadRecordId: string | undefined;

    try {
      const res = await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(leadsTable)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'User-Agent': 'CEO-LOO-Applet',
        },
        body: JSON.stringify({
          records: [{ fields: leadFields }],
          typecast: true,
        }),
      });

      if (!res.ok) {
        // Fallback to minimal fields if custom fields mismatch
        const errJson = await res.json().catch(() => ({}));
        console.warn(`[Airtable] Leads insert notice:`, errJson);

        const minimalFields = {
          'First Name': lead.firstName,
          'Email': lead.email,
          'Notes': fullNotes,
        };

        const res2 = await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(leadsTable)}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'User-Agent': 'CEO-LOO-Applet',
          },
          body: JSON.stringify({
            records: [{ fields: minimalFields }],
            typecast: true,
          }),
        });

        if (res2.ok) {
          const d = await res2.json();
          leadRecordId = d?.records?.[0]?.id;
        } else {
          const err2 = await res2.json().catch(() => ({}));
          return {
            success: false,
            error: (err2 as any)?.error?.message || 'Failed to insert into Leads table',
          };
        }
      } else {
        const d = await res.json();
        leadRecordId = d?.records?.[0]?.id;
      }
    } catch (e: any) {
      console.error('[Airtable] Leads table sync failed:', e);
      return { success: false, error: e?.message };
    }

    if (!leadRecordId) {
      return { success: false, error: 'No Lead record ID returned by Airtable' };
    }

    // 2. Insert into Quiz Responses (if table exists)
    let quizRecordId: string | undefined;
    try {
      const quizFields: Record<string, any> = {
        'Response ID': `resp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        'Skills': (lead.skills || []).join(', '),
        'Interests': lead.interest || '',
        'Monthly Income Goal': parsedGoal,
        'Startup Budget': parsedBudget,
        'Weekly Hours': weeklyHours,
        'Sales Comfort': salesComfort,
        'Content Comfort': contentComfort,
        'Technical Skill': technicalSkill,
        'Preferred Business Model': preferredModel,
        'Preferred Customer Type': lead.customerTypePreference || 'B2B SMBs & Creators',
        'Primary Goal': `Scale to $${parsedGoal.toLocaleString()}/mo`,
        'Raw Answers JSON': lead.rawAnswersJson || JSON.stringify(lead),
        'Lead': [leadRecordId],
      };

      const quizRes = await fetch(`https://api.airtable.com/v0/${baseId}/Quiz%20Responses`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          records: [{ fields: quizFields }],
          typecast: true,
        }),
      });

      if (quizRes.ok) {
        const quizData = await quizRes.json();
        quizRecordId = quizData?.records?.[0]?.id;
      }
    } catch (err) {
      console.warn('[Airtable] Quiz Responses optional insert note:', err);
    }

    // 3. Insert into Blueprints (if table exists)
    let blueprintRecordId: string | undefined;
    try {
      const bpFields: Record<string, any> = {
        'Blueprint ID': `bp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        'Builder Type': builderType,
        'Business Model': lead.businessModel || 'AI Operator',
        'Ideal Customer': lead.targetCustomer || 'Mid-market businesses & niche operators',
        'Problem To Solve': lead.painfulProblem || 'Operational friction and manual tasks',
        'Core Offer': lead.coreOffer || 'Done-For-You AI Automation Sprint',
        'Starter Pricing': lead.starterPricing || '$1,500 setup + $500/mo retainer',
        'Revenue Model': lead.revenueModel || 'Retainer + Performance Upsell',
        'Recommended Tools': Array.isArray(lead.recommendedTools) ? lead.recommendedTools.join(', ') : (lead.recommendedTools || 'Make, Airtable, OpenAI'),
        'Customer Acquisition Strategy': lead.acquisitionStrategy || 'Direct Loom audits & referral network',
        'First 1000 Roadmap': typeof lead.first1000Roadmap === 'object' ? JSON.stringify(lead.first1000Roadmap, null, 2) : String(lead.first1000Roadmap || ''),
        'Seven Day Plan': typeof lead.sevenDayPlan === 'object' ? JSON.stringify(lead.sevenDayPlan, null, 2) : String(lead.sevenDayPlan || ''),
        'Biggest Risk': lead.biggestRisk || 'Over-engineering without shipping',
        'Next Skill': lead.nextSkill || 'API Integration & Workflow Logic',
        'Why This Fits': lead.whyThisFits || 'Aligned with your time and technical leverage',
        'Full Blueprint JSON': lead.fullBlueprintJson || '',
        'Model Used': 'gemini-2.5-flash',
        'Prompt Version': 'v2.4-deepmind',
        'Generation Status': 'Complete',
        'Lead': [leadRecordId],
        ...(quizRecordId ? { 'Quiz Response': [quizRecordId] } : {}),
      };

      const bpRes = await fetch(`https://api.airtable.com/v0/${baseId}/Blueprints`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          records: [{ fields: bpFields }],
          typecast: true,
        }),
      });

      if (bpRes.ok) {
        const bpData = await bpRes.json();
        blueprintRecordId = bpData?.records?.[0]?.id;
      }
    } catch (err) {
      console.warn('[Airtable] Blueprints optional insert note:', err);
    }

    return {
      success: true,
      leadRecordId,
      quizRecordId,
      blueprintRecordId,
    };
  }

  /**
   * Update lead when CTA is clicked
   */
  public static async markCtaClicked(leadRecordId: string): Promise<boolean> {
    const apiKey = this.getApiKey();
    const baseId = this.getBaseId();
    const leadsTable = this.getTableName();

    if (!apiKey || !baseId || !leadRecordId) return false;

    try {
      const res = await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(leadsTable)}/${leadRecordId}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields: {
            'Primary CTA Clicked': true,
            'Funnel Stage': 'CTA Clicked',
          },
          typecast: true,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  /**
   * Log an event into the Events table
   */
  public static async logEvent(params: {
    eventName: string;
    sessionId?: string;
    page?: string;
    questionNumber?: number;
    metadata?: any;
    leadRecordId?: string;
  }): Promise<boolean> {
    const apiKey = this.getApiKey();
    const baseId = this.getBaseId();

    if (!apiKey || !baseId) return false;

    try {
      const fields: Record<string, any> = {
        'Event ID': `ev_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
        'Event Name': params.eventName,
        'Session ID': params.sessionId || 'browser_session',
        'Page': params.page || 'app',
        'Question Number': params.questionNumber || 0,
        'Metadata JSON': params.metadata ? JSON.stringify(params.metadata) : '',
        ...(params.leadRecordId ? { 'Lead': [params.leadRecordId] } : {}),
      };

      const res = await fetch(`https://api.airtable.com/v0/${baseId}/Events`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          records: [{ fields }],
          typecast: true,
        }),
      });

      return res.ok;
    } catch {
      return false;
    }
  }
}
