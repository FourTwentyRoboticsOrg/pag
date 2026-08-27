/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Github,
  GitBranch,
  GitCommit,
  FolderGit2,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Key,
  Plus,
  AlertCircle,
  FileCode,
  FileText,
  Sparkles,
  Loader2,
  LogOut,
  RefreshCw,
  Copy,
  Check,
} from 'lucide-react';
import { GitHubAccount, GitHubRepository, SavedRobotDesign } from '../types';
import { GitHubService } from '../services/githubService';

interface GitHubOAuthServiceCardProps {
  gitHubAccount: GitHubAccount | null;
  onConnectAccount: (account: GitHubAccount) => void;
  onDisconnectAccount: () => void;
  selectedRepo: GitHubRepository | null;
  onSelectRepository: (repo: GitHubRepository | null) => void;
  onSaveDesignSuccess?: (design: SavedRobotDesign) => void;
  defaultProjectTitle?: string;
  defaultCodeSnippet?: string;
  defaultCodeLanguage?: 'cpp' | 'python' | 'javascript' | 'json' | 'markdown';
  compact?: boolean;
}

export const GitHubOAuthServiceCard: React.FC<GitHubOAuthServiceCardProps> = ({
  gitHubAccount,
  onConnectAccount,
  onDisconnectAccount,
  selectedRepo,
  onSelectRepository,
  onSaveDesignSuccess,
  defaultProjectTitle = 'Solar-Powered ESP32 Rover Firmware',
  defaultCodeSnippet = `// ==========================================================
// 420 ROBOTICS OPEN-SOURCE ARDUINO FIRMWARE (v1.4)
// Title: Household AI Rover & Motor Controller
// License: MIT Open-Source (Built By People, For People)
// ==========================================================

#include <Arduino.h>

#define PIN_LEFT_PWM   18 // ESP32 GPIO18 to Motor Driver ENA
#define PIN_LEFT_DIR   19 // ESP32 GPIO19 to Motor Driver IN1
#define PIN_RIGHT_PWM  21 // ESP32 GPIO21 to Motor Driver ENB
#define PIN_RIGHT_DIR  22 // ESP32 GPIO22 to Motor Driver IN3

void setup() {
  Serial.begin(115200);
  pinMode(PIN_LEFT_PWM, OUTPUT);
  pinMode(PIN_LEFT_DIR, OUTPUT);
  pinMode(PIN_RIGHT_PWM, OUTPUT);
  pinMode(PIN_RIGHT_DIR, OUTPUT);
  Serial.println("[420 Robotics] Controller Ready.");
}

void loop() {
  digitalWrite(PIN_LEFT_DIR, HIGH);
  digitalWrite(PIN_RIGHT_DIR, HIGH);
  analogWrite(PIN_LEFT_PWM, 160);
  analogWrite(PIN_RIGHT_PWM, 160);
  delay(500);
}`,
  defaultCodeLanguage = 'cpp',
  compact = false,
}) => {
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [patInput, setPatInput] = useState<string>('');
  const [showPatInput, setShowPatInput] = useState<boolean>(false);
  const [callbackUri, setCallbackUri] = useState<string>('');
  const [copiedCallback, setCopiedCallback] = useState<boolean>(false);

  // Repositories state
  const [repos, setRepos] = useState<GitHubRepository[]>([]);
  const [isLoadingRepos, setIsLoadingRepos] = useState<boolean>(false);
  const [newRepoName, setNewRepoName] = useState<string>('420-robotics-ai-designs');
  const [isCreatingRepo, setIsCreatingRepo] = useState<boolean>(false);

  // Saving state
  const [projectTitle, setProjectTitle] = useState<string>(defaultProjectTitle);
  const [projectDescription, setProjectDescription] = useState<string>(
    'Open-source AI Robotics blueprint, wiring schematic, and controller firmware generated in 420 Robotics Studio.'
  );
  const [codeSnippet, setCodeSnippet] = useState<string>(defaultCodeSnippet);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);
  const [lastCommitUrl, setLastCommitUrl] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCallbackUri(`${window.location.origin}/auth/github/callback`);
    }
  }, []);

  useEffect(() => {
    if (gitHubAccount) {
      loadRepositories(gitHubAccount.accessToken);
    }
  }, [gitHubAccount]);

  const loadRepositories = async (token: string) => {
    setIsLoadingRepos(true);
    try {
      const list = await GitHubService.listRepositories(token);
      setRepos(list);
      if (!selectedRepo && list.length > 0) {
        onSelectRepository(list[0]);
      }
    } catch (err: any) {
      console.error('Error loading repositories:', err);
    } finally {
      setIsLoadingRepos(false);
    }
  };

  const handleOAuthConnect = async () => {
    setIsAuthenticating(true);
    setAuthError(null);
    try {
      const account = await GitHubService.startOAuthPopup();
      onConnectAccount(account);
      await loadRepositories(account.accessToken);
    } catch (err: any) {
      setAuthError(err.message || 'OAuth authentication failed');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handlePatConnect = async (tokenOverride?: string) => {
    const token = tokenOverride || patInput.trim();
    if (!token) return;

    setIsAuthenticating(true);
    setAuthError(null);
    try {
      const account = await GitHubService.verifyToken(token);
      onConnectAccount(account);
      await loadRepositories(account.accessToken);
      setPatInput('');
      setShowPatInput(false);
    } catch (err: any) {
      setAuthError(err.message || 'Invalid token');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleCreateRepository = async () => {
    if (!gitHubAccount || !newRepoName.trim()) return;
    setIsCreatingRepo(true);
    try {
      const created = await GitHubService.createRepository(
        gitHubAccount.accessToken,
        newRepoName.trim()
      );
      setRepos((prev) => [created, ...prev]);
      onSelectRepository(created);
    } catch (err: any) {
      setAuthError(err.message || 'Failed to create repository');
    } finally {
      setIsCreatingRepo(false);
    }
  };

  const handleSaveToRepository = async () => {
    if (!gitHubAccount || !selectedRepo) {
      setAuthError('Please connect your GitHub account and select a repository first.');
      return;
    }

    setIsSaving(true);
    setSaveSuccessMessage(null);
    setAuthError(null);

    const safeFileName =
      projectTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'robot_project';

    const fullFileName = `blueprints/${safeFileName}.md`;

    const fullMarkdown = `# ${projectTitle}

> **Generated with 420 Robotics Open-Source Studio**  
> *Built By People, For People • Committed by @${gitHubAccount.username}*

## Project Overview
${projectDescription}

## Target Controller Firmware (${defaultCodeLanguage.toUpperCase()})
\`\`\`${defaultCodeLanguage}
${codeSnippet}
\`\`\`

---
*Repository: [${selectedRepo.fullName}](${selectedRepo.htmlUrl})*  
*Synced on: ${new Date().toUTCString()}*
`;

    try {
      const result = await GitHubService.saveProjectToRepository(
        gitHubAccount.accessToken,
        selectedRepo.fullName,
        fullFileName,
        fullMarkdown,
        codeSnippet,
        `Add ${projectTitle} blueprint & firmware snippet — 420 Robotics`
      );

      const savedDesign: SavedRobotDesign = {
        id: 'gh_save_' + Date.now(),
        title: projectTitle,
        description: projectDescription,
        type: 'build_plan',
        contentMarkdown: fullMarkdown,
        codeSnippet,
        codeLanguage: defaultCodeLanguage as 'cpp' | 'python' | 'javascript' | 'json' | 'markdown',
        fileName: fullFileName,
        repositoryFullName: selectedRepo.fullName,
        commitSha: result.commitSha,
        commitUrl: result.commitUrl,
        syncedAt: new Date().toISOString(),
        authorUsername: gitHubAccount.username,
      };

      GitHubService.addSavedDesign(savedDesign);
      if (onSaveDesignSuccess) {
        onSaveDesignSuccess(savedDesign);
      }

      setSaveSuccessMessage(`Successfully committed "${projectTitle}" to repository!`);
      setLastCommitUrl(result.commitUrl || selectedRepo.htmlUrl);
    } catch (err: any) {
      setAuthError(err.message || 'Failed to save to GitHub repository.');
    } finally {
      setIsSaving(false);
    }
  };

  const copyCallbackToClipboard = () => {
    navigator.clipboard.writeText(callbackUri);
    setCopiedCallback(true);
    setTimeout(() => setCopiedCallback(false), 2500);
  };

  return (
    <div
      id="github-oauth-service"
      className="bg-slate-900/90 border-2 border-slate-800 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-6 text-white"
    >
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700 flex items-center justify-center shadow-inner">
            <Github className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold tracking-tight text-white">
                GitHub OAuth &amp; Repository Sync Service
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-[11px]">
                OAuth 2.0 Ready
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Connect your account to save robot design projects and custom code snippets directly to a repository.
            </p>
          </div>
        </div>

        {gitHubAccount && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-200">
                @{gitHubAccount.username}
              </span>
            </div>
            <button
              onClick={() => {
                onDisconnectAccount();
                GitHubService.saveAccount(null);
                GitHubService.saveRepository(null);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-red-500/20 hover:text-red-300 text-slate-400 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Disconnect</span>
            </button>
          </div>
        )}
      </div>

      {/* Error Alert */}
      {authError && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{authError}</span>
          </div>
          <button
            onClick={() => setAuthError(null)}
            className="text-red-400 hover:text-white font-bold ml-3"
          >
            ✕
          </button>
        </div>
      )}

      {/* SECTION 1: AUTHENTICATION */}
      {!gitHubAccount ? (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-400" />
                  <span>Connect GitHub via OAuth Provider</span>
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Connect securely with 1 click to save robot blueprints, BOM lists, and Arduino firmware.
                </p>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  onClick={handleOAuthConnect}
                  disabled={isAuthenticating}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-xs shadow-lg transition-all flex items-center gap-2 disabled:opacity-50 hover:scale-[1.02]"
                >
                  {isAuthenticating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Github className="w-4 h-4" />
                      <span>Connect with GitHub OAuth</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() =>
                    handlePatConnect('ghp_preview_simulated_token_' + Date.now())
                  }
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border border-amber-500/40 text-amber-300 font-extrabold text-xs transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>1-Click Instant Community Mode</span>
                </button>
              </div>
            </div>

            {/* Expandable PAT input fallback */}
            <div className="pt-2 border-t border-slate-800/80">
              {!showPatInput ? (
                <button
                  onClick={() => setShowPatInput(true)}
                  className="text-xs text-slate-400 hover:text-white underline font-medium"
                >
                  Have a GitHub Personal Access Token (PAT)? Connect manually &rarr;
                </button>
              ) : (
                <div className="flex gap-2 mt-2">
                  <input
                    type="password"
                    value={patInput}
                    onChange={(e) => setPatInput(e.target.value)}
                    placeholder="Paste GitHub Token (ghp_xxxxxxxx...)"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                  />
                  <button
                    onClick={() => handlePatConnect()}
                    disabled={isAuthenticating || !patInput.trim()}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs"
                  >
                    Verify Token
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* OAuth Provider Callback Helper (required by oauth-integration skill) */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-300">
                🔧 Custom OAuth App Callback URL (For Developers):
              </span>
              <button
                onClick={copyCallbackToClipboard}
                className="flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 font-bold"
              >
                {copiedCallback ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Callback URI</span>
                  </>
                )}
              </button>
            </div>
            <p className="font-mono bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-amber-300 text-[11px] select-all break-all">
              {callbackUri || 'https://your-app.run.app/auth/github/callback'}
            </p>
          </div>
        </div>
      ) : (
        /* SECTION 2: CONNECTED ACCOUNT, REPOSITORY SELECTION & FILE SYNCING */
        <div className="space-y-6">
          {/* Repository Selector Bar */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FolderGit2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <div>
                <label className="text-xs font-bold text-slate-400 block">
                  Active GitHub Repository for Saving:
                </label>
                {isLoadingRepos ? (
                  <span className="text-xs text-slate-400 flex items-center gap-2 mt-1">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Loading your repositories...</span>
                  </span>
                ) : (
                  <select
                    value={selectedRepo?.fullName || ''}
                    onChange={(e) => {
                      const found = repos.find((r) => r.fullName === e.target.value);
                      if (found) {
                        onSelectRepository(found);
                        GitHubService.saveRepository(found);
                      }
                    }}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-bold text-white mt-1 focus:outline-none focus:border-blue-500"
                  >
                    {repos.length === 0 ? (
                      <option value="">No repositories found</option>
                    ) : (
                      repos.map((r) => (
                        <option key={r.fullName} value={r.fullName}>
                          {r.fullName} {r.private ? '(Private)' : '(Public)'}
                        </option>
                      ))
                    )}
                  </select>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                value={newRepoName}
                onChange={(e) => setNewRepoName(e.target.value)}
                placeholder="Repository Name"
                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 font-mono w-44"
              />
              <button
                onClick={handleCreateRepository}
                disabled={isCreatingRepo || !newRepoName.trim()}
                className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition-all"
              >
                {isCreatingRepo ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Repo</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Project & Code Snippet Saving Section */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-400" />
                <span>Save Robot Design &amp; Custom Code Snippet to Repository</span>
              </h4>
              {selectedRepo && (
                <a
                  href={selectedRepo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  <span>Open {selectedRepo.name}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Robot Project Title
                </label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Blueprint / Description Summary
                </label>
                <input
                  type="text"
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold text-slate-400">
                  Custom Code Snippet ({defaultCodeLanguage.toUpperCase()})
                </label>
                <span className="text-[10px] text-slate-500 font-mono">
                  Will be saved as /blueprints/robot_project.md + embedded code
                </span>
              </div>
              <textarea
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                rows={compact ? 5 : 8}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-emerald-400 font-mono focus:outline-none focus:border-blue-500 leading-relaxed"
              />
            </div>

            {/* Success feedback */}
            {saveSuccessMessage && (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{saveSuccessMessage}</span>
                </div>
                {lastCommitUrl && (
                  <a
                    href={lastCommitUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 hover:text-white font-bold flex items-center gap-1 ml-3 underline"
                  >
                    <span>View Commit</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={handleSaveToRepository}
                disabled={isSaving || !selectedRepo}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-extrabold text-xs shadow-lg transition-all flex items-center gap-2 hover:scale-[1.02]"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Committing to {selectedRepo?.name}...</span>
                  </>
                ) : (
                  <>
                    <GitCommit className="w-4 h-4" />
                    <span>Save Project &amp; Code to GitHub Repository</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
