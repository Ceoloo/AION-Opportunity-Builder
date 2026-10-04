import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Clock, Smartphone, Target, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

interface LandingViewProps {
  onStartQuiz: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStartQuiz }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.22 } }}
      className="w-full max-w-md mx-auto px-4 pt-6 pb-16 flex flex-col items-center"
    >
      {/* Top Pre-badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs text-slate-300 mb-6 shadow-sm"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-medium text-slate-200">2026 AI Opportunity Engine</span>
        <span className="text-slate-500">•</span>
        <span className="text-emerald-400 font-mono text-[11px]">v2.4 Active</span>
      </motion.div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="text-center space-y-4 mb-8"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.18] font-sans">
          Turn Your Skills + Your Phone Into a{' '}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            Business.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-sm mx-auto font-normal">
          Answer a few questions and get a personalized AI business blueprint showing what to sell,
          who to sell it to, how much to charge, and what to do for the next 7 days.
        </p>
      </motion.div>

      {/* Primary Action Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className="w-full space-y-3 mb-8"
      >
        <button
          onClick={onStartQuiz}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 active:scale-[0.98] text-black font-bold text-base shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>Build My Blueprint</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>

        <div className="flex items-center justify-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            2 minutes
          </span>
          <span className="text-slate-600">•</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Zero fluff
          </span>
          <span className="text-slate-600">•</span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            Instant report
          </span>
        </div>
      </motion.div>

      {/* Blueprint Visual Preview Card (Teaser of output quality) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
        className="w-full rounded-2xl bg-gradient-to-b from-[#121622] to-[#0D1019] border border-slate-800/90 p-4 shadow-xl relative overflow-hidden"
      >
        {/* Subtle accent blur */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
              Sample Blueprint Output
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/60 text-emerald-300">
            98% Fit Score
          </span>
        </div>

        <div className="space-y-2.5 text-left text-xs">
          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/70 flex items-start gap-2.5">
            <Target className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-mono tracking-wider">
                Who Buys It
              </span>
              <span className="text-slate-200 font-medium text-xs">
                Local service firms losing 40% of leads to slow phone responses
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/70 flex items-start gap-2.5">
            <Zap className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-mono tracking-wider">
                The Offer & AI Stack
              </span>
              <span className="text-slate-200 font-medium text-xs">
                90-Second AI Missed-Call Lead Reactivator (Make.com + Claude)
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/70 flex items-start gap-2.5">
            <DollarSign className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-mono tracking-wider">
                Starter Pricing & 7-Day Mission
              </span>
              <span className="text-slate-200 font-medium text-xs">
                $500 setup + $350/mo retainer • Close 1st client by Day 5
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>Engineered for young founders & creators</span>
          <span className="font-mono text-emerald-400">0% fluff</span>
        </div>
      </motion.div>

      {/* Bottom Mini Credibility */}
      <div className="mt-8 text-center text-xs text-slate-500">
        Curated by <span className="text-slate-300 font-medium">CEO LOO</span> · Instagram Build Series
      </div>
    </motion.div>
  );
};
