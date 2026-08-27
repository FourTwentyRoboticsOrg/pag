import React, { useState } from 'react';
import { Bot, CheckCircle2, Cpu, Heart, Mail, Wrench, Shield, Zap, Sparkles } from 'lucide-react';
import { OPEN_SOURCE_ROBOTS } from '../data/mockData';
import { OpenSourceRobotProject } from '../types';
import { BrandLogo } from './BrandLogo';

interface RobotProjectsSectionProps {
  onSelectForDonation: (amount: number, title: string) => void;
  onOpenGmailGuide: (robot: OpenSourceRobotProject) => void;
  onOpenInStudio: (prompt: string) => void;
}

export const RobotProjectsSection: React.FC<RobotProjectsSectionProps> = ({
  onSelectForDonation,
  onOpenGmailGuide,
  onOpenInStudio,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'safety', label: 'Yard & Neighborhood Safety' },
    { id: 'assistive', label: 'Senior & Accessibility' },
    { id: 'education', label: 'Youth & Starter Kits' },
    { id: 'environment', label: 'Community Benches' },
  ];

  const difficulties = [
    { id: 'all', label: 'All Levels' },
    { id: 'Beginner', label: 'Beginner' },
    { id: 'Intermediate', label: 'Intermediate' },
    { id: 'Advanced', label: 'Advanced' },
  ];

  const filteredRobots = OPEN_SOURCE_ROBOTS.filter((r) => {
    const matchesCategory = selectedCategory === 'all' || r.category === selectedCategory;
    const matchesDifficulty =
      selectedDifficulty === 'all' || r.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    return matchesCategory && matchesDifficulty;
  });

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header - Official Triskelion Symbol Edition */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <BrandLogo variant="blue" size="lg" showBadge={false} />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-red-500/20 to-blue-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>OPEN-SOURCE HARDWARE & BLUEPRINTS • ARTIST WORKSHOP</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Robots Built From Everyday Parts
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            We use smartphones, GoPros, and free AI tools. No paywalls, no proprietary connectors.
            Download any blueprint or email yourself the full Bill of Materials.
          </p>
        </div>

        {/* Filters Area: Category & Difficulty */}
        <div className="space-y-4 bg-slate-900/60 p-4 sm:p-6 rounded-2xl border border-slate-800">
          {/* Category Filters */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 shrink-0 min-w-[80px]">
              Category:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Level Filters */}
          <div className="flex flex-col sm:flex-row items-center gap-3 border-t border-slate-800/80 pt-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 shrink-0 min-w-[80px]">
              Difficulty:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {difficulties.map((diff) => (
                <button
                  key={diff.id}
                  onClick={() => setSelectedDifficulty(diff.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedDifficulty === diff.id
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {diff.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Robot Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredRobots.map((robot) => (
            <div
              key={robot.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image & Price Tag Header */}
                <div className="relative h-60 overflow-hidden bg-slate-950">
                  <img
                    src={robot.imageUrl}
                    alt={robot.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-slate-900/90 text-white font-bold text-xs border border-slate-700">
                      {robot.difficulty}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-blue-600/90 text-white font-bold text-xs">
                      {robot.buildTime}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 bg-red-600 text-white font-black px-3.5 py-1.5 rounded-xl text-sm shadow-lg">
                    {robot.estimatedCost} Total Cost
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-black text-white">{robot.name}</h3>
                    <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                      {robot.tagline}
                    </p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-6">
                  <p className="text-sm text-slate-300 leading-relaxed">{robot.description}</p>

                  {/* Parts List BOM */}
                  <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-blue-400" />
                      <span>Bill of Materials (100% Off-The-Shelf)</span>
                    </h4>
                    <ul className="space-y-2">
                      {robot.partsList.map((part, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{part}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="px-6 pb-6 pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 border-t border-slate-800/80 mt-4">
                <button
                  onClick={() => onOpenGmailGuide(robot)}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-red-400" />
                  <span>Email Build Guide</span>
                </button>

                <button
                  onClick={() =>
                    onOpenInStudio(
                      `Create a technical blueprint and custom modification plan for ${robot.name}: ${robot.description}`
                    )
                  }
                  className="py-2.5 px-3 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-300 border border-blue-500/30 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>AI Customize</span>
                </button>

                <button
                  onClick={() => {
                    const num = parseInt(robot.estimatedCost.replace('$', ''), 10) || 69;
                    onSelectForDonation(num, `Fund a ${robot.name} Kit`);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>Sponsor Kit</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-900 border border-slate-800 rounded-2xl p-8 text-center max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-white mb-2">
            Have old smartphones, GoPros, or PVC pipes in your garage?
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mb-6">
            Use our AI Robot Studio to snap a photo of your parts and let Gemini generate an instant
            open-source build guide tailored to what you already own.
          </p>
          <button
            onClick={() => onOpenInStudio('Analyze household electronics for a robotics build')}
            className="px-6 py-3 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all inline-flex items-center gap-2"
          >
            <Cpu className="w-4 h-4" />
            <span>Open AI Parts Analyzer</span>
          </button>
        </div>
      </div>
    </div>
  );
};
