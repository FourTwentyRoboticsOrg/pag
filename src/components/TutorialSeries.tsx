import React, { useState } from 'react';
import {
  BookOpen,
  Wrench,
  CheckCircle2,
  Cpu,
  Mail,
  Sparkles,
  ArrowRight,
  Video,
  AlertCircle,
  HelpCircle,
  Clock,
  DollarSign,
  Layers,
  ShieldCheck,
  Compass,
  FileText,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { BEGINNER_TUTORIAL_COMPONENTS, BEGINNER_TUTORIAL_MODULES } from '../data/tutorialSeriesData';
import { TutorialModule, TutorialStep, TutorialComponentItem } from '../types';
import { BrandLogo } from './BrandLogo';

interface TutorialSeriesProps {
  onOpenGmailGuide: (subject: string, body: string) => void;
  onOpenInStudio: (prompt: string) => void;
  onNavigateToDonation: () => void;
}

export const TutorialSeries: React.FC<TutorialSeriesProps> = ({
  onOpenGmailGuide,
  onOpenInStudio,
  onNavigateToDonation,
}) => {
  const [activeTab, setActiveTab] = useState<'modules' | 'bom'>('modules');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(BEGINNER_TUTORIAL_MODULES[0].id);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const selectedModule =
    BEGINNER_TUTORIAL_MODULES.find((m) => m.id === selectedModuleId) ||
    BEGINNER_TUTORIAL_MODULES[0];

  const toggleStepCompletion = (moduleNumber: number, stepNumber: number) => {
    const key = `mod${moduleNumber}-step${stepNumber}`;
    setCompletedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isStepCompleted = (moduleNumber: number, stepNumber: number) => {
    const key = `mod${moduleNumber}-step${stepNumber}`;
    return !!completedSteps[key];
  };

  const calculateTotalProgress = () => {
    let total = 0;
    let completed = 0;
    BEGINNER_TUTORIAL_MODULES.forEach((mod) => {
      mod.steps.forEach((step) => {
        total += 1;
        if (isStepCompleted(mod.moduleNumber, step.stepNumber)) {
          completed += 1;
        }
      });
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const handleEmailTutorial = () => {
    const subject = `[420 Robotics] Zero-to-Robot Tutorial Series: ${selectedModule.title}`;
    const stepsText = selectedModule.steps
      .map(
        (s) =>
          `Step ${s.stepNumber}: ${s.title} (${s.duration})\n` +
          `Objective: ${s.objective}\n` +
          `Tools Needed: ${s.toolsNeeded.join(', ')}\n` +
          `Instructions:\n${s.instructions.map((ins, i) => `  ${i + 1}. ${ins}`).join('\n')}\n` +
          `Pro Tip: ${s.proTip}\n`
      )
      .join('\n---\n\n');

    const body =
      `Hi!\n\nHere is your step-by-step guide for Module ${selectedModule.moduleNumber}: ${selectedModule.title} (${selectedModule.subtitle}).\n\n` +
      `Estimated Time: ${selectedModule.estimatedTime}\nCost Category: ${selectedModule.costCategory}\n\n` +
      `Overview:\n${selectedModule.overview}\n\n` +
      `=========================\n` +
      `STEP-BY-STEP INSTRUCTIONS\n` +
      `=========================\n\n` +
      `${stepsText}\n` +
      `Remember: Robotics belongs to everyday people. No degrees, no proprietary connectors.\n\n` +
      `Visit 420 Robotics: https://420robotics.org`;

    onOpenGmailGuide(subject, body);
  };

  const filteredComponents =
    categoryFilter === 'all'
      ? BEGINNER_TUTORIAL_COMPONENTS
      : BEGINNER_TUTORIAL_COMPONENTS.filter((c) => c.category === categoryFilter);

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* ARTISTIC FLAIR HEADER */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 sm:p-12 shadow-2xl">
          {/* Subtle Artist Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(#fbbf24 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <BrandLogo variant="amber" size="lg" showBadge={false} />
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-red-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>THE 420 ARTIST & BUILDER WORKSHOP • ZERO-TO-ROBOT</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Build Your First Autonomous AI Robot With Household Scrap
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              No soldering, no 3D printer, and no $300 proprietary kits. Using old smartphones,
              cardboard boxes, and under <span className="text-amber-400 font-bold">$10</span> in
              hobby motors, this step-by-step tutorial series empowers everyday people to assemble
              and command an AI-vision patrol rover.
            </p>

            {/* Overall Progress & Quick Action bar */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-black text-amber-400 text-sm">
                  {calculateTotalProgress()}%
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">
                    Workshop Build Progress
                  </p>
                  <p className="text-xs text-slate-300">
                    Complete steps below to earn your Open-Source Robotics Certificate
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleEmailTutorial}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-red-400" />
                  <span>Email Guide to Myself</span>
                </button>

                <button
                  onClick={() =>
                    onOpenInStudio(
                      'I am building the $19 People’s Rover from cardboard and TT motors. How should I test my L298N motor driver wiring safely?'
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-amber-600/20"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Ask AI Chief Engineer</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* WORKSHOP VIEW SWITCHER (Modules vs BOM) */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-slate-800 pb-4">
          <button
            onClick={() => setActiveTab('modules')}
            className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2.5 transition-all ${
              activeTab === 'modules'
                ? 'bg-gradient-to-r from-amber-500 to-red-600 text-white shadow-lg shadow-amber-500/20 scale-105'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Step-by-Step Interactive Modules (4 Parts)</span>
          </button>

          <button
            onClick={() => setActiveTab('bom')}
            className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2.5 transition-all ${
              activeTab === 'bom'
                ? 'bg-gradient-to-r from-amber-500 to-red-600 text-white shadow-lg shadow-amber-500/20 scale-105'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Bill of Materials ($19.70 Total vs $300 Kits)</span>
          </button>
        </div>

        {/* TAB 1: STEP-BY-STEP MODULES */}
        {activeTab === 'modules' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Module Selector */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Course Outline
              </h3>
              <div className="space-y-3">
                {BEGINNER_TUTORIAL_MODULES.map((mod) => {
                  const isSelected = mod.id === selectedModuleId;
                  const completedStepsInMod = mod.steps.filter((s) =>
                    isStepCompleted(mod.moduleNumber, s.stepNumber)
                  ).length;
                  const totalStepsInMod = mod.steps.length;

                  return (
                    <button
                      key={mod.id}
                      onClick={() => setSelectedModuleId(mod.id)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                        isSelected
                          ? 'bg-slate-900 border-amber-500/80 shadow-xl shadow-amber-500/10'
                          : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                              isSelected
                                ? 'bg-amber-500 text-slate-950'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            Module {mod.moduleNumber}
                          </span>
                          <span className="text-xs text-slate-400 font-semibold">
                            {mod.estimatedTime}
                          </span>
                        </div>
                        <h4 className="text-base font-black text-white">{mod.title}</h4>
                        <p className="text-xs text-slate-400 line-clamp-1">{mod.subtitle}</p>
                      </div>

                      <div className="shrink-0 text-right">
                        <span
                          className={`text-xs font-bold ${
                            completedStepsInMod === totalStepsInMod
                              ? 'text-emerald-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {completedStepsInMod}/{totalStepsInMod} Done
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Artistic Affirmation Card */}
              <div className="bg-gradient-to-br from-amber-500/10 to-red-500/10 border border-amber-500/30 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase">
                  <ShieldCheck className="w-4 h-4" />
                  <span>The Artist’s Robotics Promise</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  If you ever get stuck on a screw terminal, cardboard cut, or Android WebSerial
                  connection, click <span className="text-white font-bold">"Ask AI Chief Engineer"</span>{' '}
                  at any step. Gemini 3.1 Pro is trained on every inch of this chassis.
                </p>
              </div>
            </div>

            {/* Right Main Area: Selected Module Details & Interactive Steps */}
            <div className="lg:col-span-8 space-y-8">
              {/* Selected Module Banner */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      Module {selectedModule.moduleNumber} of {BEGINNER_TUTORIAL_MODULES.length}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                      {selectedModule.title}
                    </h2>
                    <p className="text-sm text-slate-300 mt-1">{selectedModule.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300">
                      ⏱️ {selectedModule.estimatedTime}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-300">
                      💰 {selectedModule.costCategory}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{selectedModule.overview}</p>
              </div>

              {/* Steps inside the selected module */}
              <div className="space-y-6">
                {selectedModule.steps.map((step) => {
                  const completed = isStepCompleted(selectedModule.moduleNumber, step.stepNumber);

                  return (
                    <div
                      key={step.stepNumber}
                      className={`rounded-3xl border transition-all overflow-hidden ${
                        completed
                          ? 'bg-slate-900/60 border-emerald-500/50 shadow-lg shadow-emerald-500/5'
                          : 'bg-slate-900 border-slate-800 shadow-xl'
                      }`}
                    >
                      {/* Step Header */}
                      <div className="p-6 sm:p-8 flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 bg-slate-950/40">
                        <div className="flex items-start gap-4">
                          <button
                            onClick={() =>
                              toggleStepCompletion(
                                selectedModule.moduleNumber,
                                step.stepNumber
                              )
                            }
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-all mt-0.5 ${
                              completed
                                ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-black'
                                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-amber-400'
                            }`}
                            title="Click to mark step completed"
                          >
                            {completed ? <CheckCircle2 className="w-5 h-5" /> : step.stepNumber}
                          </button>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                                Step {step.stepNumber} • {step.duration}
                              </span>
                              {completed && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                                  COMPLETED
                                </span>
                              )}
                            </div>
                            <h3 className="text-xl font-black text-white">{step.title}</h3>
                            <p className="text-xs text-slate-300">{step.objective}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              onOpenInStudio(
                                `Help me with Step ${step.stepNumber} (${step.title}) of the 420 Robotics Zero-to-Robot build: ${step.objective}`
                              )
                            }
                            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
                          >
                            <Cpu className="w-3.5 h-3.5 text-amber-400" />
                            <span>Ask AI Help</span>
                          </button>
                        </div>
                      </div>

                      {/* Step Content */}
                      <div className="p-6 sm:p-8 space-y-6">
                        {/* Tools & Parts Pill Bar */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                              <Wrench className="w-3.5 h-3.5 text-amber-400" />
                              <span>Tools Needed</span>
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {step.toolsNeeded.map((t, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 font-medium"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                              <Layers className="w-3.5 h-3.5 text-red-400" />
                              <span>Parts Used</span>
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {step.partsUsed.map((p, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-amber-300 font-semibold"
                                >
                                  {p}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Step Instructions Checklist */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Assembly Instructions
                          </h4>
                          <ul className="space-y-2.5">
                            {step.instructions.map((ins, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 text-sm text-slate-200 leading-relaxed"
                              >
                                <span className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span>{ins}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Artistic Schematic / Visual Diagram Callout */}
                        <div className="rounded-2xl border-2 border-dashed border-amber-500/40 bg-gradient-to-r from-amber-500/5 via-slate-950 to-red-500/5 p-5 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                              <Compass className="w-4 h-4" />
                              <span>Blueprint Diagram: {step.diagramTitle}</span>
                            </span>
                            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] font-mono text-slate-300 uppercase">
                              TYPE: {step.diagramType}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed font-mono">
                            {step.diagramDescription}
                          </p>
                        </div>

                        {/* Pro Tip Box */}
                        <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-3">
                          <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <p className="text-xs font-black text-amber-300 uppercase tracking-wider">
                              Artistic & Engineering Pro Tip
                            </p>
                            <p className="text-xs text-slate-300 leading-relaxed">{step.proTip}</p>
                          </div>
                        </div>

                        {/* Footer Action: Complete Step & Video Link */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80">
                          <a
                            href={step.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Video className="w-4 h-4" />
                            <span>{step.videoLinkText}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </a>

                          <button
                            onClick={() =>
                              toggleStepCompletion(
                                selectedModule.moduleNumber,
                                step.stepNumber
                              )
                            }
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                              completed
                                ? 'bg-slate-800 text-emerald-400 border border-emerald-500/40'
                                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>
                              {completed ? 'Mark as Incomplete' : 'Complete Step & Save Progress'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE BILL OF MATERIALS (BOM) */}
        {activeTab === 'bom' && (
          <div className="space-y-10">
            {/* BOM Intro & Total Cost Banner */}
            <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-red-500/10 border border-amber-500/30 rounded-3xl p-8 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="max-w-2xl space-y-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    The $19.70 People’s Robotics Bill of Materials
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black text-white">
                    Why Spend $300 on a Proprietary STEM Toy?
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    By repurposing household electronics and buying off-the-shelf hobby motors,
                    you build an autonomous AI vision robot for the price of a single takeout meal.
                  </p>
                </div>

                <div className="bg-slate-950/90 border border-amber-500/40 rounded-2xl p-6 text-center shadow-xl">
                  <p className="text-xs font-bold uppercase text-slate-400">
                    Total Estimated Hardware Cost
                  </p>
                  <p className="text-4xl font-black text-amber-400 my-1">$19.70</p>
                  <p className="text-[11px] text-emerald-400 font-bold">
                    ✓ 100% Solderless • No Paywalls
                  </p>
                </div>
              </div>

              {/* Filter Category Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800/80">
                {[
                  { id: 'all', label: 'All 8 Components' },
                  { id: 'Household Found', label: 'Household Found ($0 Repurposed)' },
                  { id: 'Affordable Electronics', label: 'Affordable Electronics (<$10)' },
                  { id: 'Optional Upgrade', label: 'Optional Upgrades' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      categoryFilter === cat.id
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Components Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredComponents.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                          item.category === 'Household Found'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : item.category === 'Affordable Electronics'
                            ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                            : 'bg-blue-500/10 text-blue-300 border border-blue-500/30'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="text-base font-black text-white">
                        {item.estimatedCost}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white">{item.name}</h3>

                    <div className="space-y-2 text-xs">
                      <p className="text-slate-300 leading-relaxed">
                        <span className="text-amber-400 font-bold">Why Needed: </span>
                        {item.whyNeeded}
                      </p>
                      <p className="text-slate-400">
                        <span className="text-slate-200 font-semibold">Where to Find: </span>
                        {item.householdSource}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400">
                      {item.isEssential ? '⭐ ESSENTIAL PART' : '✨ OPTIONAL ENHANCEMENT'}
                    </span>
                    <button
                      onClick={() =>
                        onOpenInStudio(
                          `Can you give me alternative recommendations or wiring specs for ${item.name} (${item.whyNeeded})?`
                        )
                      }
                      className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
                    >
                      <span>Ask AI Specs</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Call to Action */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 text-center max-w-4xl mx-auto space-y-4">
              <h3 className="text-2xl font-black text-white">
                Want to Sponsor a $19 Kit for a Student or Neighbor?
              </h3>
              <p className="text-sm text-slate-300 max-w-xl mx-auto">
                100% of your pledge funds off-the-shelf hobby motors, battery packs, and L298N
                drivers for community workshops.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  onClick={onNavigateToDonation}
                  className="px-6 py-3 rounded-xl font-bold text-sm bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all"
                >
                  Sponsor a Kit ($19.70)
                </button>
                <button
                  onClick={() => {
                    const subject = '[420 Robotics] Full $19.70 Bill of Materials & Sourcing List';
                    const body =
                      `Here is your official 420 Robotics Bill of Materials for the Zero-to-Robot Rover:\n\n` +
                      BEGINNER_TUTORIAL_COMPONENTS.map(
                        (c) => `• ${c.name} - ${c.estimatedCost} (${c.category})\n  Why: ${c.whyNeeded}`
                      ).join('\n\n') +
                      `\n\nTotal Cost: $19.70 (vs $300 proprietary kits)\nBuilt By People, For People.\nhttps://420robotics.org`;
                    onOpenGmailGuide(subject, body);
                  }}
                  className="px-6 py-3 rounded-xl font-bold text-sm bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all"
                >
                  Email Full BOM List
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
