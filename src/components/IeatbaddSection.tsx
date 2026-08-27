import React from 'react';
import { Utensils, Bot, Sparkles, Heart, Zap, PhoneCall, ExternalLink, ShieldCheck, Flame, Cpu } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface IeatbaddSectionProps {
  onNavigateToStudio: () => void;
  onOpenInStudio: (prompt: string) => void;
  onNavigateToDonate: () => void;
}

export const IeatbaddSection: React.FC<IeatbaddSectionProps> = ({
  onNavigateToStudio,
  onOpenInStudio,
  onNavigateToDonate,
}) => {
  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <BrandLogo variant="blue" size="lg" showBadge={false} />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-500/20 via-amber-500/20 to-emerald-500/20 text-red-300 border border-red-500/40 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Flame className="w-4 h-4 text-red-400" />
              <span>420 Robotics Community Initiative</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            ieatbadd
          </h1>
          <p className="text-lg sm:text-xl font-bold text-amber-400">
            Autonomous Kitchen Robotics, DIY Food Tech &amp; Community Automation
          </p>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Where open-source hardware meets decentralized nourishment. Exploring automated food prep rovers, automated herb garden monitoring, and low-cost smart culinary tooling for households and makers.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 hover:border-red-500/40 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 w-fit">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white">Culinary Robotics &amp; Dispensers</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Open-source 3D-printable grain dispensers, automated sauce articulators, and precision heat monitoring setups built using accessible microcontrollers.
              </p>
            </div>
            <button
              onClick={() => onOpenInStudio('Design an open-source automated kitchen food dispenser with Arduino and stepper motors')}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 flex items-center justify-center gap-2"
            >
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span>Generate Build in AI Studio</span>
            </button>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 hover:border-amber-500/40 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 w-fit">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white">Automated Micro-Farm Rovers</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Small-footprint rovers equipped with moisture probes and computer vision cameras that inspect indoor hydro greens and community garden beds.
              </p>
            </div>
            <button
              onClick={() => onOpenInStudio('Show me how to build an autonomous garden soil moisture rover with an old smartphone')}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 flex items-center justify-center gap-2"
            >
              <Bot className="w-3.5 h-3.5 text-amber-400" />
              <span>Explore Rover Blueprint</span>
            </button>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 hover:border-emerald-500/40 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 w-fit">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white">Community Food Security</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                100% grassroots driven. We believe automation in agriculture and food preparation should be freely shared to make healthy food more abundant.
              </p>
            </div>
            <button
              onClick={onNavigateToDonate}
              className="w-full py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white shadow-md flex items-center justify-center gap-2"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Support This Initiative</span>
            </button>
          </div>
        </div>

        {/* Support Banner */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 text-center max-w-3xl mx-auto space-y-4 shadow-xl">
          <h3 className="text-xl font-black text-white">Questions about community builds or custom hardware?</h3>
          <p className="text-sm text-slate-300">
            Our 24/7 maker hotline is open 365 days a year. Speak directly with our team or test your ideas inside the AI Robot Studio.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="tel:2146246860"
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call 24/7: (214) 624-6860</span>
            </a>
            <button
              onClick={onNavigateToStudio}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Open AI Robot Studio</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
