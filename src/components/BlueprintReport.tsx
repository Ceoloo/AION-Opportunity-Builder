import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { BlueprintData, AppConfig } from '../types';
import { SevenDayPlanCard } from './SevenDayPlanCard';
import { ConversionCtaSection } from './ConversionCtaSection';
import {
  Sparkles,
  Target,
  AlertTriangle,
  Zap,
  DollarSign,
  Cpu,
  Share2,
  Copy,
  Check,
  RotateCcw,
  TrendingUp,
  MessageSquareQuote,
  Flame,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { motion } from 'framer-motion';

interface BlueprintReportProps {
  blueprint: BlueprintData;
  firstName: string;
  config: AppConfig;
  onUpdateConfig: (newConfig: Partial<AppConfig>) => void;
  onRetake: () => void;
  leadRecordId?: string | null;
  isAdmin?: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(4px)',
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(2px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 340,
      damping: 26,
    },
  },
};

export const BlueprintReport: React.FC<BlueprintReportProps> = ({
  blueprint,
  firstName,
  config,
  onUpdateConfig,
  onRetake,
  leadRecordId,
  isAdmin = false,
}) => {
  const [copied, setCopied] = useState(false);

  // Trigger subtle celebratory confetti on screen entry
  useEffect(() => {
    const timer = setTimeout(() => {
      // Left side subtle burst
      confetti({
        particleCount: 38,
        angle: 60,
        spread: 50,
        origin: { x: 0.12, y: 0.72 },
        colors: ['#10B981', '#34D399', '#14B8A6', '#06B6D4', '#F8FAFC'],
        scalar: 0.85,
        ticks: 190,
        gravity: 1.1,
        disableForReducedMotion: true,
      });

      // Right side subtle burst
      confetti({
        particleCount: 38,
        angle: 120,
        spread: 50,
        origin: { x: 0.88, y: 0.72 },
        colors: ['#10B981', '#34D399', '#14B8A6', '#06B6D4', '#F8FAFC'],
        scalar: 0.85,
        ticks: 190,
        gravity: 1.1,
        disableForReducedMotion: true,
      });
    }, 280);

    return () => clearTimeout(timer);
  }, []);

  const handleCopySummary = () => {
    const text = `🚀 ${firstName}'s CEO LOO Opportunity Blueprint
Builder Type: ${blueprint.builderType}
Recommended Business: ${blueprint.recommendedBusinessModel}
Revenue Target: ${blueprint.revenueOpportunity}
Core Offer: ${blueprint.coreOffer}
Pricing: ${blueprint.starterPricing.entryPrice} / ${blueprint.starterPricing.recurringOrRetainer}
Generated via CEO LOO Opportunity Builder`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-md mx-auto px-4 pt-4 pb-24 space-y-4"
    >
      {/* Top Banner Action Bar */}
      <motion.div variants={cardItemVariants} className="flex items-center justify-between py-1">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onRetake}
          className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Retake Builder</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleCopySummary}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-mono">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Summary</span>
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Header: “[First Name]’s CEO LOO Opportunity Blueprint” */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-gradient-to-b from-[#141926] to-[#0E121D] border border-slate-800 p-5 relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              CONFIRMED EXECUTION PROFILE
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800 text-emerald-300">
              {blueprint.matchScore}% Match
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            {firstName}’s CEO LOO Opportunity Blueprint
          </h1>

          <p className="text-xs text-slate-300 font-medium leading-relaxed">
            {blueprint.summaryHeadline}
          </p>
        </div>
      </motion.div>

      {/* 1. Builder Type & Archetype Card */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-[#10131E] border border-slate-800 p-4 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
          <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">
            Builder Type
          </span>
          <span className="text-xs font-mono text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/50 border border-emerald-900/50">
            {blueprint.builderArchetypeTag}
          </span>
        </div>

        <div className="space-y-1">
          <div className="text-lg font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{blueprint.builderType}</span>
          </div>
          <div className="text-xs text-slate-400">
            Engineered to monetize quickly without bloated software fees.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Model Format</span>
            <span className="text-white font-semibold text-xs mt-0.5 block">
              {blueprint.recommendedBusinessModel}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Revenue Velocity</span>
            <span className="text-emerald-400 font-semibold text-xs mt-0.5 block">
              {blueprint.revenueOpportunity}
            </span>
          </div>
        </div>
      </motion.div>

      {/* 2. The Core 4 Validation Pillars: WHO, WHAT, WHY, HOW */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-[#10131E] border border-slate-800 p-4 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Core Validation Pillars
          </span>
          <span className="text-[11px] font-mono text-slate-500">Economic Logic</span>
        </div>

        <div className="space-y-2.5 text-xs">
          {/* WHO */}
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-[11px] font-bold">
              <span className="w-4 h-4 rounded bg-emerald-500/20 flex items-center justify-center text-[10px]">
                1
              </span>
              <span>WHO BUYS IT (Ideal Customer)</span>
            </div>
            <p className="text-slate-200 leading-relaxed pl-6">{blueprint.targetCustomer}</p>
          </div>

          {/* WHAT */}
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-teal-400 font-mono text-[11px] font-bold">
              <span className="w-4 h-4 rounded bg-teal-500/20 flex items-center justify-center text-[10px]">
                2
              </span>
              <span>WHAT PROBLEM IT SOLVES (Painful Friction)</span>
            </div>
            <p className="text-slate-200 leading-relaxed pl-6">{blueprint.painfulProblem}</p>
          </div>

          {/* WHY */}
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-[11px] font-bold">
              <span className="w-4 h-4 rounded bg-cyan-500/20 flex items-center justify-center text-[10px]">
                3
              </span>
              <span>WHY THEY WOULD PAY (Mathematical ROI)</span>
            </div>
            <p className="text-slate-200 leading-relaxed pl-6">{blueprint.whyTheyPay}</p>
          </div>

          {/* HOW */}
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-[11px] font-bold">
              <span className="w-4 h-4 rounded bg-amber-500/20 flex items-center justify-center text-[10px]">
                4
              </span>
              <span>HOW TO REACH THEM (Organic Acquisition)</span>
            </div>
            <p className="text-slate-200 leading-relaxed pl-6">{blueprint.howToReachThem}</p>
          </div>
        </div>
      </motion.div>

      {/* 3. Core Offer & Starter Pricing */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-[#10131E] border border-slate-800 p-4 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              The Offer & Starter Pricing
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400">High Margin</span>
        </div>

        <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-950/30 to-teal-950/20 border border-emerald-800/40">
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">
            Core Package Name
          </span>
          <div className="text-sm font-bold text-white mt-0.5">{blueprint.coreOffer}</div>
          <div className="text-[11px] text-slate-400 mt-1">{blueprint.revenueModel}</div>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-3 gap-2 text-left">
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Entry / Pilot</span>
            <div className="text-xs font-bold text-emerald-400 mt-1 leading-snug">
              {blueprint.starterPricing.entryPrice}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Monthly Retainer</span>
            <div className="text-xs font-bold text-white mt-1 leading-snug">
              {blueprint.starterPricing.recurringOrRetainer}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Scaling Tier</span>
            <div className="text-xs font-bold text-teal-300 mt-1 leading-snug">
              {blueprint.starterPricing.growthTier}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 4. Recommended AI & Software Tool Stack */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-[#10131E] border border-slate-800 p-4 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              Recommended AI Stack
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500">Low Overhead</span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {blueprint.aiSoftwareStack.map((item, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-0.5">
                <div className="font-semibold text-white tracking-tight flex items-center gap-1.5">
                  <span>{item.tool}</span>
                </div>
                <div className="text-[11px] text-slate-400">{item.role}</div>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-emerald-300 shrink-0 border border-slate-700">
                {item.cost}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 5. Customer Acquisition Strategy & Pitch Script */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-[#10131E] border border-slate-800 p-4 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              First Customer Strategy
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 font-medium">Zero Ad Spend</span>
        </div>

        <div className="text-xs text-slate-300">
          <span className="font-mono text-slate-400 text-[10px] uppercase block">Primary Acquisition Channel</span>
          <span className="font-semibold text-white text-sm mt-0.5 block">
            {blueprint.customerAcquisitionStrategy.primaryChannel}
          </span>
        </div>

        <div className="space-y-1.5 text-xs">
          {blueprint.customerAcquisitionStrategy.keyTactics.map((tactic, idx) => (
            <div key={idx} className="flex items-start gap-2 text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
              <span className="leading-snug">{tactic}</span>
            </div>
          ))}
        </div>

        {/* Cold DM / Pitch Script */}
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 mt-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <MessageSquareQuote className="w-3 h-3 text-emerald-400" />
              PROVEN VALUE-FIRST DM SCRIPT
            </span>
            <span className="text-emerald-400">Tap to Copy</span>
          </div>
          <p
            onClick={() => {
              navigator.clipboard.writeText(blueprint.customerAcquisitionStrategy.quickColdPitchSnippet);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="text-xs text-slate-200 italic leading-relaxed cursor-pointer hover:text-white transition-colors bg-slate-900/60 p-2 rounded-lg border border-slate-800/70"
          >
            "{blueprint.customerAcquisitionStrategy.quickColdPitchSnippet}"
          </p>
        </div>
      </motion.div>

      {/* 6. First $1,000 Roadmap */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-[#10131E] border border-slate-800 p-4 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              First $1,000 Roadmap
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400">Step-by-Step</span>
        </div>

        <div className="space-y-2.5">
          {blueprint.first1000Roadmap.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-start gap-3 text-xs"
            >
              <div className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 font-mono font-bold flex items-center justify-center shrink-0 text-[11px] mt-0.5 border border-emerald-500/30">
                0{idx + 1}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white tracking-tight">{item.milestone}</span>
                  <span className="text-[10px] font-mono text-emerald-400 px-1.5 py-0.2 rounded bg-emerald-950/60 border border-emerald-900/50">
                    {item.targetDays}
                  </span>
                </div>
                <div className="text-slate-300 leading-relaxed">{item.action}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 7. 7-Day Launch Plan Card (Interactive Day 1 to Day 7) */}
      <motion.div variants={cardItemVariants}>
        <SevenDayPlanCard missions={blueprint.sevenDayMission} />
      </motion.div>

      {/* 8. Biggest Risk & Mitigation */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-gradient-to-r from-rose-950/25 to-slate-900 border border-rose-900/40 p-4 space-y-2 text-xs"
      >
        <div className="flex items-center gap-2 text-rose-400 font-bold font-mono">
          <AlertTriangle className="w-4 h-4" />
          <span>BIGGEST RISK & MITIGATION</span>
        </div>
        <p className="text-rose-200/90 font-medium">{blueprint.biggestRisk.risk}</p>
        <div className="p-2.5 rounded-xl bg-black/40 border border-rose-900/30 text-slate-300 leading-relaxed">
          <span className="font-mono text-[10px] uppercase text-emerald-400 block mb-0.5">How to bypass:</span>
          {blueprint.biggestRisk.mitigation}
        </div>
      </motion.div>

      {/* 9. Recommended Next Skill */}
      <motion.div
        variants={cardItemVariants}
        className="rounded-2xl bg-[#10131E] border border-slate-800 p-4 space-y-2 text-xs"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="flex items-center gap-2 text-slate-300 font-bold font-mono text-xs uppercase">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Recommended Next Skill to Learn</span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400">High ROI</span>
        </div>

        <div className="space-y-1">
          <div className="font-bold text-white text-sm">{blueprint.recommendedNextSkill.skill}</div>
          <p className="text-slate-300 leading-relaxed">{blueprint.recommendedNextSkill.why}</p>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 text-[11px]">
          <span className="text-emerald-400 font-mono font-medium block mb-0.5">Where to start:</span>
          {blueprint.recommendedNextSkill.howToLearn}
        </div>
      </motion.div>

      {/* 10. Bottom Conversion CTA Section */}
      <motion.div variants={cardItemVariants}>
        <ConversionCtaSection
          config={config}
          onUpdateConfig={onUpdateConfig}
          leadRecordId={leadRecordId}
          isAdmin={isAdmin}
        />
      </motion.div>

      {/* Footer Branding */}
      <motion.div variants={cardItemVariants} className="pt-4 text-center text-xs text-slate-500 space-y-1">
        <div>CEO LOO Opportunity Builder • v2.4</div>
        <div className="text-[11px] text-slate-600">
          Built for Instagram Creators & Digital Founders
        </div>
      </motion.div>
    </motion.div>
  );
};
