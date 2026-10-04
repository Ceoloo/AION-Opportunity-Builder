import React, { useState, useRef } from 'react';
import { BarChart2, Sliders, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenSettings?: () => void;
  onOpenAnalytics?: () => void;
  analyticsCount?: number;
  currentStep?: string;
  onReset?: () => void;
  isAdmin?: boolean;
  onToggleAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSettings,
  onOpenAnalytics,
  analyticsCount = 0,
  currentStep,
  onReset,
  isAdmin = false,
  onToggleAdmin,
}) => {
  const [tapCount, setTapCount] = useState(0);
  const tapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogoClick = () => {
    // Hidden creator gesture: 5 clicks/taps within 2.5 seconds toggles Admin Mode
    setTapCount((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        if (onToggleAdmin) onToggleAdmin();
        return 0;
      }
      return next;
    });

    if (tapTimeoutRef.current) {
      clearTimeout(tapTimeoutRef.current);
    }
    tapTimeoutRef.current = setTimeout(() => {
      setTapCount(0);
    }, 2500);

    if (onReset) onReset();
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#08090E]/85 border-b border-slate-800/80 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 text-left group transition-opacity hover:opacity-90 cursor-pointer"
          title={isAdmin ? 'CEO LOO (Admin Active - Click 5x to lock)' : 'CEO LOO'}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px] shadow-sm shadow-emerald-500/20">
            <div className="w-full h-full bg-[#0B0D14] rounded-[7px] flex items-center justify-center">
              <span className="font-extrabold text-xs tracking-tighter text-emerald-400 font-mono">
                LOO
              </span>
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-white tracking-tight">CEO LOO</span>
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-300">
                AI Blueprint
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mt-0.5">
              Opportunity Builder
            </span>
          </div>
        </button>

        {/* Right side utility icons (ONLY visible in Admin mode, completely hidden from regular viewers) */}
        {isAdmin && (
          <div className="flex items-center gap-1.5 animate-in fade-in duration-200">
            <span
              className="hidden sm:inline-flex items-center gap-1 text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-600/40 text-emerald-300 font-semibold"
              title="Admin Mode Active"
            >
              <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
              Admin
            </span>

            {onOpenAnalytics && (
              <button
                onClick={onOpenAnalytics}
                title="View Realtime Analytics & Leads (Admin Only)"
                className="p-1.5 text-emerald-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors relative cursor-pointer"
                aria-label="View analytics and CRM monitor"
              >
                <BarChart2 className="w-4 h-4" />
                {analyticsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                )}
              </button>
            )}

            {onOpenSettings && (
              <button
                onClick={onOpenSettings}
                title="Configure CTA Links & Handle (Admin Only)"
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors cursor-pointer"
                aria-label="Settings"
              >
                <Sliders className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
