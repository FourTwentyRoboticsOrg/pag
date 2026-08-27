import React, { useState } from 'react';
import {
  Heart,
  Bot,
  Users,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  DollarSign,
  Share2,
  Lock,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { CORE_COPYWRITING, REAL_STORIES } from '../data/mockData';
import { DonationPledge, UserAccount } from '../types';

interface DonationHubProps {
  user: UserAccount | null;
  onSignIn: () => void;
  onOpenGmailReceipt: (pledge: DonationPledge) => void;
  onSavePledge: (pledge: DonationPledge) => void;
}

export const DonationHub: React.FC<DonationHubProps> = ({
  user,
  onSignIn,
  onOpenGmailReceipt,
  onSavePledge,
}) => {
  const { donationPage } = CORE_COPYWRITING;

  // Pledge Selection State
  const [selectedAmount, setSelectedAmount] = useState<number>(69);
  const [selectedType, setSelectedType] = useState<'one_time' | 'monthly'>('one_time');
  const [selectedImpactLabel, setSelectedImpactLabel] = useState<string>(
    'Fund a $69 Open-Source Robot Kit'
  );
  const [customAmountInput, setCustomAmountInput] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [donorName, setDonorName] = useState<string>(user?.displayName || 'Supporter');
  const [donorEmail, setDonorEmail] = useState<string>(
    user?.email || 'supporter@everydaypeople.org'
  );
  const [donorNote, setDonorNote] = useState<string>(
    'Proud to support open-source AI robotics for everyday people!'
  );
  const [pledgeSuccess, setPledgeSuccess] = useState<DonationPledge | null>(null);
  const [isSubmittingPledge, setIsSubmittingPledge] = useState<boolean>(false);

  // Filter for Real Stories
  const [storyCategory, setStoryCategory] = useState<string>('all');

  const handleQuickButton = (amount: number, label: string, isMonthly = false) => {
    setSelectedAmount(amount);
    setSelectedImpactLabel(label);
    setSelectedType(isMonthly ? 'monthly' : 'one_time');
    setIsModalOpen(true);
  };

  const handleConfirmPledge = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingPledge(true);

    const newPledge: DonationPledge = {
      id: `pledge-${Date.now()}`,
      amount: selectedAmount,
      type: selectedType,
      targetImpact: selectedImpactLabel,
      timestamp: new Date().toLocaleDateString(),
      donorName: donorName || 'Community Supporter',
      donorEmail: donorEmail || 'supporter@420robotics.org',
      note: donorNote,
    };

    onSavePledge(newPledge);

    // 1. Email Trigger - Send all pledge details to 420robotics.org@gmail.com
    try {
      await fetch('/api/gmail/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientEmail: '420robotics.org@gmail.com',
          subject: `New 420 Robotics Pledge ($${selectedAmount}) - ${newPledge.donorName}`,
          body: `
            <h3>New 420 Robotics Pledge Received!</h3>
            <p><strong>Name:</strong> ${newPledge.donorName}</p>
            <p><strong>Email:</strong> ${newPledge.donorEmail}</p>
            <p><strong>Amount:</strong> $${newPledge.amount} (${newPledge.type})</p>
            <p><strong>Target Impact:</strong> ${newPledge.targetImpact}</p>
            <p><strong>Note:</strong> ${newPledge.note || 'None'}</p>
            <p><strong>Pledge ID:</strong> ${newPledge.id}</p>
            <hr />
            <p>Official Campaign: https://givebutter.com/c/open-source-robotics-revolution-wxm1mj</p>
          `,
          emailType: 'pledge_notification',
        }),
      });

      // The donor still gets their Gmail receipt and build guide confirmation
      await fetch('/api/gmail/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientEmail: newPledge.donorEmail,
          subject: `[420 Robotics] Receipt & Build Guide Confirmation ($${newPledge.amount} Pledge)`,
          body: `
            <h3>Thank You, ${newPledge.donorName}!</h3>
            <p>We have registered your pledge of <strong>$${newPledge.amount}</strong> to support ${newPledge.targetImpact}.</p>
            <p>Your support helps put open-source robots into everyday people's hands.</p>
            <p><strong>Complete your donation on our official GiveButter campaign page:</strong><br />
              <a href="https://givebutter.com/c/open-source-robotics-revolution-wxm1mj">https://givebutter.com/c/open-source-robotics-revolution-wxm1mj</a>
            </p>
            <p>With gratitude,<br/>420 Robotics Community</p>
          `,
          emailType: 'receipt',
        }),
      });
    } catch (err) {
      console.error('Error dispatching pledge emails:', err);
    }

    setIsSubmittingPledge(false);

    // 3. Visual Flow - confirmation screen disappears smoothly
    setIsModalOpen(false);
    setPledgeSuccess(newPledge);

    // 2. Redirect instantly to your GiveButter campaign page
    const giveButterUrl = 'https://givebutter.com/c/open-source-robotics-revolution-wxm1mj';
    const newTab = window.open(giveButterUrl, '_blank');
    if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
      window.location.href = giveButterUrl;
    }
  };

  const filteredStories =
    storyCategory === 'all'
      ? REAL_STORIES
      : REAL_STORIES.filter((s) => s.category === storyCategory);

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen space-y-20">
      {/* 1. HERO & INTRO FOR DONATION PAGE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 text-red-400 border border-red-500/30 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4 fill-current" />
            <span>Donate to 420 Robotics</span>
          </div>
          <a
            href="https://givebutter.com/c/open-source-robotics-revolution-wxm1mj"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            <span>Official GiveButter Campaign</span>
          </a>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          {donationPage.headline}
        </h1>

        <div className="space-y-4 text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto text-left bg-slate-900/80 border border-slate-800 p-6 sm:p-8 rounded-2xl">
          {donationPage.subheadline.split('\n\n').map((para, i) => (
            <p key={i} className={i === 1 ? 'font-black text-white text-xl' : ''}>
              {para}
            </p>
          ))}
          {donationPage.missionExplanation.split('\n\n').map((para, i) => (
            <p
              key={`m-${i}`}
              className={i === 1 ? 'font-black text-red-400 text-lg border-t border-slate-800 pt-4 mt-4' : ''}
            >
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* 2. WHY YOUR DONATION MATTERS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600/10 via-slate-900 to-blue-600/10 border border-slate-800 rounded-2xl p-8 sm:p-12 space-y-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white">Why Your Donation Matters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span className="text-sm font-bold text-slate-200">
                You’re giving someone their first robot.
              </span>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <span className="text-sm font-bold text-slate-200">
                You’re giving a kid their first spark of inspiration.
              </span>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-sm font-bold text-slate-200">
                You’re giving a family a safer home.
              </span>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <span className="text-sm font-bold text-slate-200">
                You’re giving a community access to technology they’ve never had before.
              </span>
            </div>
          </div>
          <p className="text-xl font-black text-white pt-4">
            Most nonprofits talk about “impact.” <span className="text-red-500">We show it.</span>
          </p>
        </div>
      </section>

      {/* 3. REAL IMPACT NUMBERS (THE 6 METRIC CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">Real Impact Numbers</h2>
          <p className="text-sm font-semibold text-slate-400">
            {donationPage.closingSummary} — 100% open source, 0% corporate overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {donationPage.impactNumbers.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-red-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <p className="text-3xl font-black bg-gradient-to-r from-red-500 via-white to-blue-400 bg-clip-text text-transparent mb-2">
                  {item.stat}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHERE YOUR DONATION GOES (FINANCIAL TRANSPARENCY PILLARS) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
              Where Your Donation Goes
            </h2>
            <p className="text-sm text-slate-400">
              You’re not donating to a project. <span className="text-white font-bold">You’re investing in people.</span>
            </p>
          </div>

          {/* Visual Percentage Breakdown Bar */}
          <div className="w-full h-4 rounded-full bg-slate-950 overflow-hidden flex">
            {donationPage.whereItGoes.map((item, idx) => (
              <div
                key={idx}
                style={{ width: `${item.percentage}%` }}
                className={`${item.colorClass} h-full transition-all`}
                title={`${item.category} - ${item.percentage}%`}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {donationPage.whereItGoes.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex items-start gap-3"
              >
                <div className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${item.colorClass}`} />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{item.category}</h3>
                    <span className="text-xs font-black text-slate-400">{item.percentage}%</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STORIES YOUR DONATION MAKES POSSIBLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
            Stories Your Donation Makes Possible
          </h2>
          <p className="text-base text-slate-300">
            These aren’t dreams. <span className="text-white font-bold">These are real stories — made possible by donors.</span>
          </p>
        </div>

        {/* Story Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setStoryCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              storyCategory === 'all'
                ? 'bg-red-600 text-white'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            All Real Stories
          </button>
          <button
            onClick={() => setStoryCategory('safety')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              storyCategory === 'safety'
                ? 'bg-red-600 text-white'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Safety Robotics
          </button>
          <button
            onClick={() => setStoryCategory('education')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              storyCategory === 'education'
                ? 'bg-red-600 text-white'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Youth & Workshops
          </button>
          <button
            onClick={() => setStoryCategory('community')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              storyCategory === 'community'
                ? 'bg-red-600 text-white'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Community Leaders
          </button>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStories.map((story) => (
            <div
              key={story.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 h-48 sm:h-auto relative bg-slate-950">
                <img
                  src={story.imageUrl}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/90 text-[10px] font-bold text-white border border-slate-700">
                  {story.location}
                </div>
              </div>

              <div className="sm:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-black text-white">{story.title}</h3>
                  <p className="text-xs font-bold text-red-400 mb-3">{story.subtitle}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{story.story}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                  <div>
                    <p className="text-[10px] text-slate-400">Robot Built</p>
                    <p className="font-bold text-blue-400">{story.robotUsed}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400">Hardware Cost</p>
                    <p className="font-bold text-emerald-400">{story.hardwareCost}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. COPY-PASTE DONATION BUTTONS & INTERACTIVE TIER CHECKOUT */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 space-y-10 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-black text-white">Choose Your Impact</h2>
            <p className="text-sm text-slate-400">
              {donationPage.createsAccess}
            </p>
          </div>

          {/* PRIMARY BUTTONS */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center">
              Primary Action Buttons
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                onClick={() => handleQuickButton(69, 'Donate Now')}
                className="py-4 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-sm shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>Donate Now</span>
              </button>
              <button
                onClick={() => handleQuickButton(20, 'Support Open Robotics')}
                className="py-4 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4" />
                <span>Support Open Robotics</span>
              </button>
              <button
                onClick={() => handleQuickButton(15, 'Help Keep AI Free')}
                className="py-4 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Help Keep AI Free</span>
              </button>
              <button
                onClick={() => handleQuickButton(69, 'Give a Robot to a Family')}
                className="py-4 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Give a Robot to a Family</span>
              </button>
            </div>
          </div>

          {/* MONTHLY SUPPORT BUTTONS */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center">
              Monthly Support Circle
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleQuickButton(10, 'Become a Monthly Donor', true)}
                className="py-4 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>Become a Monthly Donor ($10/mo)</span>
              </button>
              <button
                onClick={() =>
                  handleQuickButton(25, 'Join the Robotics Support Circle', true)
                }
                className="py-4 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4 text-blue-400" />
                <span>Join the Robotics Support Circle ($25/mo)</span>
              </button>
            </div>
          </div>

          {/* IMPACT SPECIFIC BUTTONS */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center">
              Direct Hardware & Youth Impact
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => handleQuickButton(69, 'Fund a $69 Robot')}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-red-500/50 text-left transition-all group"
              >
                <p className="text-2xl font-black text-red-500">$69</p>
                <p className="text-sm font-bold text-white group-hover:text-red-400">
                  Fund a $69 Robot
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Puts a full patrol or assistive robot kit into a family's hands.
                </p>
              </button>

              <button
                onClick={() => handleQuickButton(20, 'Sponsor a Community Build')}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 text-left transition-all group"
              >
                <p className="text-2xl font-black text-blue-400">$20</p>
                <p className="text-sm font-bold text-white group-hover:text-blue-400">
                  Sponsor a Community Build
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Provides electronics and testing hardware for a neighborhood workshop.
                </p>
              </button>

              <button
                onClick={() => handleQuickButton(5, 'Help a Kid Learn Robotics')}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 text-left transition-all group"
              >
                <p className="text-2xl font-black text-emerald-400">$5</p>
                <p className="text-sm font-bold text-white group-hover:text-emerald-400">
                  Help a Kid Learn Robotics
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Buys batteries, sensors, and supplies for a young beginner.
                </p>
              </button>
            </div>
          </div>

          {/* Custom Amount Entry */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase text-slate-400">Custom Amount:</span>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  $
                </span>
                <input
                  type="number"
                  min="1"
                  placeholder="69"
                  value={customAmountInput}
                  onChange={(e) => setCustomAmountInput(e.target.value)}
                  className="w-24 bg-slate-950 border border-slate-800 rounded-lg py-2 pl-7 pr-3 text-sm font-bold text-white focus:outline-none focus:border-red-500"
                />
              </div>
              <button
                onClick={() => {
                  const val = parseInt(customAmountInput, 10);
                  if (val > 0) {
                    handleQuickButton(val, `Custom Support of $${val}`);
                  }
                }}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
              >
                Set
              </button>
            </div>

            <div className="text-right">
              <p className="text-xs text-slate-400">
                100% of your pledge supports open-source robotics.
              </p>
              <p className="text-xs font-bold text-emerald-400">
                🔒 Protected by Firebase Auth & Google Identity
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL EMOTIONAL CLOSE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-8">
        <div className="bg-gradient-to-tr from-slate-900 via-slate-900 to-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Thank You for Building the Future With Us
          </h3>
          <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {donationPage.finalClose.split('\n\n').map((para, i) => (
              <p
                key={i}
                className={i === 2 ? 'font-black text-white text-xl text-red-400 pt-4 border-t border-slate-800' : ''}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* DONATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500 fill-current" />
                <h3 className="text-lg font-black text-white">Complete Your Pledge</h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-950 rounded-xl p-4 border border-slate-800/80 text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">
                {selectedImpactLabel}
              </p>
              <p className="text-3xl font-black text-red-500 my-1">
                ${selectedAmount}{' '}
                <span className="text-sm text-slate-400 font-semibold">
                  {selectedType === 'monthly' ? '/ month' : 'one-time'}
                </span>
              </p>
              <p className="text-xs text-emerald-400 font-bold">
                100% directly funds open-source hardware & community guides
              </p>
            </div>

            <form onSubmit={handleConfirmPledge} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  required
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Your Email (For Gmail Receipt & Build Guides)
                </label>
                <input
                  type="email"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  required
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                  Note to Community Builders (Optional)
                </label>
                <textarea
                  value={donorNote}
                  onChange={(e) => setDonorNote(e.target.value)}
                  rows={2}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                />
              </div>

              {!user && (
                <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-800/60 text-xs text-blue-300 flex items-center justify-between">
                  <span>Sign in with Google to save your pledge to Firebase Auth & Firestore</span>
                  <button
                    type="button"
                    onClick={onSignIn}
                    className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold"
                  >
                    Sign In
                  </button>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingPledge}
                  className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-sm shadow-lg shadow-red-600/30 transition-all flex items-center gap-1.5"
                >
                  <Heart className="w-4 h-4 fill-current text-white" />
                  <span>
                    {isSubmittingPledge
                      ? 'Confirming...'
                      : `Confirm Pledge ($${selectedAmount})`}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PLEDGE SUCCESS NOTIFICATION MODAL */}
      {pledgeSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-center space-y-6 shadow-2xl animate-in fade-in duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-white">Thank You, {pledgeSuccess.donorName}!</h3>
              <p className="text-sm text-slate-300 mt-2">
                Your pledge of <span className="text-emerald-400 font-bold">${pledgeSuccess.amount}</span> ({pledgeSuccess.targetImpact}) helps put real open-source robots into everyday people's hands.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-left text-xs space-y-1">
              <p className="text-slate-400">Pledge ID: <span className="text-white font-mono">{pledgeSuccess.id}</span></p>
              <p className="text-slate-400">Email: <span className="text-white">{pledgeSuccess.donorEmail}</span></p>
              <p className="text-slate-400">Status: <span className="text-emerald-400 font-bold">100% Open-Source Allocation</span></p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://givebutter.com/c/open-source-robotics-revolution-wxm1mj"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-red-600/30"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>GiveButter Page</span>
              </a>

              <button
                onClick={() => {
                  const saved = pledgeSuccess;
                  setPledgeSuccess(null);
                  onOpenGmailReceipt(saved);
                }}
                className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <Mail className="w-4 h-4" />
                <span>Email Gmail Receipt</span>
              </button>
            </div>

            <button
              onClick={() => setPledgeSuccess(null)}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
