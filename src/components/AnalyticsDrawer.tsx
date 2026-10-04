import React, { useState, useEffect } from 'react';
import { analytics } from '../utils/analytics';
import { AnalyticsEvent } from '../types';
import {
  X,
  Activity,
  CheckCircle,
  Database,
  RefreshCw,
  Table,
  Check,
  AlertCircle,
  ExternalLink,
  Copy,
  Layers,
  ArrowUpRight,
  EyeOff,
} from 'lucide-react';

interface AnalyticsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onExitAdmin?: () => void;
}

interface StoredLead {
  id?: string;
  firstName: string;
  email: string;
  timestamp: string;
  blueprintSummary?: string;
  builderType?: string;
  airtableSynced?: boolean;
  airtableRecordId?: string;
  airtableError?: string;
}

interface AirtableStatus {
  configured: boolean;
  baseId?: string;
  tableName: string;
  connected: boolean;
  message: string;
  recordCount?: number;
  recommendedFields: { name: string; type: string; description: string }[];
}

export const AnalyticsDrawer: React.FC<AnalyticsDrawerProps> = ({ isOpen, onClose, onExitAdmin }) => {
  const [activeTab, setActiveTab] = useState<'airtable' | 'events' | 'schema'>('airtable');
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [airtableStatus, setAirtableStatus] = useState<AirtableStatus | null>(null);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [isTestingAirtable, setIsTestingAirtable] = useState(false);
  const [isTestingPipeline, setIsTestingPipeline] = useState(false);
  const [pipelineTestResult, setPipelineTestResult] = useState<any>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const fetchLeadsAndStatus = async () => {
    setIsLoadingLeads(true);
    try {
      const [leadsRes, statusRes] = await Promise.all([
        fetch('/api/leads').then((r) => r.json()).catch(() => ({ leads: [] })),
        fetch('/api/airtable/status').then((r) => r.json()).catch(() => null),
      ]);

      if (leadsRes?.leads) {
        setLeads(leadsRes.leads);
      }
      if (statusRes) {
        setAirtableStatus(statusRes);
      }
    } catch (e) {
      console.error('Error loading leads & Airtable status:', e);
    } finally {
      setIsLoadingLeads(false);
    }
  };

  const handleTestConnection = async () => {
    setIsTestingAirtable(true);
    try {
      const res = await fetch('/api/airtable/test-connection', { method: 'POST' });
      const data = await res.json();
      setAirtableStatus(data);
    } catch (e) {
      console.error('Test connection error:', e);
    } finally {
      setIsTestingAirtable(false);
    }
  };

  const handleRunPipelineTest = async () => {
    setIsTestingPipeline(true);
    setPipelineTestResult(null);
    try {
      const res = await fetch('/api/airtable/test-pipeline', { method: 'POST' });
      const data = await res.json();
      setPipelineTestResult(data);
      // Refresh status as well
      const statusRes = await fetch('/api/airtable/status').then((r) => r.json()).catch(() => null);
      if (statusRes) setAirtableStatus(statusRes);
    } catch (e: any) {
      setPipelineTestResult({ success: false, error: e?.message || 'Pipeline test failed' });
    } finally {
      setIsTestingPipeline(false);
    }
  };

  const handleCopySchema = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1800);
  };

  useEffect(() => {
    if (isOpen) {
      setEvents(analytics.getEvents());
      fetchLeadsAndStatus();
    }
  }, [isOpen]);

  useEffect(() => {
    const unsubscribe = analytics.subscribe((newEvent) => {
      setEvents((prev) => [...prev, newEvent]);
    });
    return () => unsubscribe();
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
      <div className="w-full max-w-md h-full bg-[#0B0D14] border-l border-slate-800 p-4 sm:p-5 flex flex-col justify-between shadow-2xl overflow-hidden">
        {/* Drawer Header */}
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white tracking-tight">Backend & CRM Monitor</h3>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Admin</span>
                </div>
                <p className="text-[10px] font-mono text-slate-400">Airtable Integration • Pipeline Data</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {onExitAdmin && (
                <button
                  type="button"
                  onClick={onExitAdmin}
                  title="Hide CRM monitor and switch back to regular viewer view"
                  className="px-2 py-1 rounded-md text-[10px] font-mono text-slate-300 bg-slate-800/90 hover:bg-slate-700 hover:text-white border border-slate-700/80 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <EyeOff className="w-3 h-3 text-slate-400" />
                  <span>Lock & Hide</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close monitor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1.5 mt-3 p-1 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('airtable')}
              className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'airtable'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Airtable Leads ({leads.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('schema')}
              className={`py-1.5 px-3 rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'schema'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Schema</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('events')}
              className={`py-1.5 px-2.5 rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'events'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Telemetry ({events.length})</span>
            </button>
          </div>

          {/* Tab 1: Airtable Leads & Connection */}
          {activeTab === 'airtable' && (
            <div className="mt-3.5 space-y-3">
              {/* Connection Status Card */}
              <div
                className={`p-3 rounded-xl border transition-all ${
                  airtableStatus?.connected
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                    : airtableStatus?.configured
                    ? 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        airtableStatus?.connected
                          ? 'bg-emerald-400 animate-pulse'
                          : airtableStatus?.configured
                          ? 'bg-amber-400'
                          : 'bg-slate-500'
                      }`}
                    />
                    <span className="text-xs font-bold font-mono tracking-tight">
                      {airtableStatus?.connected
                        ? 'AIRTABLE CONNECTED'
                        : airtableStatus?.configured
                        ? 'AIRTABLE CONFIGURED'
                        : 'AIRTABLE READY TO CONNECT'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleRunPipelineTest}
                      disabled={isTestingPipeline}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 transition-colors cursor-pointer"
                      title="Run an end-to-end insert, link & clean test"
                    >
                      <Layers className={`w-3 h-3 ${isTestingPipeline ? 'animate-spin' : ''}`} />
                      <span>{isTestingPipeline ? 'Testing...' : 'Test Sync'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleTestConnection}
                      disabled={isTestingAirtable}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <RefreshCw className={`w-3 h-3 ${isTestingAirtable ? 'animate-spin' : ''}`} />
                      <span>Ping</span>
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                  {airtableStatus?.message ||
                    'Auto-syncs quiz submissions, revenue targets, and personalized blueprints directly to your Airtable base.'}
                </p>

                {pipelineTestResult && (
                  <div
                    className={`mt-2 p-2 rounded-lg text-[10px] font-mono border ${
                      pipelineTestResult.success
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                        : 'bg-red-950/60 border-red-500/40 text-red-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span>
                        {pipelineTestResult.success ? 'PIPELINE VERIFIED: SUCCESS' : 'PIPELINE FAILED'}
                      </span>
                    </div>
                    {pipelineTestResult.created && (
                      <div className="mt-1 text-[9px] text-slate-300 space-y-0.5">
                        <div>• Leads: {pipelineTestResult.created.leadRecordId}</div>
                        <div>• Quiz Responses: {pipelineTestResult.created.quizRecordId}</div>
                        <div>• Blueprints: {pipelineTestResult.created.blueprintRecordId}</div>
                        <div className="text-emerald-400 font-semibold">{pipelineTestResult.cleanup}</div>
                      </div>
                    )}
                    {pipelineTestResult.error && (
                      <div className="mt-1 text-[9px] text-red-400">{pipelineTestResult.error}</div>
                    )}
                  </div>
                )}

                {airtableStatus?.configured && (
                  <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>Base: {airtableStatus.baseId || 'Active'}</span>
                    <span>Table: {airtableStatus.tableName || 'Leads'}</span>
                  </div>
                )}
              </div>

              {/* Leads List */}
              <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-0.5">
                  <span>RECENT SUBMISSIONS ({leads.length})</span>
                  <button
                    onClick={fetchLeadsAndStatus}
                    className="hover:text-white flex items-center gap-1 text-[10px] cursor-pointer"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                    <span>Refresh</span>
                  </button>
                </div>

                {isLoadingLeads ? (
                  <div className="p-8 text-center text-xs font-mono text-slate-500 flex items-center justify-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Loading leads...</span>
                  </div>
                ) : leads.length === 0 ? (
                  <div className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 text-center space-y-1.5">
                    <Database className="w-6 h-6 text-slate-600 mx-auto" />
                    <p className="text-xs font-medium text-slate-400">No leads captured yet</p>
                    <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                      Complete the 60-second quiz and unlock a blueprint to see the submission sync here.
                    </p>
                  </div>
                ) : (
                  leads.map((lead, idx) => (
                    <div
                      key={lead.id || idx}
                      className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2 text-left"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-white tracking-tight">
                            {lead.firstName}
                          </div>
                          <div className="text-[11px] font-mono text-slate-400">{lead.email}</div>
                        </div>

                        {lead.airtableSynced ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60 text-[10px] font-mono font-bold flex items-center gap-1 shrink-0">
                            <Check className="w-2.5 h-2.5" />
                            <span>Airtable</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-[10px] font-mono shrink-0">
                            Local Store
                          </span>
                        )}
                      </div>

                      {lead.blueprintSummary && (
                        <div className="text-[11px] text-slate-300 font-medium bg-black/40 px-2.5 py-1.5 rounded-lg border border-slate-800/80 flex items-center justify-between">
                          <span className="truncate">{lead.blueprintSummary}</span>
                          {lead.builderType && (
                            <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider shrink-0 ml-2">
                              {lead.builderType}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="text-[10px] font-mono text-slate-500 flex items-center justify-between pt-0.5">
                        <span>{new Date(lead.timestamp).toLocaleString()}</span>
                        {lead.airtableRecordId && (
                          <span className="text-slate-400">ID: {lead.airtableRecordId}</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab 2: Airtable Schema Guide */}
          {activeTab === 'schema' && (
            <div className="mt-3.5 space-y-3">
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 text-left">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Table className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Airtable Base Setup Guide</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  In your Airtable base, create a table named{' '}
                  <code className="px-1.5 py-0.5 bg-black/60 rounded text-emerald-300 font-mono">
                    {airtableStatus?.tableName || 'Leads'}
                  </code>
                  . The app automatically maps the following fields:
                </p>
              </div>

              <div className="space-y-1.5 max-h-[50vh] overflow-y-auto pr-1 text-left">
                {(airtableStatus?.recommendedFields || []).map((f) => (
                  <div
                    key={f.name}
                    className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex items-center justify-between gap-2 hover:border-slate-700 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-white">{f.name}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          {f.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">{f.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopySchema(f.name, f.name)}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                      title="Copy column name"
                    >
                      {copiedField === f.name ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}

                <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-300 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-emerald-400" />
                    <span>Adaptive Field Fallback</span>
                  </div>
                  <p>
                    Even if your table only has <code>Name</code>, <code>Email</code>, and{' '}
                    <code>Notes</code>, the backend automatically detects and packs the complete
                    blueprint data into the Notes field.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Live Analytics Events */}
          {activeTab === 'events' && (
            <div className="mt-3.5 space-y-2">
              <div className="text-[11px] font-mono text-slate-400 mb-2 text-left">
                Tracking funnel events ({events.length} logged):
              </div>

              <div className="space-y-2 max-h-[52vh] overflow-y-auto pr-1 text-left">
                {events.length === 0 ? (
                  <div className="text-xs text-slate-500 py-8 text-center">
                    No events captured yet.
                  </div>
                ) : (
                  events
                    .slice()
                    .reverse()
                    .map((ev, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-emerald-400">
                            {ev.event}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500">
                            {new Date(ev.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                        {ev.metadata && Object.keys(ev.metadata).length > 0 && (
                          <pre className="text-[10px] font-mono bg-black/40 p-1.5 rounded text-slate-400 overflow-x-auto">
                            {JSON.stringify(ev.metadata, null, 2)}
                          </pre>
                        )}
                      </div>
                    ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Full-stack Airtable CRM backend active</span>
          </span>
          <button
            onClick={fetchLeadsAndStatus}
            className="flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Refresh</span>
          </button>
        </div>
      </div>
    </div>
  );
};
