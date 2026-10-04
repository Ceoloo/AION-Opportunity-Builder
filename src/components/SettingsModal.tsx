import React, { useState, useEffect } from 'react';
import { AppConfig } from '../types';
import { X, Sliders, Check, ExternalLink, Database, RefreshCw } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AppConfig;
  onSave: (newConfig: Partial<AppConfig>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [primaryCtaText, setPrimaryCtaText] = useState(config.primaryCtaText);
  const [primaryCtaUrl, setPrimaryCtaUrl] = useState(config.primaryCtaUrl);
  const [secondaryCtaText, setSecondaryCtaText] = useState(config.secondaryCtaText);
  const [secondaryCtaUrl, setSecondaryCtaUrl] = useState(config.secondaryCtaUrl);
  const [creatorHandle, setCreatorHandle] = useState(config.creatorHandle);

  const [airtableStatus, setAirtableStatus] = useState<any>(null);
  const [isPingingAirtable, setIsPingingAirtable] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/airtable/status')
        .then((r) => r.json())
        .then((data) => setAirtableStatus(data))
        .catch(() => {});
    }
  }, [isOpen]);

  const handlePingAirtable = async () => {
    setIsPingingAirtable(true);
    try {
      const res = await fetch('/api/airtable/test-connection', { method: 'POST' });
      const data = await res.json();
      setAirtableStatus(data);
    } catch {
      // ignore
    } finally {
      setIsPingingAirtable(false);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      primaryCtaText,
      primaryCtaUrl,
      secondaryCtaText,
      secondaryCtaUrl,
      creatorHandle,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#0D1019] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">System & Creator Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Airtable Backend Status Box */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white font-mono">AIRTABLE BACKEND</span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  airtableStatus?.connected
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-700/60'
                    : airtableStatus?.configured
                    ? 'bg-amber-950 text-amber-300 border-amber-700/60'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {airtableStatus?.connected
                  ? 'Connected'
                  : airtableStatus?.configured
                  ? 'Configured'
                  : 'Ready'}
              </span>
              <button
                type="button"
                onClick={handlePingAirtable}
                disabled={isPingingAirtable}
                className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                title="Test Airtable connection"
              >
                <RefreshCw className={`w-3 h-3 ${isPingingAirtable ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-snug">
            {airtableStatus?.message ||
              'Configured via AIRTABLE_API_KEY & AIRTABLE_BASE_ID environment secrets.'}
          </p>

          <div className="text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-800 flex items-center justify-between">
            <span>Table: {airtableStatus?.tableName || 'Leads'}</span>
            <span>Target: {airtableStatus?.baseId || 'Not connected'}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs text-left">
          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">Creator Handle</label>
            <input
              type="text"
              value={creatorHandle}
              onChange={(e) => setCreatorHandle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              placeholder="@ceoloo"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">Primary CTA Text</label>
            <input
              type="text"
              value={primaryCtaText}
              onChange={(e) => setPrimaryCtaText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              placeholder="Join Digital Trap Academy on Skool"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">Primary CTA Destination URL</label>
            <input
              type="url"
              value={primaryCtaUrl}
              onChange={(e) => setPrimaryCtaUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              placeholder="https://skool.com/digital-trap-academy-4060"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">Secondary CTA Text</label>
            <input
              type="text"
              value={secondaryCtaText}
              onChange={(e) => setSecondaryCtaText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              placeholder="Direct Skool Community Access (skool.com)"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">Secondary CTA Destination URL</label>
            <input
              type="url"
              value={secondaryCtaUrl}
              onChange={(e) => setSecondaryCtaUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              placeholder="https://www.skool.com/digital-trap-academy-4060"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-xl text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
