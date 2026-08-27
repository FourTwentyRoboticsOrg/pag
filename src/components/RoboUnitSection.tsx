import React from 'react';
import { Bot, ExternalLink, Cpu, Shield, Zap, Wrench, Smartphone, Video, Radio, PhoneCall, Sparkles, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface RoboUnitSectionProps {
  onOpenInStudio: (prompt: string) => void;
}

export const RoboUnitSection: React.FC<RoboUnitSectionProps> = ({ onOpenInStudio }) => {
  const componentsList = [
    {
      id: 'chassis',
      category: 'Core Chassis Base',
      name: 'VANLINNY Security Robot Base',
      price: '$69',
      description: 'Metal chassis, 360° rotation, omnidirectional mobility, and mounting platform.',
      link: 'https://amzn.to/4wWFRyd',
      icon: Bot,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    },
    {
      id: 'drone',
      category: 'Aerial Recon Module',
      name: 'MOCVOO Flying Drone Kit',
      price: '$27',
      description: 'FPV aerial scouting module for ground-and-air combined surveillance.',
      link: 'https://amzn.to/4gsd6U5',
      icon: Radio,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    },
    {
      id: 'brain',
      category: 'AI Processing Brain Option',
      name: 'Dedicated Android Smartphone',
      price: '$26',
      description: 'Functions as the main AI control center for the system. (Users may also use an existing old smartphone).',
      link: 'https://amzn.to/4zj7Uto',
      icon: Smartphone,
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    },
    {
      id: 'camera-budget',
      category: 'Budget Vision Module',
      name: 'GNCC 2K HD Camera',
      price: '$13',
      description: 'Entry-level ground camera option for basic monitoring.',
      link: 'https://amzn.to/4xC5bJL',
      icon: Video,
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    },
    {
      id: 'camera-high-single',
      category: 'High-Tier Vision Upgrade (Single)',
      name: 'Blurams 5G Camera (1-Pack)',
      price: '$23',
      description: 'Upgraded high-definition indoor PTZ camera.',
      link: 'https://amzn.to/4qvMOE9',
      icon: Video,
      badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    },
    {
      id: 'camera-high-dual',
      category: 'High-Tier Vision Upgrade (Dual Pack)',
      name: 'Blurams 5G Cameras (2-Pack)',
      price: '$59',
      description: 'Complete dual 360° motion-tracking surveillance package.',
      link: 'https://amzn.to/3RZjo4n',
      icon: Video,
      badgeColor: 'bg-red-500/20 text-red-300 border-red-500/30',
    },
  ];

  const buildMatrix = [
    {
      id: 'drone-scout',
      title: 'Drone-Only Scout Build',
      totalCost: '$27',
      subtitle: 'Aerial FPV Reconnaissance',
      items: ['$27 MOCVOO Flying Drone Kit', 'Old Phone for Controller (Free)'],
      description: 'Ultra-accessible aerial scouting entry point. Deploys in minutes for high-angle yard and property inspection.',
      borderClass: 'border-emerald-500/40 hover:border-emerald-500/70',
      badgeClass: 'bg-emerald-500/20 text-emerald-300',
    },
    {
      id: 'budget-ground',
      title: 'Budget Ground Security Build',
      totalCost: '$82',
      subtitle: 'Essential Patrol Unit',
      items: ['$69 VANLINNY Robot Base', '$13 GNCC 2K HD Camera', 'Old Phone for AI Processing (Free)'],
      description: 'Solid, budget-friendly ground rover offering 360° rotation and real-time 2K camera monitoring across driveways and hallways.',
      borderClass: 'border-blue-500/40 hover:border-blue-500/70',
      badgeClass: 'bg-blue-500/20 text-blue-300',
    },
    {
      id: 'full-ecosystem',
      title: 'Full Multi-Tier Ecosystem',
      totalCost: '$204',
      subtitle: 'Ground & Air Combined Defense',
      items: [
        '$69 VANLINNY Robot Base',
        '$27 MOCVOO Flying Drone Kit',
        '$59 Blurams 5G Cameras (2-Pack)',
        '$26 Dedicated Android Smartphone',
      ],
      description: 'The ultimate 420 Robotics setup. Synchronizes ground patrolling with aerial FPV surveillance and dedicated dual 360° motion tracking.',
      borderClass: 'border-amber-500/50 hover:border-amber-500/80',
      badgeClass: 'bg-amber-500/20 text-amber-300',
      highlight: true,
    },
  ];

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <BrandLogo variant="blue" size="lg" showBadge={false} />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-blue-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>TLG MINI TANK™ MODULAR HARDWARE &amp; CUSTOM BUILD MATRIX</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Robo Unit
          </h1>
          <p className="text-lg sm:text-xl font-bold text-amber-400">
            TLG Mini Tank™ Modular Hardware &amp; Custom Build Matrix
          </p>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Build, customize, and scale your personal AI security robot. Choose the individual components below to assemble your custom build based on your budget and coverage needs. Click any component link to view and purchase the exact compatible hardware.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Component Parts & Direct Purchase Links */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Component Parts &amp; Direct Purchase Links</h2>
              <p className="text-xs text-slate-400">Select compatible off-the-shelf modules to build your custom TLG Mini Tank™ setup</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {componentsList.map((comp) => {
              const IconComp = comp.icon;
              return (
                <div
                  key={comp.id}
                  className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl hover:border-slate-700 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${comp.badgeColor}`}>
                        {comp.category}
                      </span>
                      <span className="text-xl font-black text-amber-300 bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
                        {comp.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-400 group-hover:scale-110 transition-transform">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-extrabold text-white leading-snug">
                        {comp.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-slate-800/80">
                    <a
                      href={comp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      <span>View &amp; Purchase Component</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modular Build Options Matrix */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Modular Build Options Matrix</h2>
              <p className="text-xs text-slate-400">Recommended component combinations for every budget and security requirement</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {buildMatrix.map((matrix) => (
              <div
                key={matrix.id}
                className={`bg-slate-900/90 border rounded-2xl p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden transition-all ${
                  matrix.borderClass
                } ${matrix.highlight ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/30' : ''}`}
              >
                {matrix.highlight && (
                  <div className="absolute top-0 right-0 px-3 py-1 bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider rounded-bl-xl shadow-md">
                    ★ Best Value Package
                  </div>
                )}

                <div className="space-y-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${matrix.badgeClass}`}>
                    {matrix.subtitle}
                  </span>

                  <div>
                    <h3 className="text-xl font-black text-white">{matrix.title}</h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-3xl font-black text-emerald-400">{matrix.totalCost}</span>
                      <span className="text-xs text-slate-400">Estimated Total Cost</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {matrix.description}
                  </p>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Included Components:
                    </p>
                    <ul className="space-y-1.5">
                      {matrix.items.map((item, idx) => (
                        <li key={idx} className="text-xs text-slate-200 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-800">
                  <button
                    onClick={() =>
                      onOpenInStudio(
                        `Help me build and configure the ${matrix.title} (${matrix.totalCost}): ${matrix.description}`
                      )
                    }
                    className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Customize in AI Studio</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Support & Live Assistance Section */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border-2 border-emerald-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Dedicated Technical Support</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Need Help Assembling or Configuring Your Robot?
            </h2>
            <p className="text-base font-semibold text-emerald-300">
              420 Robotics is on standby and ready to assist you at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* In-App AI Engineer */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-emerald-500/40 transition-colors">
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400 w-fit">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">In-App AI Engineer</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Access the built-in AI Engineer assistant directly within the app for step-by-step guidance, setup scripts, and troubleshooting.
              </p>
              <button
                onClick={() =>
                  onOpenInStudio(
                    'I need step-by-step technical guidance to assemble and configure my TLG Mini Tank Robo Unit.'
                  )
                }
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Bot className="w-4 h-4 text-amber-300" />
                <span>Launch In-App AI Engineer</span>
              </button>
            </div>

            {/* Human Support Team */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-emerald-500/40 transition-colors">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 w-fit">
                <PhoneCall className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-lg font-black text-white">Human Support Team</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Contact the 420 Robotics technical support team directly for hardware integration help and live configuration assistance.
              </p>
              <a
                href="tel:2146246860"
                className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Support 24/7: (214) 624-6860</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
