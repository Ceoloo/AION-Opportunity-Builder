import React from 'react';
import { QuestionDefinition } from '../data/questions';
import { IconHelper } from './IconHelper';
import { ChevronLeft, ArrowRight, Check, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ColorThemeStyle {
  borderSelected: string;
  borderDefault: string;
  bgSelected: string;
  shadowSelected: string;
  ring: string;
  badgePill: string;
  iconBoxDefault: string;
  iconBoxSelected: string;
  checkBg: string;
  activeText: string;
  activeTag: string;
}

const SKILL_COLOR_THEMES: Record<string, ColorThemeStyle> = {
  cyan: {
    borderSelected: 'border-cyan-400',
    borderDefault: 'border-slate-800/80 hover:border-cyan-500/40',
    bgSelected: 'bg-gradient-to-br from-cyan-950/70 via-[#0c1622] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(6,182,212,0.25)]',
    ring: 'ring-1 ring-cyan-400/70',
    badgePill: 'bg-cyan-950/90 text-cyan-300 border-cyan-800/70',
    iconBoxDefault: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    iconBoxSelected: 'bg-cyan-400 text-black border-cyan-300 shadow-[0_0_10px_#22d3ee]',
    checkBg: 'bg-cyan-400 text-black',
    activeText: 'text-cyan-200',
    activeTag: 'bg-cyan-950/80 text-cyan-300 border-cyan-700/60',
  },
  purple: {
    borderSelected: 'border-violet-400',
    borderDefault: 'border-slate-800/80 hover:border-violet-500/40',
    bgSelected: 'bg-gradient-to-br from-violet-950/70 via-[#130f24] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(139,92,246,0.25)]',
    ring: 'ring-1 ring-violet-400/70',
    badgePill: 'bg-violet-950/90 text-violet-300 border-violet-800/70',
    iconBoxDefault: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    iconBoxSelected: 'bg-violet-400 text-black border-violet-300 shadow-[0_0_10px_#a78bfa]',
    checkBg: 'bg-violet-400 text-black',
    activeText: 'text-violet-200',
    activeTag: 'bg-violet-950/80 text-violet-300 border-violet-700/60',
  },
  pink: {
    borderSelected: 'border-fuchsia-400',
    borderDefault: 'border-slate-800/80 hover:border-fuchsia-500/40',
    bgSelected: 'bg-gradient-to-br from-fuchsia-950/70 via-[#1f0d22] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(217,70,239,0.25)]',
    ring: 'ring-1 ring-fuchsia-400/70',
    badgePill: 'bg-fuchsia-950/90 text-fuchsia-300 border-fuchsia-800/70',
    iconBoxDefault: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20',
    iconBoxSelected: 'bg-fuchsia-400 text-black border-fuchsia-300 shadow-[0_0_10px_#f472b6]',
    checkBg: 'bg-fuchsia-400 text-black',
    activeText: 'text-fuchsia-200',
    activeTag: 'bg-fuchsia-950/80 text-fuchsia-300 border-fuchsia-700/60',
  },
  emerald: {
    borderSelected: 'border-emerald-400',
    borderDefault: 'border-slate-800/80 hover:border-emerald-500/40',
    bgSelected: 'bg-gradient-to-br from-emerald-950/70 via-[#0a1816] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(16,185,129,0.25)]',
    ring: 'ring-1 ring-emerald-400/70',
    badgePill: 'bg-emerald-950/90 text-emerald-300 border-emerald-800/70',
    iconBoxDefault: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    iconBoxSelected: 'bg-emerald-400 text-black border-emerald-300 shadow-[0_0_10px_#34d399]',
    checkBg: 'bg-emerald-400 text-black',
    activeText: 'text-emerald-200',
    activeTag: 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60',
  },
  amber: {
    borderSelected: 'border-amber-400',
    borderDefault: 'border-slate-800/80 hover:border-amber-500/40',
    bgSelected: 'bg-gradient-to-br from-amber-950/70 via-[#22160a] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(245,158,11,0.25)]',
    ring: 'ring-1 ring-amber-400/70',
    badgePill: 'bg-amber-950/90 text-amber-300 border-amber-800/70',
    iconBoxDefault: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    iconBoxSelected: 'bg-amber-400 text-black border-amber-300 shadow-[0_0_10px_#fbbf24]',
    checkBg: 'bg-amber-400 text-black',
    activeText: 'text-amber-200',
    activeTag: 'bg-amber-950/80 text-amber-300 border-amber-700/60',
  },
  lime: {
    borderSelected: 'border-lime-400',
    borderDefault: 'border-slate-800/80 hover:border-lime-500/40',
    bgSelected: 'bg-gradient-to-br from-lime-950/70 via-[#15220c] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(132,204,22,0.25)]',
    ring: 'ring-1 ring-lime-400/70',
    badgePill: 'bg-lime-950/90 text-lime-300 border-lime-800/70',
    iconBoxDefault: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
    iconBoxSelected: 'bg-lime-400 text-black border-lime-300 shadow-[0_0_10px_#a3e635]',
    checkBg: 'bg-lime-400 text-black',
    activeText: 'text-lime-200',
    activeTag: 'bg-lime-950/80 text-lime-300 border-lime-700/60',
  },
  indigo: {
    borderSelected: 'border-indigo-400',
    borderDefault: 'border-slate-800/80 hover:border-indigo-500/40',
    bgSelected: 'bg-gradient-to-br from-indigo-950/70 via-[#101227] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(99,102,241,0.25)]',
    ring: 'ring-1 ring-indigo-400/70',
    badgePill: 'bg-indigo-950/90 text-indigo-300 border-indigo-800/70',
    iconBoxDefault: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    iconBoxSelected: 'bg-indigo-400 text-black border-indigo-300 shadow-[0_0_10px_#818cf8]',
    checkBg: 'bg-indigo-400 text-black',
    activeText: 'text-indigo-200',
    activeTag: 'bg-indigo-950/80 text-indigo-300 border-indigo-700/60',
  },
  rose: {
    borderSelected: 'border-rose-400',
    borderDefault: 'border-slate-800/80 hover:border-rose-500/40',
    bgSelected: 'bg-gradient-to-br from-rose-950/70 via-[#230c14] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(244,63,94,0.25)]',
    ring: 'ring-1 ring-rose-400/70',
    badgePill: 'bg-rose-950/90 text-rose-300 border-rose-800/70',
    iconBoxDefault: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    iconBoxSelected: 'bg-rose-400 text-black border-rose-300 shadow-[0_0_10px_#fb7185]',
    checkBg: 'bg-rose-400 text-black',
    activeText: 'text-rose-200',
    activeTag: 'bg-rose-950/80 text-rose-300 border-rose-700/60',
  },
  sky: {
    borderSelected: 'border-sky-400',
    borderDefault: 'border-slate-800/80 hover:border-sky-500/40',
    bgSelected: 'bg-gradient-to-br from-sky-950/70 via-[#0d1a29] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(56,189,248,0.25)]',
    ring: 'ring-1 ring-sky-400/70',
    badgePill: 'bg-sky-950/90 text-sky-300 border-sky-800/70',
    iconBoxDefault: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    iconBoxSelected: 'bg-sky-400 text-black border-sky-300 shadow-[0_0_10px_#38bdf8]',
    checkBg: 'bg-sky-400 text-black',
    activeText: 'text-sky-200',
    activeTag: 'bg-sky-950/80 text-sky-300 border-sky-700/60',
  },
  orange: {
    borderSelected: 'border-orange-400',
    borderDefault: 'border-slate-800/80 hover:border-orange-500/40',
    bgSelected: 'bg-gradient-to-br from-orange-950/70 via-[#231209] to-slate-900',
    shadowSelected: 'shadow-[0_0_20px_rgba(249,115,22,0.25)]',
    ring: 'ring-1 ring-orange-400/70',
    badgePill: 'bg-orange-950/90 text-orange-300 border-orange-800/70',
    iconBoxDefault: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    iconBoxSelected: 'bg-orange-400 text-black border-orange-300 shadow-[0_0_10px_#fb923c]',
    checkBg: 'bg-orange-400 text-black',
    activeText: 'text-orange-200',
    activeTag: 'bg-orange-950/80 text-orange-300 border-orange-700/60',
  },
};

interface QuestionCardProps {
  question: QuestionDefinition;
  totalQuestions: number;
  currentValue: any;
  onChange: (value: any) => void;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  direction?: 'forward' | 'backward';
}

const slideVariants = {
  enter: (direction: 'forward' | 'backward') => ({
    x: direction === 'forward' ? 36 : -36,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      x: { type: 'spring', stiffness: 380, damping: 30 },
      opacity: { duration: 0.25 },
      filter: { duration: 0.25 },
    },
  },
  exit: (direction: 'forward' | 'backward') => ({
    x: direction === 'forward' ? -36 : 36,
    opacity: 0,
    filter: 'blur(4px)',
    transition: {
      x: { duration: 0.2, ease: 'easeIn' },
      opacity: { duration: 0.2 },
      filter: { duration: 0.2 },
    },
  }),
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  totalQuestions,
  currentValue,
  onChange,
  onNext,
  onPrev,
  isFirst,
  direction = 'forward',
}) => {
  // Validate if answer is valid to continue
  const isValid = (): boolean => {
    if (question.type === 'multi_select') {
      return Array.isArray(currentValue) && currentValue.length > 0;
    }
    if (question.type === 'slider') {
      return typeof currentValue === 'number';
    }
    return !!currentValue;
  };

  const progressPercent = Math.round((question.number / totalQuestions) * 100);
  const remainingQuestions = Math.max(0, totalQuestions - question.number);

  const [maxWarning, setMaxWarning] = React.useState(false);
  const warningTimeoutRef = React.useRef<any>(null);

  React.useEffect(() => {
    return () => {
      if (warningTimeoutRef.current) clearTimeout(warningTimeoutRef.current);
    };
  }, []);

  const handleMultiSelectToggle = (optionId: string) => {
    const currentList: string[] = Array.isArray(currentValue) ? [...currentValue] : [];
    const index = currentList.indexOf(optionId);
    if (index >= 0) {
      currentList.splice(index, 1);
      setMaxWarning(false);
    } else {
      if (currentList.length < 3) {
        currentList.push(optionId);
      } else {
        setMaxWarning(true);
        if (warningTimeoutRef.current) clearTimeout(warningTimeoutRef.current);
        warningTimeoutRef.current = setTimeout(() => setMaxWarning(false), 2400);
        return;
      }
    }
    onChange(currentList);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.22 } }}
      className="w-full max-w-md mx-auto px-4 pt-2 pb-24 flex flex-col"
    >
      {/* Top Sticky Progress Bar & Navigation Container */}
      <div className="sticky top-[56px] z-20 -mx-4 px-4 pt-2 pb-3 mb-5 bg-[#08090E]/95 backdrop-blur-md border-b border-slate-800/80 space-y-2.5 shadow-md shadow-black/40">
        {/* Navigation row & Remaining Questions Badge */}
        <div className="flex items-center justify-between">
          {!isFirst ? (
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={onPrev}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer py-1 px-2 -ml-2 rounded-lg hover:bg-slate-800/60"
              aria-label="Previous question"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="font-medium">Back</span>
            </motion.button>
          ) : (
            <div className="text-[11px] text-slate-500 font-mono tracking-wider font-semibold">
              QUESTIONNAIRE
            </div>
          )}

          {/* Remaining Questions Pill Badge with AnimatePresence */}
          <AnimatePresence mode="wait">
            {remainingQuestions === 0 ? (
              <motion.div
                key="final-question"
                initial={{ opacity: 0, scale: 0.9, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 4 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold shadow-sm shadow-emerald-500/10"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Final question!</span>
              </motion.div>
            ) : (
              <motion.div
                key={`remaining-${remainingQuestions}`}
                initial={{ opacity: 0, scale: 0.94, y: -3 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 3 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 shadow-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-emerald-400 font-bold">{remainingQuestions}</span>
                <span className="text-slate-400">
                  {remainingQuestions === 1 ? 'question remaining' : 'questions remaining'}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Smooth Animated Progress Bar Track */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-400 font-medium">
              Step <strong className="text-white font-semibold">{question.number}</strong> of{' '}
              <span className="text-slate-400">{totalQuestions}</span>
            </span>
            <span className="text-emerald-400 font-semibold">{progressPercent}%</span>
          </div>

          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden p-[1px] border border-slate-800/90 relative shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 rounded-full relative"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            >
              {/* Glowing pulse on active leading edge */}
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-0 top-0 bottom-0 w-2.5 rounded-full bg-white shadow-[0_0_8px_#34d399]"
              />
            </motion.div>
          </div>

          {/* Segmented Step Dots (indicating completed, current, and remaining) */}
          <div className="grid grid-cols-9 gap-1 pt-0.5" aria-label="Question steps indicator">
            {Array.from({ length: totalQuestions }).map((_, idx) => {
              const isPast = idx + 1 < question.number;
              const isCurrent = idx + 1 === question.number;
              return (
                <div
                  key={idx}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    isPast
                      ? 'bg-emerald-500/90'
                      : isCurrent
                      ? 'bg-teal-300 shadow-[0_0_6px_rgba(45,212,191,0.8)] scale-y-125'
                      : 'bg-slate-800'
                  }`}
                  title={`Step ${idx + 1}: ${
                    isPast ? 'Completed' : isCurrent ? 'Current' : 'Remaining'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Question Content Container */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={question.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="flex-1 flex flex-col"
        >
          {/* Question Header */}
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
              {question.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
              {question.subtitle}
            </p>
            {question.helpText && (
              <motion.span
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="inline-block mt-2 text-[11px] font-mono text-emerald-400/90 bg-emerald-950/40 border border-emerald-900/60 px-2 py-0.5 rounded"
              >
                {question.helpText}
              </motion.span>
            )}
          </div>

          {/* Question Body Controls */}
          <div className="flex-1 space-y-3">
            {/* Type 1: Multi-Select Colorful Badges & Tags (Premium Gen Z Aesthetic) */}
            {question.type === 'multi_select' && question.options && (
              <div className="space-y-3.5">
                {/* Visual Selection Tracker Bar */}
                <div className="flex items-center justify-between px-1 py-1">
                  <div className="flex items-center gap-1.5 text-slate-300 font-mono text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>STRENGTH SLOTS</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5" aria-label="Selected skills slots">
                      {[0, 1, 2].map((slotIdx) => {
                        const isFilled =
                          Array.isArray(currentValue) && currentValue.length > slotIdx;
                        return (
                          <div
                            key={slotIdx}
                            className={`w-6 h-1.5 rounded-full transition-all duration-300 ${
                              isFilled
                                ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                                : 'bg-slate-800/90 border border-slate-700/60'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <span className="text-xs font-mono font-semibold text-emerald-400">
                      {Array.isArray(currentValue) ? currentValue.length : 0}/3
                    </span>
                  </div>
                </div>

                {/* Max Warning Pill */}
                <AnimatePresence>
                  {maxWarning && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -6, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-3 py-2 rounded-xl bg-amber-950/70 border border-amber-500/50 text-amber-200 text-xs font-mono flex items-center gap-2 shadow-sm"
                    >
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Maximum 3 strengths selected. Tap any active badge to swap.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Badges / Tags Responsive Grid */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {question.options.map((opt, idx) => {
                    const isSelected =
                      Array.isArray(currentValue) && currentValue.includes(opt.id);
                    const theme =
                      (opt.colorTheme && SKILL_COLOR_THEMES[opt.colorTheme]) ||
                      SKILL_COLOR_THEMES.emerald;

                    return (
                      <motion.button
                        key={opt.id}
                        type="button"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.22, delay: idx * 0.03 }}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleMultiSelectToggle(opt.id)}
                        className={`relative w-full text-left p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 flex flex-col justify-between cursor-pointer select-none group min-h-[118px] ${
                          isSelected
                            ? `${theme.borderSelected} ${theme.bgSelected} ${theme.shadowSelected} ${theme.ring}`
                            : `bg-[#0F131E]/90 ${theme.borderDefault} hover:bg-[#141A28]`
                        }`}
                      >
                        {/* Top Row: Icon + Badge or Check */}
                        <div className="flex items-center justify-between w-full mb-2">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                              isSelected ? theme.iconBoxSelected : theme.iconBoxDefault
                            }`}
                          >
                            <IconHelper
                              name={opt.iconName}
                              className="w-4 h-4"
                            />
                          </div>

                          {isSelected ? (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className={`px-2 py-0.5 rounded-full ${theme.checkBg} flex items-center gap-1 shadow-sm`}
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                              <span className="text-[10px] font-mono font-bold uppercase tracking-tight">
                                Picked
                              </span>
                            </motion.div>
                          ) : opt.badge ? (
                            <span
                              className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border transition-colors ${theme.badgePill}`}
                            >
                              {opt.badge}
                            </span>
                          ) : null}
                        </div>

                        {/* Middle & Bottom: Skill Title + Tag Chips */}
                        <div className="space-y-1.5 flex-1 flex flex-col justify-between">
                          <h3
                            className={`text-xs sm:text-sm font-bold tracking-tight leading-tight transition-colors ${
                              isSelected ? theme.activeText : 'text-white'
                            }`}
                          >
                            {opt.label}
                          </h3>

                          {opt.tag ? (
                            <div className="pt-0.5">
                              <span
                                className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded-md border transition-all truncate max-w-full ${
                                  isSelected
                                    ? theme.activeTag
                                    : 'bg-slate-900/90 text-slate-400 border-slate-800'
                                }`}
                              >
                                {opt.tag}
                              </span>
                            </div>
                          ) : opt.description ? (
                            <p className="text-[11px] text-slate-400 line-clamp-2 leading-tight">
                              {opt.description}
                            </p>
                          ) : null}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Type 2: Single Select Cards */}
            {question.type === 'single_card' && question.options && (
              <div className="grid grid-cols-1 gap-2.5">
                {question.options.map((opt, idx) => {
                  const isSelected = currentValue === opt.id;
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => onChange(opt.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-950/35 border-emerald-500 shadow-md shadow-emerald-950/40 ring-1 ring-emerald-500/50'
                          : 'bg-[#11141E]/90 border-slate-800/90 hover:border-slate-700 hover:bg-[#151926]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isSelected
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : 'bg-slate-800/80 text-slate-400 border border-slate-700/60'
                          }`}
                        >
                          <IconHelper name={opt.iconName} className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-white tracking-tight">
                              {opt.label}
                            </span>
                            {opt.badge && (
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                                  isSelected
                                    ? 'bg-emerald-500 text-black font-bold'
                                    : 'bg-slate-800 text-slate-300 border border-slate-700'
                                }`}
                              >
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.description && (
                            <div className="text-xs text-slate-400 mt-1 leading-relaxed">
                              {opt.description}
                            </div>
                          )}
                        </div>
                      </div>

                      <div
                        className={`w-4 h-4 rounded-full border shrink-0 mt-1 flex items-center justify-center transition-colors ${
                          isSelected ? 'border-emerald-400 bg-emerald-500' : 'border-slate-700'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* Type 3: Sliders */}
            {question.type === 'slider' && question.sliderConfig && (
              <div className="space-y-6 pt-2">
                {/* Value Display Box */}
                <motion.div
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="p-5 rounded-2xl bg-gradient-to-b from-[#121624] to-[#0E111A] border border-slate-800 text-center space-y-2 shadow-lg"
                >
                  <span className="text-xs uppercase font-mono tracking-widest text-slate-400">
                    Selected Target
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-transparent bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text">
                    {question.sliderConfig.format(currentValue || question.sliderConfig.defaultValue)}
                  </div>

                  {/* Dynamic feedback labels */}
                  {(() => {
                    const info = question.sliderConfig.descriptionMap(
                      currentValue || question.sliderConfig.defaultValue
                    );
                    return (
                      <div className="pt-2 border-t border-slate-800/80 mt-2">
                        <div className="text-xs font-semibold text-white">{info.label}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{info.sub}</div>
                      </div>
                    );
                  })()}
                </motion.div>

                {/* Range Input Slider */}
                <div className="space-y-3 px-1">
                  <input
                    type="range"
                    min={question.sliderConfig.min}
                    max={question.sliderConfig.max}
                    step={question.sliderConfig.step}
                    value={currentValue ?? question.sliderConfig.defaultValue}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-500">
                    <span>{question.sliderConfig.format(question.sliderConfig.min)}</span>
                    <span>{question.sliderConfig.format(question.sliderConfig.max)}</span>
                  </div>
                </div>

                {/* Quick Preset Buttons for rapid selection */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {question.id === 'monthlyIncomeGoal' && (
                    <>
                      {[1000, 3000, 5000, 10000].map((preset) => (
                        <motion.button
                          key={preset}
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => onChange(preset)}
                          className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium border transition-colors ${
                            currentValue === preset
                              ? 'bg-emerald-500 text-black border-emerald-400 font-bold'
                              : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          ${preset >= 1000 ? `${preset / 1000}k` : preset}
                        </motion.button>
                      ))}
                    </>
                  )}

                  {question.id === 'hoursPerWeek' && (
                    <>
                      {[10, 15, 25, 40].map((hrs) => (
                        <motion.button
                          key={hrs}
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => onChange(hrs)}
                          className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium border transition-colors ${
                            currentValue === hrs
                              ? 'bg-emerald-500 text-black border-emerald-400 font-bold'
                              : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {hrs}h/wk
                        </motion.button>
                      ))}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Floating or Fixed Bottom Continue Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#08090E] via-[#08090E]/95 to-transparent z-30">
        <div className="max-w-md mx-auto">
          <motion.button
            type="button"
            disabled={!isValid()}
            whileTap={isValid() ? { scale: 0.98 } : undefined}
            onClick={onNext}
            className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isValid()
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black shadow-lg shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/60'
            }`}
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
