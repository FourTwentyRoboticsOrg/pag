import React from 'react';
import { Heart, Bot, Sparkles, ArrowRight, Cpu } from 'lucide-react';
import { CORE_COPYWRITING } from '../data/mockData';
import { BrandLogo } from './BrandLogo';

interface HeroProps {
  onNavigate: (tab: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { badge, subheadline, primaryButton, secondaryButton, studioButton } =
    CORE_COPYWRITING.hero;

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-16 pb-20 border-b border-slate-800">
      {/* Background glow and subtle robotics grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <BrandLogo variant="blue" size="md" showBadge={false} />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-bold uppercase tracking-wider text-blue-400 shadow-inner">
              <Sparkles className="w-4 h-4 text-red-500" />
              <span>{badge}</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
            Robotics Should Belong to the{' '}
            <span className="bg-gradient-to-r from-red-500 via-white to-blue-400 bg-clip-text text-transparent">
              People
            </span>{' '}
            — Not Corporations.
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            {subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('donate')}
              className="px-8 py-4 rounded-xl font-bold text-base bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg shadow-red-600/30 transition-all flex items-center gap-2 group"
            >
              <Heart className="w-5 h-5 fill-current" />
              <span>{primaryButton}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('tutorial')}
              className="px-7 py-4 rounded-xl font-bold text-base bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-slate-950" />
              <span>Zero-to-Robot Workshop ($19)</span>
            </button>

            {/* Grouped Enabot Container Box */}
            <div className="p-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <a
                href="https://store.enabot.com/collections/store?ref=420Robotics.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl font-bold text-xs sm:text-sm bg-black text-slate-200 hover:text-white border border-slate-700/80 shadow-[0_0_12px_rgba(203,213,225,0.25)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all tracking-wide flex items-center justify-center gap-1.5"
              >
                ⚡ 20%–40% OFF Enabot Robots
              </a>

              <a
                href="https://store.enabot.com/collections/store?ref=420Robotics.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl font-bold text-sm bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4 text-amber-400" />
                <span>See the Robots</span>
              </a>
            </div>

            <button
              onClick={() => onNavigate('studio')}
              className="px-5 py-4 rounded-xl font-bold text-sm bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 transition-all flex items-center gap-2"
            >
              <Cpu className="w-4 h-4 text-blue-400" />
              <span>{studioButton}</span>
            </button>
          </div>

          {/* Promotional Enabot Offer */}
          <div className="pt-2 text-center">
            <a
              href="https://store.enabot.com/collections/store?ref=420Robotics.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 rounded-lg bg-black text-slate-200 hover:text-white font-bold text-xs sm:text-sm border border-slate-700/80 shadow-[0_0_12px_rgba(203,213,225,0.25)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all tracking-wide"
            >
              ⚡ Save 20%–40% on Enabot Robots — Limited Offer!
            </a>
          </div>

          {/* Quick trust metrics - Artistic Flair Edition */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-amber-500/20 max-w-lg mx-auto">
            <div>
              <p className="text-2xl font-black text-amber-400">$19.70</p>
              <p className="text-xs text-slate-400">Zero-to-Robot Household Rover</p>
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-400">100%</p>
              <p className="text-xs text-slate-400">To Community & Code</p>
            </div>
            <div>
              <p className="text-2xl font-black text-blue-400">0%</p>
              <p className="text-xs text-slate-400">To Profit or Data Selling</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
