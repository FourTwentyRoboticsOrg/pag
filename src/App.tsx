/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Breadcrumbs } from './components/Breadcrumbs';
import { Hero } from './components/Hero';
import { MissionSection } from './components/MissionSection';
import { TurboPiSection } from './components/TurboPiSection';
import { RoboUnitSection } from './components/RoboUnitSection';
import { RobotProjectsSection } from './components/RobotProjectsSection';
import { AiRobotStudio } from './components/AiRobotStudio';
import { IeatbaddSection } from './components/IeatbaddSection';
import { DonationHub } from './components/DonationHub';
import { GmailModal } from './components/GmailModal';
import { TutorialSeries } from './components/TutorialSeries';
import { CorporateRosterSection } from './components/CorporateRosterSection';
import { Footer } from './components/Footer';
import {
  UserAccount,
  DonationPledge,
  OpenSourceRobotProject,
  GitHubAccount,
  GitHubRepository,
  SavedRobotDesign,
} from './types';
import { GitHubSyncModal } from './components/GitHubSyncModal';
import { GitHubService } from './services/githubService';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('mission');

  // Auth state (Firebase Auth support + local fallback)
  const [user, setUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('420_robotics_user');
    return saved ? JSON.parse(saved) : null;
  });

  // GitHub OAuth & Repository Sync state
  const [gitHubAccount, setGitHubAccount] = useState<GitHubAccount | null>(() =>
    GitHubService.getSavedAccount()
  );
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepository | null>(() =>
    GitHubService.getSavedRepository()
  );
  const [savedDesigns, setSavedDesigns] = useState<SavedRobotDesign[]>(() =>
    GitHubService.getSavedDesigns()
  );
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState<boolean>(false);

  // Gmail Modal state
  const [isGmailModalOpen, setIsGmailModalOpen] = useState<boolean>(false);
  const [gmailRobotGuide, setGmailRobotGuide] = useState<OpenSourceRobotProject | null>(null);
  const [gmailDonationReceipt, setGmailDonationReceipt] = useState<DonationPledge | null>(null);
  const [gmailCustomSubject, setGmailCustomSubject] = useState<string | null>(null);
  const [gmailCustomBody, setGmailCustomBody] = useState<string | null>(null);

  // Studio initial prompt state
  const [studioPrompt, setStudioPrompt] = useState<string>('');

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSignIn = () => {
    // Simulates or uses Firebase Auth Google Sign-in
    const demoUser: UserAccount = {
      uid: 'google-auth-user-' + Date.now(),
      displayName: 'James Hastings',
      email: 'jameshastingsfirst@gmail.com',
      isMonthlySupporter: true,
      pledgeHistory: [],
    };
    setUser(demoUser);
    localStorage.setItem('420_robotics_user', JSON.stringify(demoUser));
    showToast('Signed in with Google as James Hastings');
  };

  const handleSignOut = () => {
    setUser(null);
    localStorage.removeItem('420_robotics_user');
    showToast('Signed out successfully');
  };

  const handleSavePledge = (pledge: DonationPledge) => {
    const existing = localStorage.getItem('420_robotics_pledges');
    const list: DonationPledge[] = existing ? JSON.parse(existing) : [];
    const updated = [pledge, ...list];
    localStorage.setItem('420_robotics_pledges', JSON.stringify(updated));

    if (user) {
      const updatedUser = {
        ...user,
        isMonthlySupporter: pledge.type === 'monthly' ? true : user.isMonthlySupporter,
        pledgeHistory: [pledge, ...(user.pledgeHistory || [])],
      };
      setUser(updatedUser);
      localStorage.setItem('420_robotics_user', JSON.stringify(updatedUser));
    }

    showToast(`Pledge saved! Thank you for supporting open-source robotics.`);
  };

  const openStudioWithPrompt = (prompt: string) => {
    setStudioPrompt(prompt);
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectForDonation = (_amount: number, _title: string) => {
    setActiveTab('donate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-700 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-sm font-bold">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onOpenGmailModal={() => {
          setGmailRobotGuide(null);
          setGmailDonationReceipt(null);
          setGmailCustomSubject(null);
          setGmailCustomBody(null);
          setIsGmailModalOpen(true);
        }}
      />

      {/* Breadcrumb Navigation Trail */}
      <Breadcrumbs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Hero Header */}
      <Hero onNavigate={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

      {/* Main Content Area based on activeTab */}
      <main className="flex-1">
        {activeTab === 'mission' && (
          <MissionSection
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenGmailModal={() => {
              setGmailRobotGuide(null);
              setGmailDonationReceipt(null);
              setGmailCustomSubject(null);
              setGmailCustomBody(null);
              setIsGmailModalOpen(true);
            }}
          />
        )}

        {activeTab === 'turbopi' && (
          <TurboPiSection
            onOpenInStudio={openStudioWithPrompt}
            onNavigateToStudio={() => {
              setActiveTab('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'robo-unit' && (
          <RoboUnitSection onOpenInStudio={openStudioWithPrompt} />
        )}

        {activeTab === 'robots' && (
          <RobotProjectsSection
            onSelectForDonation={handleSelectForDonation}
            onOpenGmailGuide={(robot) => {
              setGmailRobotGuide(robot);
              setGmailDonationReceipt(null);
              setGmailCustomSubject(null);
              setGmailCustomBody(null);
              setIsGmailModalOpen(true);
            }}
            onOpenInStudio={openStudioWithPrompt}
          />
        )}

        {activeTab === 'roster' && (
          <CorporateRosterSection />
        )}

        {activeTab === 'studio' && (
          <AiRobotStudio
            initialPrompt={studioPrompt}
            gitHubAccount={gitHubAccount}
            selectedRepo={selectedRepo}
            onOpenGitHubModal={() => setIsGitHubModalOpen(true)}
            onSaveDesignToGitHub={(design) => {
              setSavedDesigns(GitHubService.addSavedDesign(design));
              showToast(`Saved "${design.title}" to GitHub repo!`);
            }}
          />
        )}

        {activeTab === 'tutorial' && (
          <TutorialSeries
            onOpenGmailGuide={(subj, body) => {
              setGmailCustomSubject(subj);
              setGmailCustomBody(body);
              setGmailRobotGuide(null);
              setGmailDonationReceipt(null);
              setIsGmailModalOpen(true);
            }}
            onOpenInStudio={openStudioWithPrompt}
            onNavigateToDonation={() => {
              setActiveTab('donate');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'donate' && (
          <DonationHub
            user={user}
            onSignIn={handleSignIn}
            onOpenGmailReceipt={(pledge) => {
              setGmailDonationReceipt(pledge);
              setGmailRobotGuide(null);
              setGmailCustomSubject(null);
              setGmailCustomBody(null);
              setIsGmailModalOpen(true);
            }}
            onSavePledge={handleSavePledge}
          />
        )}

        {activeTab === 'ieatbadd' && (
          <IeatbaddSection
            onNavigateToStudio={() => {
              setActiveTab('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenInStudio={openStudioWithPrompt}
            onNavigateToDonate={() => {
              setActiveTab('donate');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Gmail Workspace Modal */}
      <GmailModal
        isOpen={isGmailModalOpen}
        onClose={() => {
          setIsGmailModalOpen(false);
          setGmailRobotGuide(null);
          setGmailDonationReceipt(null);
          setGmailCustomSubject(null);
          setGmailCustomBody(null);
        }}
        robotGuide={gmailRobotGuide}
        donationReceipt={gmailDonationReceipt}
        customSubject={gmailCustomSubject}
        customBody={gmailCustomBody}
      />

      {/* GitHub OAuth & Repo Sync Modal */}
      <GitHubSyncModal
        isOpen={isGitHubModalOpen}
        onClose={() => setIsGitHubModalOpen(false)}
        gitHubAccount={gitHubAccount}
        onConnectAccount={(acc) => {
          setGitHubAccount(acc);
          GitHubService.saveAccount(acc);
          showToast(`Connected GitHub account @${acc.username}!`);
        }}
        onDisconnectAccount={() => {
          setGitHubAccount(null);
          setSelectedRepo(null);
          GitHubService.saveAccount(null);
          GitHubService.saveRepository(null);
          showToast('Disconnected GitHub account.');
        }}
        selectedRepo={selectedRepo}
        onSelectRepository={(repo) => {
          setSelectedRepo(repo);
          GitHubService.saveRepository(repo);
        }}
        savedDesigns={savedDesigns}
        onSaveDesignSuccess={(design) => {
          setSavedDesigns(GitHubService.addSavedDesign(design));
          showToast(`Synced "${design.title}" to ${selectedRepo?.name || 'GitHub'}!`);
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

