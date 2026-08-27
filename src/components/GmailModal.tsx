import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle2, Loader2, Bot, ShieldCheck, ExternalLink } from 'lucide-react';
import { OpenSourceRobotProject, DonationPledge } from '../types';

interface GmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  robotGuide?: OpenSourceRobotProject | null;
  donationReceipt?: DonationPledge | null;
  customSubject?: string | null;
  customBody?: string | null;
}

export const GmailModal: React.FC<GmailModalProps> = ({
  isOpen,
  onClose,
  robotGuide,
  donationReceipt,
  customSubject,
  customBody,
}) => {
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sendResult, setSendResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (customSubject && customBody) {
      setSubject(customSubject);
      setBody(customBody);
    } else if (robotGuide) {
      setSubject(`[420 Robotics] Open-Source Build Guide: ${robotGuide.name}`);
      setBody(
        `Hi!\n\nHere is your official 420 Robotics Open-Source Build Guide for the ${robotGuide.name} (${robotGuide.tagline}).\n\nEstimated Cost: ${robotGuide.estimatedCost}\nBuild Time: ${robotGuide.buildTime}\nDifficulty: ${robotGuide.difficulty}\n\nBill of Materials (100% Off-The-Shelf):\n${robotGuide.partsList.map((p) => `• ${p}`).join('\n')}\n\nDescription:\n${robotGuide.description}\n\nRobots should belong to the people — not corporations.\n\nVisit 420 Robotics: https://420robotics.org`
      );
    } else if (donationReceipt) {
      setSubject(`[420 Robotics] Supporter Receipt & Impact Certificate`);
      setBody(
        `Dear ${donationReceipt.donorName},\n\nThank you for your pledge of $${donationReceipt.amount} (${donationReceipt.type}) to 420 Robotics!\n\nTarget Impact: ${donationReceipt.targetImpact}\nPledge ID: ${donationReceipt.id}\nDate: ${donationReceipt.timestamp}\n\n100% of your donation directly supports open-source robotics, hardware assistance for families, and community workshops.\n0% goes to corporate overhead or data selling.\n\nThank you for helping us build a world where technology and engineering innovation is truly for everyone.`
      );
    } else {
      setSubject(`Check out 420 Robotics — Built By People, For People`);
      setBody(
        `Hi,\n\nI wanted to share 420 Robotics with you. They're a nonprofit, open-source robotics project powered entirely by everyday people who believe technology should lift communities, not profit from them.\n\nAnyone can understand and use AI robotics using smartphones, GoPros, and free AI tools without needing money, degrees, or special equipment.\n\nSee their open-source robots or support the mission:\nhttps://420robotics.org`
      );
    }
  }, [robotGuide, donationReceipt, customSubject, customBody, isOpen]);

  if (!isOpen) return null;

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientEmail || !subject || !body) return;
    setIsSending(true);
    setError(null);
    setSendResult(null);

    try {
      const res = await fetch('/api/gmail/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientEmail,
          subject,
          body,
          emailType: robotGuide ? 'guide' : donationReceipt ? 'receipt' : 'invitation',
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to send email');
      }
      setSendResult(data);
    } catch (err: any) {
      console.error('Gmail send error:', err);
      setError(err?.message || 'Error communicating with Gmail endpoint');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center">
              <Mail className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Gmail Mission Outreach</h3>
              <p className="text-xs text-slate-400">Powered by Google Workspace Gmail API</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white font-bold">
            ✕
          </button>
        </div>

        {sendResult ? (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">Email Sent Successfully!</h4>
              <p className="text-xs text-slate-300 mt-1">
                {sendResult.message || `Dispatched to ${recipientEmail}`}
              </p>
              <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] text-blue-400 font-mono">
                <span>Mode: {sendResult.mode || 'preview_simulated'}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendEmail} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                Recipient Gmail Address
              </label>
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="friend@gmail.com"
                required
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                Email Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                Email Content
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={6}
                required
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-white font-mono leading-relaxed focus:outline-none focus:border-red-500"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs">
                {error}
              </div>
            )}

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>🔒 Uses Google Workspace Gmail API integration</span>
              <span className="text-emerald-400 font-bold">Verified</span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSending || !recipientEmail}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-lg shadow-red-600/30 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending via Gmail...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Gmail Email</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
