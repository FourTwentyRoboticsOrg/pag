import React from 'react';
import { Bot, Heart, ShieldCheck, PhoneCall } from 'lucide-react';
import { CORE_COPYWRITING } from '../data/mockData';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { title, tagline, statement } = CORE_COPYWRITING.footer;

  return (
    <footer className="bg-slate-950 border-t-2 border-amber-500/20 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
        <div className="flex items-center justify-center gap-2.5">
          <BrandLogo variant="white" size="md" />
          <span className="text-lg font-black text-white tracking-tight">420 Robotics.org</span>
          <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono text-amber-300 font-bold">
            ARTIST WORKSHOP
          </span>
        </div>

        <div className="space-y-1">
          <p className="text-base font-bold text-slate-200">{title}</p>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            {tagline} • ZERO-TO-ROBOT INITIATIVE
          </p>
        </div>

        {/* 24/7 Phone Support Banner in Footer */}
        <div className="py-3 px-4 rounded-xl bg-slate-900/80 border border-emerald-500/30 max-w-md mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
          <div className="text-left">
            <p className="text-xs font-bold text-emerald-300">Call 24/7 365 day Ask us anything.</p>
            <p className="text-sm font-extrabold text-amber-300">(214) 624-6860</p>
          </div>
          <a
            href="tel:2146246860"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md transition-all active:scale-95"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>
        </div>

        <div className="pt-4 border-t border-slate-800/80 max-w-xl mx-auto">
          <p className="text-lg font-black text-white">{statement}</p>
          <p className="text-xs text-slate-500 mt-4">
            © {new Date().getFullYear()} 420 Robotics.org. Built By People, For People. All hardware and code released open source.
          </p>
        </div>
      </div>
    </footer>
  );
};
