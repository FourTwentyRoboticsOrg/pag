import React, { useState, useEffect } from 'react';
import {
  GitBranch,
  GitCommit,
  FolderGit2,
  CheckCircle2,
  LogOut,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Key,
  Plus,
  AlertCircle,
  FileCode,
  FileText,
  Sparkles,
  Lock,
  Unlock,
  Github
} from 'lucide-react';
import { GitHubAccount, GitHubRepository, SavedRobotDesign } from '../types';

interface GitHubSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  gitHubAccount: GitHubAccount | null;
  onConnectGitHub: (account: GitHubAccount) => void;
  onDisconnectGitHub: () => void;
  selectedRepo: GitHubRepository | null;
  onSelectRepo: (repo: GitHubRepository | null) => void;
  savedDesigns: SavedRobotDesign[];
  onSaveDesignToGitHub: (design: SavedRobotDesign) => void;
}

export const GitHubSyncModal: React.FC<GitHubSyncModalProps> = ({
  isOpen,
  onClose,
  gitHubAccount,
  onConnectGitHub,
  onDisconnectGitHub,
  selectedRepo,
  onSelectRepo,
  savedDesigns,
  onSaveDesignToGitHub,
}) => {
  const [activeTab, setActiveTab] = useState<'auth' | 'repos' | 'designs'>('auth');
  const [patInput, setPatInput] = useState<string>('');
  const [isLoadingRepos, setIsLoadingRepos] = useState<boolean>(false);
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [repoError, setRepoError] = useState<string | null>(null);

  // New repo creation state
  const [newRepoName, setNewRepoName] = useState<string>('420-robotics-ai-designs');
  const [newRepoDesc, setNewRepoDesc] = useState<string>('AI-generated open-source robotics designs, BOMs, and Arduino controllers');
  const [newRepoPrivate, setNewRepoPrivate] = useState<boolean>(false);
  const [isCreatingRepo, setIsCreatingRepo] = useState<boolean>(false);

  // OAuth Callback URL display
  const [oauthCallbackUrl, setOauthCallbackUrl] = useState<string>('');
  const [oauthStatus, setOauthStatus] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOauthCallbackUrl(`${window.location.origin}/auth/github/callback`);
    }
  }, []);

  // When opening modal, switch to repos tab if account is already connected
  useEffect(() => {
    if (isOpen && gitHubAccount) {
      setActiveTab('repos');
      fetchRepositories(gitHubAccount.accessToken);
    } else if (isOpen) {
      setActiveTab('auth');
    }
  }, [isOpen, gitHubAccount]);

  // Listen for OAuth postMessage from popup
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'GITHUB_AUTH_SUCCESS' && event.data?.data) {
        const authData = event.data.data;
        const account: GitHubAccount = {
          username: authData.username || 'community-roboticist',
          avatarUrl: authData.avatarUrl,
          profileUrl: authData.profileUrl,
          accessToken: authData.accessToken,
          authType: authData.authType || 'oauth',
          connectedAt: authData.connectedAt || new Date().toISOString(),
        };
        onConnectGitHub(account);
        setOauthStatus(`Connected as @${account.username}!`);
        setActiveTab('repos');
        fetchRepositories(account.accessToken);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onConnectGitHub]);

  const handleOAuthConnect = async () => {
    try {
      setOauthStatus('Opening GitHub authorization window...');
      const res = await fetch('/api/auth/github/url');
      const data = await res.json();
      if (data.url) {
        const popup = window.open(
          data.url,
          'github_oauth',
          'width=600,height=700,status=yes,scrollbars=yes'
        );
        if (!popup) {
          alert('Popup blocked by browser. Please allow popups to connect your GitHub account.');
          setOauthStatus(null);
        }
      } else {
        setOauthStatus('Could not generate OAuth URL.');
      }
    } catch (err) {
      console.error('OAuth error:', err);
      setOauthStatus('Error initiating GitHub OAuth flow.');
    }
  };

  const handlePatConnect = async (tokenToUse?: string) => {
    const token = tokenToUse || patInput.trim();
    if (!token) return;

    try {
      setOauthStatus('Verifying GitHub Access Token...');
      const res = await fetch('/api/github/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await res.json();
      if (data.success && data.account) {
        onConnectGitHub(data.account);
        setOauthStatus(`Connected as @${data.account.username}!`);
        setPatInput('');
        setActiveTab('repos');
        fetchRepositories(data.account.accessToken);
      } else {
        alert(data.error || 'Invalid GitHub token. Please try again.');
        setOauthStatus(null);
      }
    } catch (err: any) {
      alert('Error verifying GitHub token: ' + err.message);
      setOauthStatus(null);
    }
  };

  const fetchRepositories = async (token: string) => {
    setIsLoadingRepos(true);
    setRepoError(null);
    try {
      const res = await fetch('/api/github/repos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, action: 'list' }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.repositories)) {
        setRepositories(data.repositories);
        // Automatically select default repository if none selected yet
        if (!selectedRepo && data.repositories.length > 0) {
          onSelectRepo(data.repositories[0]);
        }
      } else {
        setRepoError(data.error || 'Could not load repositories');
      }
    } catch (err: any) {
      setRepoError('Error fetching repositories: ' + err.message);
    } finally {
      setIsLoadingRepos(false);
    }
  };

  const handleCreateRepository = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gitHubAccount || !newRepoName.trim()) return;

    setIsCreatingRepo(true);
    try {
      const res = await fetch('/api/github/repos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: gitHubAccount.accessToken,
          action: 'create',
          repoName: newRepoName.trim(),
          description: newRepoDesc.trim(),
          isPrivate: newRepoPrivate,
        }),
      });

      const data = await res.json();
      if (data.success && data.repository) {
        setRepositories((prev) => [data.repository, ...prev]);
        onSelectRepo(data.repository);
        alert(`Repository "${data.repository.fullName}" created and selected!`);
      } else {
        alert(data.error || 'Failed to create repository.');
      }
    } catch (err: any) {
      alert('Error creating repository: ' + err.message);
    } finally {
      setIsCreatingRepo(false);
    }
  };

  const handleSyncSampleDesign = async () => {
    if (!gitHubAccount || !selectedRepo) {
      alert('Please connect your GitHub account and select a repository first.');
      return;
    }

    const sampleDesign: SavedRobotDesign = {
      id: 'design-' + Date.now(),
      title: 'Solar Household Mail Rover Controller',
      description: 'Zero-to-robot $19.70 ESP32 motor driver & solar battery monitoring script',
      type: 'code_snippet',
      fileName: 'solar_mail_rover_esp32.ino',
      codeLanguage: 'cpp',
      repositoryFullName: selectedRepo.fullName,
      syncedAt: new Date().toISOString(),
      authorUsername: gitHubAccount.username,
      contentMarkdown: `# 420 Robotics Open Source Design: Solar Household Mail Rover
**Target Cost**: $19.70
**Author**: @${gitHubAccount.username}

## Circuit Diagram & Pinout
- Left DC Motor PWM -> GPIO 18
- Right DC Motor PWM -> GPIO 19
- Solar ADC Battery Sensor -> GPIO 34
- Camera ESP32-CAM Serial RX/TX -> GPIO 3/1
`,
      codeSnippet: `// 420 Robotics Open-Source Firmware v1.0
// Community Solar Household Rover
#include <Arduino.h>

#define PIN_MOTOR_LEFT_PWM 18
#define PIN_MOTOR_RIGHT_PWM 19
#define PIN_SOLAR_SENSOR 34

void setup() {
  Serial.begin(115200);
  pinMode(PIN_MOTOR_LEFT_PWM, OUTPUT);
  pinMode(PIN_MOTOR_RIGHT_PWM, OUTPUT);
  Serial.println("420 Robotics Chief Engineering System Booted.");
}

void loop() {
  int batteryVolts = analogRead(PIN_SOLAR_SENSOR);
  Serial.printf("Solar Battery Reading: %d mV\\n", batteryVolts);
  delay(1000);
}
`,
    };

    onSaveDesignToGitHub(sampleDesign);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-blue-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  GitHub Repository Sync
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] font-mono text-blue-300 font-bold uppercase">
                  Open Source Code & Blueprint Library
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Authenticate & sync AI-generated robotics blueprints, wiring diagrams, and code snippets directly to your personal repository.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {gitHubAccount && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>@{gitHubAccount.username}</span>
              </div>
            )}
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-6">
          <button
            onClick={() => setActiveTab('auth')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'auth'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>1. Authentication & Account</span>
          </button>

          <button
            onClick={() => setActiveTab('repos')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'repos'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>2. Repository Target</span>
            {selectedRepo && (
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                {selectedRepo.name}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('designs')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'designs'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>3. Synced Designs & Snippets</span>
            <span className="px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px]">
              {savedDesigns.length}
            </span>
          </button>
        </div>

        {/* Tab 1: Authentication & Account Management */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'auth' && (
            <div className="space-y-6 max-w-2xl mx-auto">
              {/* Current Account Status Box */}
              {gitHubAccount ? (
                <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={gitHubAccount.avatarUrl || 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'}
                      alt={gitHubAccount.username}
                      className="w-12 h-12 rounded-full border-2 border-emerald-500/40"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-white">@{gitHubAccount.username}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase">
                          {gitHubAccount.authType === 'oauth' ? 'OAuth Connected' : 'PAT Token Connected'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Connected on {new Date(gitHubAccount.connectedAt).toLocaleDateString()} • Ready to sync AI designs
                      </p>
                    </div>
                  </div>

                  {/* Explicit Unsync Button - directly addresses "un sync my git hub that wrong one" */}
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to unsync and disconnect this GitHub account?')) {
                        onDisconnectGitHub();
                        setOauthStatus(null);
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 transition-all flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4 text-red-400" />
                    <span>Unsync & Disconnect Account</span>
                  </button>
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    No GitHub account connected yet. Choose an authentication method below to start saving your open-source robot blueprints.
                  </span>
                </div>
              )}

              {/* Option A: 1-Click OAuth Popup Auth */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-blue-400" />
                      <span>Option A: Connect with GitHub OAuth Popup</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Opens the official GitHub authorization window. Safest method for personal repositories.
                    </p>
                  </div>
                  <button
                    onClick={handleOAuthConnect}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2"
                  >
                    <FolderGit2 className="w-4 h-4" />
                    <span>{gitHubAccount ? 'Re-authenticate OAuth' : 'Connect with GitHub OAuth'}</span>
                  </button>
                </div>

                {oauthStatus && (
                  <p className="text-xs font-mono text-emerald-400 bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-500/30">
                    {oauthStatus}
                  </p>
                )}

                {/* Developer callback URI info */}
                <div className="pt-3 border-t border-slate-900">
                  <p className="text-[10px] text-slate-500 font-mono">
                    Developer OAuth Callback URL: <code className="text-slate-300 select-all">{oauthCallbackUrl}</code>
                  </p>
                </div>
              </div>

              {/* ULTRA PROMINENT: 1-Click Free Community Demo Mode (No API Key Required!) */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-emerald-500/15 border-2 border-amber-500/40 shadow-lg space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-xl bg-amber-500/20 text-amber-300">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                    </span>
                    <div>
                      <h4 className="text-sm font-extrabold text-white">
                        ⚡ Having Trouble Getting an API Key? Use Instant Community Mode!
                      </h4>
                      <p className="text-xs text-amber-200/90">
                        No GitHub Token or API Key required! Test syncing blueprints, creating repositories, and saving Arduino code instantly.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handlePatConnect('ghp_preview_simulated_token_' + Date.now())}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center gap-2 hover:scale-[1.02]"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>1-Click Test Without Any API Key!</span>
                  </button>
                </div>
              </div>

              {/* Option B: Personal Access Token (PAT) with 15-Second Guide */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-5">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Key className="w-4 h-4 text-amber-400" />
                    <span>Option B: Connect with GitHub Personal Access Token (PAT)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Paste a GitHub token starting with <code className="text-amber-300 font-mono">ghp_</code> below.
                  </p>
                </div>

                {/* Step-by-Step 15-Second Token Helper Box */}
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-700/80 space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <span>💡 15-Second Guide: How to generate your free GitHub API Key</span>
                    </span>
                    <a
                      href="https://github.com/settings/tokens/new?scopes=repo,user&description=420+Robotics+Open+Source+Studio"
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                    >
                      <span>1. Open GitHub Token Generator (Scopes Pre-Selected)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] text-slate-300">
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                      <span className="font-bold text-blue-400">Step 1:</span> Click the blue button above. It opens GitHub with <code className="text-emerald-300 font-mono">repo</code> &amp; <code className="text-emerald-300 font-mono">user</code> boxes already checked for you.
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                      <span className="font-bold text-blue-400">Step 2:</span> Scroll straight to the bottom of GitHub's page and click the green <span className="font-bold text-emerald-300">Generate token</span> button.
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                      <span className="font-bold text-blue-400">Step 3:</span> Copy your new <code className="text-amber-300 font-mono">ghp_...</code> token from GitHub and paste it into the box below!
                    </div>
                  </div>
                </div>

                {/* Token Input Bar */}
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={patInput}
                    onChange={(e) => setPatInput(e.target.value)}
                    placeholder="Paste your GitHub token here (ghp_xxxxxxxxxxxxxxxxxxxxxxxx...)"
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                  />
                  <button
                    onClick={() => handlePatConnect()}
                    disabled={!patInput.trim()}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs transition-all shadow-md"
                  >
                    Verify &amp; Connect Token
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Repository Target Selection & Creation */}
          {activeTab === 'repos' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              {!gitHubAccount ? (
                <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                  <h4 className="text-sm font-bold text-white">Please Connect Your GitHub Account First</h4>
                  <p className="text-xs text-slate-400">
                    You need to authenticate in Tab 1 before selecting or creating a repository.
                  </p>
                  <button
                    onClick={() => setActiveTab('auth')}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
                  >
                    Go to Authentication
                  </button>
                </div>
              ) : (
                <>
                  {/* Current Selected Repo Badge & Unsync Repo button */}
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-slate-400 uppercase">Active Target Repository</p>
                      {selectedRepo ? (
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-bold text-emerald-400 font-mono">{selectedRepo.fullName}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-900 text-slate-300 border border-slate-700">
                            {selectedRepo.private ? 'Private' : 'Public Open-Source'}
                          </span>
                        </div>
                      ) : (
                        <p className="text-xs text-amber-300 font-medium mt-1">No repository selected yet. Choose one below.</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => fetchRepositories(gitHubAccount.accessToken)}
                        disabled={isLoadingRepos}
                        className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-700"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRepos ? 'animate-spin' : ''}`} />
                        <span>Refresh Repos</span>
                      </button>

                      {selectedRepo && (
                        <button
                          onClick={() => onSelectRepo(null)}
                          className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-semibold border border-red-500/30"
                        >
                          Unselect Repo
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Create New Repository Box */}
                  <form onSubmit={handleCreateRepository} className="p-5 rounded-2xl bg-slate-950 border border-blue-500/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-white flex items-center gap-2">
                        <Plus className="w-4 h-4 text-blue-400" />
                        <span>Create New Open-Source Robotics Repository</span>
                      </h4>
                      <span className="text-[10px] text-slate-400">Auto-initialized with README.md</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1">Repository Name</label>
                        <input
                          type="text"
                          value={newRepoName}
                          onChange={(e) => setNewRepoName(e.target.value)}
                          placeholder="e.g. 420-robotics-ai-designs"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1">Visibility</label>
                        <button
                          type="button"
                          onClick={() => setNewRepoPrivate(!newRepoPrivate)}
                          className={`w-full py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                            newRepoPrivate
                              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                              : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                          }`}
                        >
                          {newRepoPrivate ? (
                            <>
                              <Lock className="w-3.5 h-3.5" />
                              <span>Private Repository</span>
                            </>
                          ) : (
                            <>
                              <Unlock className="w-3.5 h-3.5" />
                              <span>Public Open-Source (Recommended)</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-slate-400 block mb-1">Description</label>
                      <input
                        type="text"
                        value={newRepoDesc}
                        onChange={(e) => setNewRepoDesc(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isCreatingRepo}
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md"
                    >
                      {isCreatingRepo ? 'Creating Repository on GitHub...' : 'Create & Select This Repository'}
                    </button>
                  </form>

                  {/* Existing Repositories List */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Your GitHub Repositories ({repositories.length})
                    </h4>

                    {repoError && (
                      <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs">
                        {repoError}
                      </div>
                    )}

                    {isLoadingRepos ? (
                      <div className="p-8 text-center text-slate-400 text-xs">
                        Loading your GitHub repositories...
                      </div>
                    ) : repositories.length === 0 ? (
                      <div className="p-6 text-center bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400">
                        No repositories found. Create one above to get started!
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
                        {repositories.map((repo) => {
                          const isSelected = selectedRepo?.fullName === repo.fullName;
                          return (
                            <div
                              key={repo.fullName}
                              onClick={() => onSelectRepo(repo)}
                              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                                isSelected
                                  ? 'bg-blue-600/15 border-blue-400 shadow-lg'
                                  : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs font-bold text-white font-mono truncate max-w-[180px]">
                                    {repo.name}
                                  </span>
                                  {isSelected && (
                                    <span className="px-2 py-0.5 rounded bg-blue-500 text-white text-[9px] font-bold">
                                      SELECTED
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-400 line-clamp-1">
                                  {repo.description || 'No description'}
                                </p>
                              </div>

                              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-900 text-[10px] text-slate-500">
                                <span>{repo.private ? 'Private' : 'Public'}</span>
                                <a
                                  href={repo.htmlUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="text-blue-400 hover:underline flex items-center gap-1"
                                >
                                  <span>GitHub</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Tab 3: Synced AI Designs Library */}
          {activeTab === 'designs' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <h4 className="text-sm font-bold text-white">Synced AI Robotics Library</h4>
                  <p className="text-xs text-slate-400">
                    {selectedRepo
                      ? `Saving files directly to: ${selectedRepo.fullName}`
                      : 'Connect and select a target repository above to sync designs.'}
                  </p>
                </div>

                <button
                  onClick={handleSyncSampleDesign}
                  disabled={!gitHubAccount || !selectedRepo}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sync Sample $19 Rover Snippet</span>
                </button>
              </div>

              {savedDesigns.length === 0 ? (
                <div className="p-10 text-center bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <FileCode className="w-10 h-10 text-slate-600 mx-auto" />
                  <h4 className="text-sm font-bold text-white">No Synced Designs Yet</h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    Use the <b>420 Robotics Chief Engineering Studio</b> or the button above to generate and commit Arduino code, wiring diagrams, and build plans to your GitHub repo.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                  {savedDesigns.map((design) => (
                    <div
                      key={design.id}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-white">{design.title}</span>
                            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-mono font-bold">
                              {design.fileName}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{design.description}</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {design.commitUrl && (
                            <a
                              href={design.commitUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                            >
                              <span>View on GitHub</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Code Preview snippet */}
                      {design.codeSnippet && (
                        <pre className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-36">
                          {design.codeSnippet}
                        </pre>
                      )}

                      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-900">
                        <span>Repo: <b>{design.repositoryFullName}</b></span>
                        <span>Synced: {new Date(design.syncedAt).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              {gitHubAccount
                ? `Ready to push open-source blueprints to @${gitHubAccount.username}`
                : '100% Free • Open-Source • Built By People, For People'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
