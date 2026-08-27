import React from 'react';
import { Bot, ExternalLink, Cpu, Sparkles, Smartphone, Terminal, Radio, Shield, Wrench, ArrowRight, CheckCircle2, ChevronRight, MessageSquareCode, PhoneCall } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface TurboPiSectionProps {
  onOpenInStudio: (prompt: string) => void;
  onNavigateToStudio: () => void;
}

export const TurboPiSection: React.FC<TurboPiSectionProps> = ({ onOpenInStudio, onNavigateToStudio }) => {
  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <BrandLogo variant="blue" size="lg" showBadge={false} />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-blue-500/20 to-purple-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>Category: Ai Studio Robots</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            TurboPi ROS2 Kit ($125)
          </h1>
          <p className="text-lg sm:text-xl font-bold text-amber-400">
            Mecanum Omnidirectional AI Chassis with Phone-as-Brain ROS2 Control Loop
          </p>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            A battle-tested open platform for building high-agility autonomous rovers without custom CNC milling. Use your Android smartphone as the primary single-board computer and vision brain.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 via-blue-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* DISCOUNT PURCHASE BANNER */}
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 border-2 border-amber-500/50 rounded-3xl p-6 sm:p-10 shadow-2xl text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 px-4 py-1.5 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-bl-2xl shadow-md">
            ⚡ Special Deal
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-xs uppercase tracking-widest border border-amber-500/30">
            <span>DISCOUNT PURCHASE BUTTON</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Buy the TurboPi ROS2 Kit at the discounted price of $125 using our direct link:
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Get the full Mecanum chassis, expansion motor board, 2-DOF pan-tilt servos, battery cradle, and hardware mounts directly delivered with Amazon Prime buyer protection.
          </p>

          <div className="pt-2">
            <a
              href="https://amzn.to/3TREtON"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-base sm:text-lg shadow-xl shadow-amber-500/30 transition-all transform hover:scale-105 active:scale-95 border border-amber-300"
            >
              <span className="text-xl">👉</span>
              <span>Click Here to Buy for $125 on Amazon</span>
              <ExternalLink className="w-5 h-5 ml-1" />
            </a>
          </div>
        </div>

        {/* HARDWARE EVALUATION & ARCHITECTURE OVERVIEW */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Hardware Evaluation &amp; Architecture Overview</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                The Hiwonder TurboPi kit is a practical chassis choice if you want to skip manual hardware fabrication and get straight to software integration.
              </p>
            </div>
          </div>

          {/* System Layout Diagram */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>System Layout</span>
              </h3>
              <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                Data &amp; Power Bus
              </span>
            </div>

            <div className="p-4 sm:p-6 bg-slate-950 rounded-xl border border-slate-800/80 overflow-x-auto">
              <div className="min-w-[650px] flex items-center justify-between text-xs sm:text-sm font-mono gap-2 text-center">
                <div className="p-3.5 bg-blue-950/60 border border-blue-500/40 rounded-xl text-blue-200 flex-1 shadow-md">
                  <div className="font-bold text-white">[ Phone Camera / Termux ROS2 ]</div>
                  <div className="text-[10px] text-blue-400 mt-1">Vision Inference &amp; Nodes</div>
                </div>

                <div className="text-amber-400 font-bold px-2 flex flex-col items-center">
                  <span className="text-[11px] text-amber-300">(Serial / USB-OTG)</span>
                  <span>──────▶</span>
                </div>

                <div className="p-3.5 bg-purple-950/60 border border-purple-500/40 rounded-xl text-purple-200 flex-1 shadow-md">
                  <div className="font-bold text-white">[ TurboPi Expansion Board ]</div>
                  <div className="text-[10px] text-purple-400 mt-1">PWM Driver &amp; Microcontroller</div>
                </div>

                <div className="text-amber-400 font-bold px-2 flex flex-col items-center">
                  <span className="text-[11px] text-amber-300">(Motor &amp; PWM Bus)</span>
                  <span>──────▶</span>
                </div>

                <div className="p-3.5 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-200 flex-1 shadow-md">
                  <div className="font-bold text-white">[ Mecanum Motors &amp; 2-DOF Pan-Tilt Servos ]</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Physical Actuation</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hardware Capability Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3 hover:border-blue-500/40 transition-colors">
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 w-fit">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-white">Mecanum Omnidirectional Chassis</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Allows strafing and 360° zero-radius turning, giving your navigation models higher maneuverability in tight indoor spaces.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3 hover:border-amber-500/40 transition-colors">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 w-fit">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-white">2-DOF Pan-Tilt Camera Mount</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Enables the onboard vision model to pan and tilt independent of vehicle heading, keeping targets locked in frame.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3 hover:border-emerald-500/40 transition-colors">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 w-fit">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-white">ROS2 &amp; Python Native</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Built from the ground up for ROS2 node architecture, making it compatible with modular AI control loops.
              </p>
            </div>
          </div>
        </div>

        {/* HOW TO USE YOUR PHONE AS THE AUTONOMOUS AI BRAIN */}
        <div className="space-y-8 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">How to Use Your Phone as the Autonomous AI Brain</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                If you purchase the ~$125 bare kit (without a Raspberry Pi included), you can use your Android smartphone directly as the primary SBC (Single Board Computer) and vision brain.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-300 font-black text-xs rounded-full border border-blue-500/30">
                    Step 1
                  </span>
                  <span className="text-xs text-slate-500 font-mono">Hardware Link</span>
                </div>
                <h3 className="text-lg font-black text-white">1. Phone-to-Chassis Serial Link</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Plug the Android phone into the TurboPi expansion board using a USB-OTG adapter cable.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Android's Linux kernel exposes the board's serial bridge (typically <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">/dev/ttyUSB0</code> or <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">/dev/ttyACM0</code>).</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 font-black text-xs rounded-full border border-emerald-500/30">
                    Step 2
                  </span>
                  <span className="text-xs text-slate-500 font-mono">Termux &amp; ROS2</span>
                </div>
                <h3 className="text-lg font-black text-white">2. Software Routing via Termux &amp; ROS2</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Run Termux on the phone with a ROS2 environment installed (e.g., ROS2 Humble inside PRoot Ubuntu).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>The phone's ROS2 node reads vision frames from the phone's native camera or the 2-DOF USB camera and publishes target bounding boxes.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Motor drive vectors (<code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">/cmd_vel</code>) and pan-tilt servo commands are sent directly down the USB-OTG line to the TurboPi motor driver controller.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 font-black text-xs rounded-full border border-purple-500/30">
                    Step 3
                  </span>
                  <span className="text-xs text-slate-500 font-mono">Council Architecture</span>
                </div>
                <h3 className="text-lg font-black text-white">3. AI Council Directives</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Local Loop (On-Phone):</strong> OpenCV or lightweight ONNX models run locally on the phone at 30 FPS for obstacle avoidance and target centering.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Strategic Loop (AI Council):</strong> Every few seconds, high-resolution visual frames and sensor telemetry are sent to your AI Council API. The Council evaluates the tactical scene and responds with high-level mission goals (<code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">PATROL_SECTOR_A</code>, <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">ACQUIRE_TARGET</code>, <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">REPOSITION_PAN_TILT</code>), which the phone translates into low-level wheel velocities.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* NEED HELP BUILDING OR DEBUGGING? (AI ROBOT STUDIO SUPPORT) */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/60 border-2 border-blue-500/40 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>AI Robot Studio Support</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Need Help Building or Debugging?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              If you need assistance setting up your phone brain, flashing the microcontroller, or debugging your code:
            </p>
            <p className="text-sm font-semibold text-blue-300">
              Head over to our AI Robot Studio (also listed under Ai Studio Robots). Inside the AI Robot Studio, you can access specialized Engineering AIs that are equipped to help you build and configure your robot.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 space-y-2">
              <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg w-fit">
                <Wrench className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-white text-sm">Technical Questions</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ask technical questions about hardware wiring or software commands.
              </p>
            </div>

            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 space-y-2">
              <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg w-fit">
                <Radio className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-white text-sm">Photo Inspection</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Upload photos of your hardware setup for instant visual AI inspection.
              </p>
            </div>

            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 space-y-2">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg w-fit">
                <MessageSquareCode className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-white text-sm">Code Diagnostics</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Upload code snippets to diagnose ROS2 or Python issues in seconds.
              </p>
            </div>

            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 space-y-2">
              <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg w-fit">
                <Smartphone className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-white text-sm">Phone-Brain Setup</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Get step-by-step assistance with setting up the phone-as-brain architecture.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-slate-800">
            <button
              onClick={() =>
                onOpenInStudio(
                  'I need step-by-step technical assistance configuring the TurboPi ROS2 Kit with an Android smartphone as the primary AI brain via Termux USB-OTG.'
                )
              }
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Launch AI Robot Studio Engineer</span>
            </button>

            <a
              href="https://amzn.to/3TREtON"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2"
            >
              <span>Order TurboPi Kit ($125)</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href="tel:2146246860"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-sm transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Call 24/7 Hotline: (214) 624-6860</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
