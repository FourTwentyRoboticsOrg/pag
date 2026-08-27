import React from 'react';
import { Bot, Heart, Sparkles, Mail, User, LogOut, ShieldCheck, Phone, PhoneCall } from 'lucide-react';
import { UserAccount } from '../types';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserAccount | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenGmailModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  onSignIn,
  onSignOut,
  onOpenGmailModal,
}) => {
  const navItems = [
    { id: 'robots', label: 'Open-Source Robots' },
    { id: 'turbopi', label: 'TurboPi ROS2 Kit ($125)', badge: '$125' },
    { id: 'robo-unit', label: 'Robo Unite', badge: 'TLG Mini Tank™' },
    { id: 'roster', label: 'Corporate Roster' },
    { id: 'tutorial', label: 'Zero-to-Robot', badge: 'Workshop' },
    { id: 'studio', label: 'AI Robot Studio', badge: 'Gemini 3' },
    { id: 'donate', label: 'Donate & Impact', isHighlight: true },
    { id: 'ieatbadd', label: 'ieatbadd' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b-2 border-amber-500/30 text-white shadow-xl">
      {/* Top 24/7 365 Phone Support Announcement Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-blue-950 border-b border-emerald-500/30 py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-emerald-200">
              Call 24/7 365 day Ask us anything.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:2146246860"
              className="text-sm sm:text-base font-extrabold tracking-wider text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>(214) 624-6860</span>
            </a>
            <a
              href="tel:2146246860"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20 transition-all transform hover:scale-105 active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand - Official Triskelion Symbol */}
          <div
            onClick={() => setActiveTab('mission')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <BrandLogo variant="blue" size="lg" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight bg-gradient-to-r from-blue-400 via-white to-red-400 bg-clip-text text-transparent">
                  420
                </span>
                <span className="text-xl font-bold tracking-tight text-white">
                  Robotics.org
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                Built By People, For People
              </p>
            </div>
          </div>

          {/* Nav links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                    isActive
                      ? item.isHighlight
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : item.isHighlight
                        ? 'bg-red-600/10 text-red-400 hover:bg-red-600 hover:text-white border border-red-500/30'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  {item.label}
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-500 text-slate-950">
                      {item.badge}
                    </span>
                  )}
                  {item.isHighlight && <Heart className="w-3.5 h-3.5 fill-current" />}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons: Phone Call, Google Auth, Artist Workshop & Envelope / Gmail Share */}
          <div className="header-right flex items-center gap-2 sm:gap-3">
            {/* Quick Call Button in Header Actions */}
            <a
              href="tel:2146246860"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 transition-colors"
              title="Call us 24/7 365 day: (214) 624-6860"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>(214) 624-6860</span>
            </a>

            {/* 1. Google Sign-In or User Profile */}
            {user ? (
              <div className="google-signin flex items-center gap-2 bg-slate-800/80 border border-slate-700 rounded-full pl-3 pr-2 py-1">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-slate-200 max-w-[100px] truncate">
                    {user.displayName}
                  </span>
                  {user.isMonthlySupporter && (
                    <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded-full font-bold">
                      Supporter
                    </span>
                  )}
                </div>
                <button
                  onClick={onSignOut}
                  title="Sign out"
                  className="p-1 rounded-full hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onSignIn}
                className="google-signin inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-sm transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-blue-200" />
                <span>Google Sign-In</span>
              </button>
            )}

            {/* 3. Artist Workshop Badge */}
            <button
              onClick={() => setActiveTab('tutorial')}
              className="artist-workshop px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-[10px] font-mono font-bold text-amber-300 border border-amber-500/40 transition-all uppercase tracking-wider hidden sm:inline-flex items-center gap-1 shadow-sm"
            >
              <span>ARTIST WORKSHOP</span>
            </button>

            {/* 3. Envelope / Gmail Mission */}
            <button
              onClick={onOpenGmailModal}
              title="Share via Gmail or email build guide"
              className="email-icon inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              <Mail className="w-4 h-4 text-red-400" />
              <span className="hidden sm:inline">Gmail Mission</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-800/60 overflow-x-auto gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
