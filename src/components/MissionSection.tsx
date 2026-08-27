import React from 'react';
import {
  ShieldAlert,
  HeartHandshake,
  Sparkles,
  Unlock,
  ShieldCheck,
  Heart,
  Users,
  Share2,
  Cpu,
  ArrowRight,
} from 'lucide-react';
import { CORE_COPYWRITING } from '../data/mockData';

interface MissionSectionProps {
  onNavigate: (tab: string) => void;
  onOpenGmailModal: () => void;
}

export const MissionSection: React.FC<MissionSectionProps> = ({
  onNavigate,
  onOpenGmailModal,
}) => {
  const { whyWeExist, heartOfMission, whyNonprofit, realPeople, joinMovement } =
    CORE_COPYWRITING;

  const renderIcon = (name: string, className = 'w-6 h-6') => {
    switch (name) {
      case 'ShieldAlert':
        return <ShieldAlert className={className} />;
      case 'HeartHandshake':
        return <HeartHandshake className={className} />;
      case 'Sparkles':
        return <Sparkles className={className} />;
      case 'Unlock':
        return <Unlock className={className} />;
      case 'Heart':
        return <Heart className={className} />;
      case 'Users':
        return <Users className={className} />;
      case 'Share2':
        return <Share2 className={className} />;
      case 'Cpu':
        return <Cpu className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  return (
    <div className="space-y-20 py-16 bg-slate-950 text-slate-100">
      {/* 1. WHY WE EXIST */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 sm:p-12 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase tracking-wider mb-6">
            <span>Why We Exist</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-6">
            {whyWeExist.intro}
          </h2>

          <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            {whyWeExist.paragraphs.map((para, idx) => (
              <p key={idx} className={idx === 2 ? 'font-black text-white text-xl pt-2' : ''}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 2. THE HEART OF OUR MISSION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            {heartOfMission.title}
          </h2>
          <p className="text-xl font-bold text-red-500 mb-4">{heartOfMission.subtitle}</p>
          <p className="text-base sm:text-lg text-slate-300">{heartOfMission.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {heartOfMission.reasons.map((reason, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 hover:border-blue-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-blue-600/10 text-blue-400 flex items-center justify-center mb-4 border border-blue-500/20">
                  {renderIcon(reason.iconName)}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{reason.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-xl font-black text-white">{heartOfMission.closing}</p>
        </div>
      </section>

      {/* 3. WHY WE'RE NONPROFIT */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/30 text-xs font-bold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>{whyNonprofit.title}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              {whyNonprofit.subtitle}
            </h2>

            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
              We do not:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {whyNonprofit.prohibitions.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-slate-950/80 border border-slate-800/80 rounded-lg px-4 py-3"
                >
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span className="text-sm font-bold text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-lg font-bold text-slate-200 mb-2">{whyNonprofit.explanation}</p>
            <p className="text-base text-red-400 font-bold">{whyNonprofit.closing}</p>
          </div>
        </div>
      </section>

      {/* 4. REAL PEOPLE. REAL ROBOTS. REAL CHANGE. */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 sm:p-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
            {realPeople.title}
          </h2>
          <p className="text-xl font-bold text-blue-400 mb-6">{realPeople.subtitle}</p>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            {realPeople.text}
          </p>
          <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-lg font-black text-white italic">
            “{realPeople.quote}”
          </div>
        </div>
      </section>

      {/* 5. JOIN THE MOVEMENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            {joinMovement.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {joinMovement.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {joinMovement.waysToHelp.map((way, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (way.label === 'Donate') onNavigate('donate');
                else if (way.label === 'Share the Mission') onOpenGmailModal();
                else if (way.label === 'Learn Robotics') onNavigate('robots');
                else onNavigate('donate');
              }}
              className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 text-center hover:border-red-500/50 cursor-pointer transition-all group"
            >
              <div className="w-14 h-14 rounded-full bg-slate-950 border border-slate-800 text-red-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                {renderIcon(way.iconName, 'w-6 h-6')}
              </div>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-red-400 transition-colors">
                {way.label}
              </h3>
              <p className="text-xs text-slate-400">{way.desc}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-400">
                <span>Explore</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center bg-gradient-to-r from-amber-500/10 via-red-600/20 to-blue-600/20 border-2 border-amber-500/30 rounded-3xl p-8 sm:p-10 max-w-4xl mx-auto space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>THE 420 ARTIST WORKSHOP • ZERO-TO-ROBOT</span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">{joinMovement.closing}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate('tutorial')}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Zero-to-Robot Guide ($19)</span>
            </button>
            <button
              onClick={() => onNavigate('donate')}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all"
            >
              Support open-source robotics
            </button>
            <button
              onClick={onOpenGmailModal}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all"
            >
              Share via Gmail
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
