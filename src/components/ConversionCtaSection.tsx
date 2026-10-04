import React, { useState } from 'react';
import { AppConfig } from '../types';
import { ArrowUpRight, Instagram, Sparkles, ExternalLink, Settings2, Check } from 'lucide-react';
import { analytics } from '../utils/analytics';

interface ConversionCtaSectionProps {
  config: AppConfig;
  onUpdateConfig: (newConfig: Partial<AppConfig>) => void;
  leadRecordId?: string | null;
  isAdmin?: boolean;
}

export const ConversionCtaSection: React.FC<ConversionCtaSectionProps> = ({
  config,
  onUpdateConfig,
  leadRecordId,
  isAdmin = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [primaryUrl, setPrimaryUrl] = useState(config.primaryCtaUrl);
  const [secondaryUrl, setSecondaryUrl] = useState(config.secondaryCtaUrl);
  const [savedBadge, setSavedBadge] = useState(false);

  const handlePrimaryClick = () => {
    analytics.track('primary_cta_clicked', {
      url: config.primaryCtaUrl,
      label: config.primaryCtaText,
    });

    if (leadRecordId) {
      fetch('/api/airtable/cta-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadRecordId }),
      }).catch(() => {});
    }

    window.open(config.primaryCtaUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSecondaryClick = () => {
    window.open(config.secondaryCtaUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSaveUrls = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig({
      primaryCtaUrl: primaryUrl,
      secondaryCtaUrl: secondaryUrl,
    });
    setIsEditing(false);
    setSavedBadge(true);
    setTimeout(() => setSavedBadge(false), 2500);
  };

  return (
    <div className="w-full rounded-2xl bg-gradient-to-b from-[#131724] to-[#0D1019] border border-slate-800 p-5 text-center space-y-4 shadow-xl">
      {/* Visual Header */}
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-[11px] font-mono font-medium">
          <Sparkles className="w-3 h-3" />
          <span>Final Step • Community Access</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
          Ready to build this together?
        </h3>
        <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
          Join the <strong className="text-white font-semibold">Digital Trap Academy</strong> on Skool to get weekly mastermind sessions, step-by-step SOPs, and CEO LOO's exact operational blueprints.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-1">
        {/* Primary CTA */}
        <button
          type="button"
          onClick={handlePrimaryClick}
          className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 active:scale-[0.98] text-black font-extrabold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 fill-black/20" />
          <span>{config.primaryCtaText}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        {/* Secondary CTA */}
        <button
          type="button"
          onClick={handleSecondaryClick}
          className="w-full py-3 px-5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{config.secondaryCtaText}</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>

      {/* Config Drawer / Quick Link editor (Admin Only) */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
        <span>Curated for Digital Trap Academy Members</span>
        {isAdmin && (
          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <Settings2 className="w-3 h-3" />
            <span>Configure CTA links</span>
          </button>
        )}
      </div>

      {savedBadge && (
        <div className="flex items-center justify-center gap-1 text-[11px] text-emerald-400 font-mono">
          <Check className="w-3 h-3" />
          <span>Destination links updated</span>
        </div>
      )}

      {isEditing && (
        <form onSubmit={handleSaveUrls} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-left space-y-3 pt-3">
          <div className="text-xs font-semibold text-white">Configure Destination URLs</div>
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-slate-400 block">Primary CTA URL (Skool Community)</label>
            <input
              type="url"
              value={primaryUrl}
              onChange={(e) => setPrimaryUrl(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
              placeholder="https://skool.com/digital-trap-academy-4060"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-slate-400 block">Secondary CTA URL (Alternative / Direct)</label>
            <input
              type="url"
              value={secondaryUrl}
              onChange={(e) => setSecondaryUrl(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
              placeholder="https://www.skool.com/digital-trap-academy-4060"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-2.5 py-1 text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs rounded-lg"
            >
              Save Links
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
