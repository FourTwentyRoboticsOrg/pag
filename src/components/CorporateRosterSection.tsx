import React from 'react';
import { Users, Shield, Cpu, Building2, Landmark, UserCheck, Network } from 'lucide-react';

export function CorporateRosterSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Banner */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
          <Users className="w-4 h-4" />
          <span>Official Corporate Structure</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          420 ROBOTICS GROUP
        </h1>
        <p className="mt-3 text-lg text-emerald-400 font-semibold tracking-wide">
          Corporate Organizational Roster
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto mt-6 rounded-full" />
      </div>

      <div className="space-y-12">
        {/* I. EXECUTIVE LEADERSHIP */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Shield className="w-40 h-40 text-amber-400" />
          </div>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Section I</span>
              <h2 className="text-xl sm:text-2xl font-black text-white">EXECUTIVE LEADERSHIP</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950/60 border border-amber-500/30 rounded-xl p-5 hover:border-amber-500/50 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 mb-1">01</span>
                  <h3 className="text-lg font-extrabold text-white">JAMES ALLEN HASTINGS</h3>
                  <p className="text-sm font-bold text-amber-400">Founder &amp; Chief Executive Officer</p>
                </div>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Provides overall corporate leadership, strategic direction, and executive oversight across all divisions.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">02</span>
                  <h3 className="text-lg font-extrabold text-white">JAMES HASTINGS</h3>
                  <p className="text-sm font-bold text-slate-300">Senior Security Director</p>
                </div>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Leads corporate security strategy, executive protection, and enterprise risk management.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">03</span>
                  <h3 className="text-lg font-extrabold text-white">DANIEL ROBERT</h3>
                  <p className="text-sm font-bold text-emerald-400">Chief Operating Director, Apex Directorate</p>
                </div>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Oversees operational execution, inter‑department coordination, and organizational performance for Apex Directorate.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">04</span>
                  <h3 className="text-lg font-extrabold text-white">ROBERT BECK</h3>
                  <p className="text-sm font-bold text-amber-400">President, Legacy Treasury Group</p>
                </div>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Responsible for LTG operations, recovery workflow, logistics, and community‑resource initiatives.
              </p>
            </div>
          </div>
        </section>

        {/* II. 420 ROBOTICS DIVISION */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Cpu className="w-40 h-40 text-emerald-400" />
          </div>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Section II</span>
              <h2 className="text-xl sm:text-2xl font-black text-white">420 ROBOTICS DIVISION</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">05</span>
              <h3 className="text-base font-extrabold text-white">HOMER SIMPSON</h3>
              <p className="text-xs font-bold text-emerald-400 mt-0.5">Chief Safety Officer</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Leads corporate safety programs, robotics safety compliance, and autonomous‑system risk mitigation.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">06</span>
              <h3 className="text-base font-extrabold text-white">RICK MARTY</h3>
              <p className="text-xs font-bold text-emerald-400 mt-0.5">Chief Engineering Officer</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Oversees engineering strategy, robotics development, and technical systems architecture.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">07</span>
              <h3 className="text-base font-extrabold text-white">MICHAEL JOHNSON</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Director of Access Integrity</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Manages corporate access controls, credential systems, and authorization governance.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">08</span>
              <h3 className="text-base font-extrabold text-white">DAVID JONES</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Access Architecture Manager</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Designs access workflows, clearance pathways, and token authorization structures.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">09</span>
              <h3 className="text-base font-extrabold text-white">ROBERT BROWN</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Director of Continuity Systems</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Leads business continuity planning, redundancy engineering, and disaster‑recovery strategy.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">10</span>
              <h3 className="text-base font-extrabold text-white">JOSEPH DAVIS</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Robotic Systems Integration Manager</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Oversees robotics authentication, communications interfaces, and system integration standards.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">11</span>
              <h3 className="text-base font-extrabold text-white">JOHN WILLIAMS</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Director of Secure Communications</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Manages secure internal communications, encrypted channels, and inter‑division communication systems.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">12</span>
              <h3 className="text-base font-extrabold text-white">JENNIFER WILLIAMS</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Director of Threat Response</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Leads incident‑response operations, threat‑mitigation planning, and rapid security deployment.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">13</span>
              <h3 className="text-base font-extrabold text-white">ALEXANDER GRANT</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Director of Autonomous Security Operations</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Oversees autonomous patrol units, robotic security systems, and operational readiness.
              </p>
            </div>
          </div>
        </section>

        {/* III. APEX DIRECTORATE DIVISION */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Building2 className="w-40 h-40 text-blue-400" />
          </div>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Section III</span>
              <h2 className="text-xl sm:text-2xl font-black text-white">APEX DIRECTORATE DIVISION</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">14</span>
              <h3 className="text-base font-extrabold text-white">CARLEE ROBERTS</h3>
              <p className="text-xs font-bold text-blue-400 mt-0.5">Deputy Director, Apex Directorate</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Supports operational leadership, manages division coordination, and oversees project execution.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">15</span>
              <h3 className="text-base font-extrabold text-white">ELIZABETH JONES</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Director of Clearance &amp; Compliance</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Oversees personnel clearance standards, compliance reviews, and regulatory adherence.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">16</span>
              <h3 className="text-base font-extrabold text-white">WILLIAM GARCIA</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Operations Logistics Manager</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Manages equipment, transportation, facilities, and operational resource allocation.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">17</span>
              <h3 className="text-base font-extrabold text-white">RICHARD MILLER</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">External Operations Liaison</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Coordinates external partnerships, inter‑agency communication, and approved operational interfaces.
              </p>
            </div>
          </div>
        </section>

        {/* IV. LEGACY TREASURY GROUP DIVISION */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Landmark className="w-40 h-40 text-amber-400" />
          </div>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Section IV</span>
              <h2 className="text-xl sm:text-2xl font-black text-white">LEGACY TREASURY GROUP DIVISION</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">18</span>
              <h3 className="text-base font-extrabold text-white">MALACHI HASTINGS</h3>
              <p className="text-xs font-bold text-amber-400 mt-0.5">Director of Recovery &amp; Community Operations</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Oversees recovery workflow, community‑resource programs, and asset‑disposition strategy.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">19</span>
              <h3 className="text-base font-extrabold text-white">CARLY ROBERTS</h3>
              <p className="text-xs font-bold text-amber-300 mt-0.5">Asset Recovery &amp; Resale Manager</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Manages inventory, resale channels, donation pathways, and asset‑disposition records.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">20</span>
              <h3 className="text-base font-extrabold text-white">THOMAS RODRIGUEZ</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Recovery Operations Manager</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Oversees mission assignments, field coordination, and recovery logistics.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">21</span>
              <h3 className="text-base font-extrabold text-white">NATHAN COLE</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Field Recovery Operations Supervisor</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Leads field personnel, mission readiness, equipment checks, and field‑status reporting.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">22</span>
              <h3 className="text-base font-extrabold text-white">BARBARA GARCIA</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Data Reclamation Manager</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Oversees restoration of lost or damaged records, documentation recovery, and archival integrity.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">23</span>
              <h3 className="text-base font-extrabold text-white">CHRISTOPHER MARTINEZ</h3>
              <p className="text-xs font-bold text-slate-300 mt-0.5">Internal Integrity Auditor</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Conducts independent audits, chain‑of‑custody verification, and operational integrity reviews.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 lg:col-span-3">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 mb-1">24</span>
              <h3 className="text-base font-extrabold text-white">MARCUS BENNETT</h3>
              <p className="text-xs font-bold text-amber-300 mt-0.5">Community Resource Coordinator</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Manages donation channels, community partnerships, and resource distribution programs.
              </p>
            </div>
          </div>
        </section>

        {/* CORPORATE STRUCTURE SUMMARY */}
        <section className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Hierarchy Flow</span>
              <h2 className="text-xl sm:text-2xl font-black text-white">CORPORATE STRUCTURE SUMMARY</h2>
            </div>
          </div>

          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-sm text-slate-300 space-y-3 overflow-x-auto">
            <p className="text-amber-400 font-extrabold text-base">Chief Executive Officer</p>
            <div className="pl-4 border-l-2 border-amber-500/40 space-y-2">
              <p className="text-white flex items-center gap-2">
                <span className="text-amber-400">➔</span> Senior Security Director
              </p>
              <p className="text-white flex items-center gap-2">
                <span className="text-amber-400">➔</span> Chief Operating Director (Apex Directorate)
              </p>
              <p className="text-white flex items-center gap-2">
                <span className="text-amber-400">➔</span> President (Legacy Treasury Group)
              </p>
              <p className="text-white flex items-center gap-2">
                <span className="text-amber-400">➔</span> Chief Safety Officer (420 Robotics)
              </p>
              <p className="text-white flex items-center gap-2">
                <span className="text-amber-400">➔</span> Chief Engineering Officer (420 Robotics)
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2">
              <p className="text-emerald-400 font-bold">Division Directors</p>
              <div className="pl-4 border-l-2 border-emerald-500/40 space-y-1">
                <p className="text-white flex items-center gap-2">
                  <span className="text-emerald-400">➔</span> Managers
                </p>
                <div className="pl-4 border-l-2 border-slate-700">
                  <p className="text-slate-300 flex items-center gap-2">
                    <span className="text-slate-400">➔</span> Supervisors
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest mt-6">
            END OF CORPORATE ROSTER
          </p>
        </section>
      </div>
    </div>
  );
}
