import React from 'react';
import { ChevronRight, Home, Sparkles } from 'lucide-react';

interface BreadcrumbsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ activeTab, setActiveTab }) => {
  const getBreadcrumbData = (tab: string) => {
    switch (tab) {
      case 'turbopi':
        return {
          category: 'Ai Studio Robots',
          categoryTab: 'studio',
          label: 'TurboPi ROS2 Kit ($125)',
          badge: '$125 Deal',
        };
      case 'robots':
        return {
          category: 'Robotics Hardware',
          categoryTab: 'robots',
          label: 'Open-Source Robots',
          badge: 'Blueprints',
        };
      case 'robo-unit':
        return {
          category: 'Modular Hardware',
          categoryTab: 'robo-unit',
          label: 'Robo Unite',
          badge: 'TLG Mini Tank™',
        };
      case 'roster':
        return {
          category: 'Organization',
          categoryTab: 'roster',
          label: 'Corporate Roster',
        };
      case 'tutorial':
        return {
          category: 'Workshops',
          categoryTab: 'tutorial',
          label: 'Zero-to-Robot',
          badge: '$19 Workshop',
        };
      case 'studio':
        return {
          category: 'Ai Studio Robots',
          categoryTab: 'studio',
          label: 'AI Robot Studio',
          badge: 'Gemini 3',
        };
      case 'donate':
        return {
          category: 'Community',
          categoryTab: 'donate',
          label: 'Donate & Impact',
          badge: '100% Grassroots',
        };
      case 'ieatbadd':
        return {
          category: 'Community',
          categoryTab: 'ieatbadd',
          label: 'ieatbadd',
          badge: 'Food Tech',
        };
      case 'mission':
      default:
        return {
          category: 'About 420 Robotics',
          categoryTab: 'mission',
          label: 'Mission & Story',
        };
    }
  };

  const current = getBreadcrumbData(activeTab);

  return (
    <nav
      aria-label="Breadcrumb"
      className="bg-slate-950/90 border-b border-slate-800/80 py-2.5 px-4 sm:px-6 lg:px-8 text-xs text-slate-400"
    >
      <div className="max-w-7xl mx-auto flex items-center flex-wrap gap-2">
        {/* Home Link */}
        <button
          onClick={() => {
            setActiveTab('mission');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          title="Go to Home / Mission"
        >
          <Home className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-semibold">Home</span>
        </button>

        <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />

        {/* Category Link */}
        {current.category && (
          <>
            <button
              onClick={() => {
                setActiveTab(current.categoryTab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-slate-400 hover:text-amber-300 font-medium transition-colors"
            >
              {current.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
          </>
        )}

        {/* Current Active Page */}
        <span className="text-amber-300 font-bold flex items-center gap-1.5 bg-slate-900 px-2.5 py-0.5 rounded-md border border-slate-800">
          <span>{current.label}</span>
          {current.badge && (
            <span className="px-1.5 py-0.2 bg-amber-500/20 text-amber-300 text-[10px] rounded border border-amber-500/30">
              {current.badge}
            </span>
          )}
        </span>
      </div>
    </nav>
  );
};
