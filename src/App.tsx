/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { QuestionnaireData, BlueprintData, LeadData, AppConfig } from './types';
import { QUESTIONS } from './data/questions';
import { Header } from './components/Header';
import { LandingView } from './components/LandingView';
import { QuestionCard } from './components/QuestionCard';
import { LeadGateModal } from './components/LeadGateModal';
import { BlueprintReport } from './components/BlueprintReport';
import { AnalyticsDrawer } from './components/AnalyticsDrawer';
import { SettingsModal } from './components/SettingsModal';
import { analytics } from './utils/analytics';
import { generateSmartBlueprint } from './utils/blueprintEngine';

type ScreenState = 'landing' | 'quiz' | 'lead_gate' | 'blueprint';

const checkIsAdmin = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const adminParam = params.get('admin');
    const modeParam = params.get('mode');
    const crmParam = params.get('crm');

    if (adminParam === 'true' || adminParam === '1' || modeParam === 'admin' || crmParam === 'true') {
      localStorage.setItem('ceoloo_admin_mode', 'true');
      return true;
    }
    if (adminParam === 'false' || adminParam === '0' || params.get('logout') === 'admin') {
      localStorage.removeItem('ceoloo_admin_mode');
      return false;
    }
    return localStorage.getItem('ceoloo_admin_mode') === 'true';
  } catch {
    return false;
  }
};

const DEFAULT_QUESTIONNAIRE: QuestionnaireData = {
  skills: [],
  interest: '',
  monthlyIncomeGoal: 5000,
  investmentCapital: 'lean_starter',
  hoursPerWeek: 15,
  sellingComfort: '',
  contentComfort: '',
  technicalLevel: '',
  businessModelPreference: '',
};

const DEFAULT_CONFIG: AppConfig = {
  primaryCtaText: 'Join Digital Trap Academy on Skool',
  primaryCtaUrl: 'https://l.instagram.com/?u=http%3A%2F%2Fskool.com%2Fdigital-trap-academy-4060%3Futm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3Dlink_in_bio%26fbclid%3DPAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaf4hfrSek4W34YBHjtcvsdeHJvIcRmhLv_kFkrK_J__t-spOJx79swBz_IZmA_aem_GkNujsKw4tat710kLMU1PQ&e=AUCTeoIIBZ9qARfKLpFnu9AWP-GiLWgXvyZH_Xhfl5bLjWdYGvhqCHj1V-MVyWJO6eY7kKqCN_5iXyXEBsl0FaYvgmiXVBhnl1hj0cBF0dZvow3ZVn-vz5wu7h97Gt0rC9X9SSY_EZ2g',
  secondaryCtaText: 'Direct Skool Community Access (skool.com)',
  secondaryCtaUrl: 'https://www.skool.com/digital-trap-academy-4060?utm_source=ig&utm_medium=social&utm_content=link_in_bio',
  creatorHandle: '@ceoloo',
};

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionnaire, setQuestionnaire] = useState<QuestionnaireData>(DEFAULT_QUESTIONNAIRE);
  const [lead, setLead] = useState<LeadData>({ firstName: '', email: '', createdAt: '' });
  const [blueprint, setBlueprint] = useState<BlueprintData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [analyticsCount, setAnalyticsCount] = useState(0);
  const [quizDirection, setQuizDirection] = useState<'forward' | 'backward'>('forward');
  const [latestAirtableRecordId, setLatestAirtableRecordId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => checkIsAdmin());
  const [adminToast, setAdminToast] = useState<string | null>(null);

  const handleToggleAdmin = () => {
    setIsAdmin((prev) => {
      const next = !prev;
      try {
        if (next) {
          localStorage.setItem('ceoloo_admin_mode', 'true');
        } else {
          localStorage.removeItem('ceoloo_admin_mode');
          setIsAnalyticsOpen(false);
          setIsSettingsOpen(false);
        }
      } catch {}
      setAdminToast(next ? 'Admin Mode Unlocked: CRM & Monitor Active' : 'Admin Mode Locked: Public Viewer View');
      setTimeout(() => setAdminToast(null), 3000);
      return next;
    });
  };

  const handleExitAdmin = () => {
    try {
      localStorage.removeItem('ceoloo_admin_mode');
    } catch {}
    setIsAdmin(false);
    setIsAnalyticsOpen(false);
    setIsSettingsOpen(false);
    setAdminToast('Viewing as regular visitor');
    setTimeout(() => setAdminToast(null), 2500);
  };

  // Keyboard shortcut listener for creator: Ctrl+Shift+A or Cmd+Shift+A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        handleToggleAdmin();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Initialize and track initial landing view
  useEffect(() => {
    analytics.track('landing_view', { source: 'instagram_mobile' });

    // Fetch server config if available
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.primaryCtaText) {
          setConfig((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {
        // Fallback to defaults if server endpoint not yet ready
      });

    // Subscribe to analytics for badge counter
    const unsubscribe = analytics.subscribe(() => {
      setAnalyticsCount(analytics.getEvents().length);
    });
    setAnalyticsCount(analytics.getEvents().length);

    return () => unsubscribe();
  }, []);

  // Handlers for questionnaire
  const handleStartQuiz = () => {
    analytics.track('quiz_started', { timestamp: new Date().toISOString() });
    setQuizDirection('forward');
    setScreen('quiz');
    setCurrentQuestionIndex(0);
  };

  const handleQuestionChange = (field: keyof QuestionnaireData, value: any) => {
    setQuestionnaire((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  const handleNextQuestion = () => {
    setQuizDirection('forward');
    analytics.track('question_completed', {
      questionNumber: currentQuestion.number,
      questionId: currentQuestion.id,
      answer: questionnaire[currentQuestion.id as keyof QuestionnaireData],
    });

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Completed all 9 questions
      analytics.track('quiz_completed', {
        summary: questionnaire,
      });
      setScreen('lead_gate');
    }
  };

  const handlePrevQuestion = () => {
    setQuizDirection('backward');
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else {
      setScreen('landing');
    }
  };

  // Lead submission & Blueprint synthesis
  const handleLeadSubmit = async (firstName: string, email: string) => {
    setIsGenerating(true);
    const newLead: LeadData = {
      firstName,
      email,
      createdAt: new Date().toISOString(),
    };
    setLead(newLead);

    analytics.track('lead_submitted', {
      firstName,
      emailDomain: email.split('@')[1] || '',
    });

    try {
      // Call server backend for Gemini synthesis
      const response = await fetch('/api/generate-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionnaire,
          lead: newLead,
        }),
      });

      const data = await response.json();

      let finalBlueprint: BlueprintData;
      if (data?.blueprint && data.blueprint.recommendedBusinessModel) {
        finalBlueprint = data.blueprint;
      } else {
        // High quality fallback based directly on questionnaire
        finalBlueprint = generateSmartBlueprint(questionnaire, firstName);
      }

      setBlueprint(finalBlueprint);

      // Record lead in backend store and automatically sync to Airtable
      fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          email,
          questionnaireSummary: questionnaire,
          blueprintSummary: finalBlueprint.recommendedBusinessModel,
          builderType: finalBlueprint.builderType,
          fullBlueprint: finalBlueprint,
        }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data?.airtable?.recordId) {
            setLatestAirtableRecordId(data.airtable.recordId);
          }
        })
        .catch((leadErr) => {
          console.warn('Backend lead capture notice:', leadErr);
        });

      analytics.track('blueprint_generated', {
        builderType: finalBlueprint.builderType,
        model: finalBlueprint.recommendedBusinessModel,
        incomeGoal: questionnaire.monthlyIncomeGoal,
      });

      setScreen('blueprint');
    } catch (err) {
      console.error('Generation error, using robust fallback:', err);
      const fallback = generateSmartBlueprint(questionnaire, firstName);
      setBlueprint(fallback);

      // Also record lead for fallback generation
      fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          email,
          questionnaireSummary: questionnaire,
          blueprintSummary: fallback.recommendedBusinessModel,
          builderType: fallback.builderType,
          fullBlueprint: fallback,
        }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data?.airtable?.recordId) {
            setLatestAirtableRecordId(data.airtable.recordId);
          }
        })
        .catch(() => {});

      analytics.track('blueprint_generated', {
        builderType: fallback.builderType,
        model: fallback.recommendedBusinessModel,
        incomeGoal: questionnaire.monthlyIncomeGoal,
        fallback: true,
      });
      setScreen('blueprint');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRetake = () => {
    setScreen('landing');
    setCurrentQuestionIndex(0);
  };

  const handleUpdateConfig = async (newConfig: Partial<AppConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }));
    try {
      await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig),
      });
    } catch {
      // local state still updated
    }
  };

  return (
    <div className="min-h-screen bg-[#07080D] text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-black">
      {/* Top Fixed Header */}
      <Header
        onOpenSettings={isAdmin ? () => setIsSettingsOpen(true) : undefined}
        onOpenAnalytics={isAdmin ? () => setIsAnalyticsOpen(true) : undefined}
        analyticsCount={analyticsCount}
        currentStep={screen}
        onReset={handleRetake}
        isAdmin={isAdmin}
        onToggleAdmin={handleToggleAdmin}
      />

      {/* Main Responsive View Container */}
      <main className="flex-1 w-full flex flex-col items-center justify-start relative">
        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <LandingView key="screen-landing" onStartQuiz={handleStartQuiz} />
          )}

          {screen === 'quiz' && currentQuestion && (
            <QuestionCard
              key="screen-quiz"
              question={currentQuestion}
              totalQuestions={QUESTIONS.length}
              currentValue={questionnaire[currentQuestion.id as keyof QuestionnaireData]}
              onChange={(val) => handleQuestionChange(currentQuestion.id as keyof QuestionnaireData, val)}
              onNext={handleNextQuestion}
              onPrev={handlePrevQuestion}
              isFirst={currentQuestionIndex === 0}
              direction={quizDirection}
            />
          )}

          {screen === 'lead_gate' && (
            <LeadGateModal
              key="screen-lead-gate"
              questionnaire={questionnaire}
              onSubmit={handleLeadSubmit}
              isGenerating={isGenerating}
            />
          )}

          {screen === 'blueprint' && blueprint && (
            <BlueprintReport
              key="screen-blueprint"
              blueprint={blueprint}
              firstName={lead.firstName || 'Founder'}
              config={config}
              onUpdateConfig={handleUpdateConfig}
              onRetake={handleRetake}
              leadRecordId={latestAirtableRecordId}
              isAdmin={isAdmin}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Analytics Live Drawer (Backend & CRM Monitor - Admin Only) */}
      <AnalyticsDrawer
        isOpen={isAdmin && isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        onExitAdmin={handleExitAdmin}
      />

      {/* Settings Modal (Admin Only) */}
      {isAdmin && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          config={config}
          onSave={handleUpdateConfig}
        />
      )}

      {/* Discreet Admin Mode Toast Notification */}
      {adminToast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-3.5 py-2 rounded-xl bg-slate-900/95 border border-slate-700 text-xs font-mono text-slate-200 shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{adminToast}</span>
        </div>
      )}
    </div>
  );
}
