import React, { useState } from 'react';
import { Lock, Sparkles, ArrowRight, Shield, CheckCircle2, User, Mail, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { QuestionnaireData } from '../types';

interface LeadGateModalProps {
  questionnaire: QuestionnaireData;
  onSubmit: (firstName: string, email: string) => Promise<void>;
  isGenerating: boolean;
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const LeadGateModal: React.FC<LeadGateModalProps> = ({
  questionnaire,
  onSubmit,
  isGenerating,
}) => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = firstName.trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      setError('Please enter your first name.');
      return;
    }

    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      setError('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }

    try {
      await onSubmit(cleanName, cleanEmail);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -16, transition: { duration: 0.22 } }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-md mx-auto px-4 pt-6 pb-20 flex flex-col items-center"
    >
      {/* Visual Ready Status Badge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-teal-400/20 border border-emerald-500/40 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/10"
      >
        <Lock className="w-8 h-8 text-emerald-400" />
      </motion.div>

      {/* Main Headline as strictly requested */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="text-center space-y-2 mb-6"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
          Calculation Complete
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Your Blueprint Is Ready.
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xs mx-auto">
          We analyzed your skills, target income of ${questionnaire.monthlyIncomeGoal.toLocaleString()}/mo,
          and time commitment to architect your customized launch plan.
        </p>
      </motion.div>

      {/* Blueprint Preview Locked Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.15 }}
        className="w-full rounded-2xl bg-[#11141F] border border-slate-800 p-4 mb-6 relative overflow-hidden"
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800/80">
            <span className="text-slate-400 font-mono text-[11px]">GENERATED BLUEPRINT</span>
            <span className="text-emerald-400 font-mono font-bold text-[11px] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Calculated
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between py-1 px-2.5 rounded-lg bg-slate-900/80 border border-slate-800/60 text-xs">
              <span className="text-slate-400">Builder Archetype:</span>
              <span className="text-emerald-300 font-medium">Locked • Tailored to Skills</span>
            </div>
            <div className="flex items-center justify-between py-1 px-2.5 rounded-lg bg-slate-900/80 border border-slate-800/60 text-xs">
              <span className="text-slate-400">Target Offer & Price:</span>
              <span className="text-emerald-300 font-medium">Locked • Starter Pricing Ready</span>
            </div>
            <div className="flex items-center justify-between py-1 px-2.5 rounded-lg bg-slate-900/80 border border-slate-800/60 text-xs">
              <span className="text-slate-400">7-Day Launch Mission:</span>
              <span className="text-emerald-300 font-medium">Locked • Day 1-7 Checklist Ready</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lead Capture Form */}
      <motion.form
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="w-full space-y-4"
      >
        {error && (
          <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/80 text-rose-300 text-xs text-center font-medium">
            {error}
          </div>
        )}

        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold text-slate-300 block">First Name</label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              disabled={isGenerating}
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Jordan"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#111420] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold text-slate-300 block">Best Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              disabled={isGenerating}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@email.com"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#111420] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
            />
          </div>
          <span className="text-[11px] text-slate-500 block pt-0.5">
            Where should we send your report copy?
          </span>
        </div>

        {/* CTA Button: “Unlock My Blueprint” */}
        <button
          type="submit"
          disabled={isGenerating}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 active:scale-[0.98] text-black font-extrabold text-base shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Synthesizing Blueprint...</span>
            </>
          ) : (
            <>
              <span>Unlock My Blueprint</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>No account or password required. Immediate access.</span>
        </div>
      </motion.form>
    </motion.div>
  );
};
