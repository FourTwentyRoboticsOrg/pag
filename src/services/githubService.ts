/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GitHubAccount, GitHubRepository, SavedRobotDesign } from '../types';

const STORAGE_KEY_ACCOUNT = '420_robotics_github_account';
const STORAGE_KEY_REPO = '420_robotics_selected_repo';
const STORAGE_KEY_DESIGNS = '420_robotics_saved_designs';

export class GitHubService {
  /**
   * Retrieves stored GitHub Account from localStorage
   */
  static getSavedAccount(): GitHubAccount | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACCOUNT);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  /**
   * Saves or removes GitHub account in localStorage
   */
  static saveAccount(account: GitHubAccount | null): void {
    try {
      if (account) {
        localStorage.setItem(STORAGE_KEY_ACCOUNT, JSON.stringify(account));
      } else {
        localStorage.removeItem(STORAGE_KEY_ACCOUNT);
      }
    } catch (e) {
      console.warn('Could not save GitHub account to localStorage:', e);
    }
  }

  /**
   * Retrieves stored selected repository from localStorage
   */
  static getSavedRepository(): GitHubRepository | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_REPO);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  /**
   * Saves or removes selected repository in localStorage
   */
  static saveRepository(repo: GitHubRepository | null): void {
    try {
      if (repo) {
        localStorage.setItem(STORAGE_KEY_REPO, JSON.stringify(repo));
      } else {
        localStorage.removeItem(STORAGE_KEY_REPO);
      }
    } catch (e) {
      console.warn('Could not save GitHub repo to localStorage:', e);
    }
  }

  /**
   * Retrieves all saved robot design projects from localStorage
   */
  static getSavedDesigns(): SavedRobotDesign[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DESIGNS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  /**
   * Adds a newly synced design to localStorage
   */
  static addSavedDesign(design: SavedRobotDesign): SavedRobotDesign[] {
    const list = this.getSavedDesigns();
    const updated = [design, ...list.filter((d) => d.id !== design.id)];
    try {
      localStorage.setItem(STORAGE_KEY_DESIGNS, JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save designs list to localStorage:', e);
    }
    return updated;
  }

  /**
   * Fetches OAuth authorization URL from backend
   */
  static async getOAuthUrl(): Promise<{
    url: string;
    redirectUri: string;
    isDemoClientId: boolean;
  }> {
    const response = await fetch('/api/auth/github/url');
    if (!response.ok) {
      throw new Error('Failed to retrieve GitHub OAuth URL');
    }
    return response.json();
  }

  /**
   * Initiates popup-based GitHub OAuth authentication and resolves when user completes callback
   */
  static startOAuthPopup(): Promise<GitHubAccount> {
    return new Promise(async (resolve, reject) => {
      try {
        const { url } = await this.getOAuthUrl();
        if (!url) {
          return reject(new Error('GitHub OAuth URL was empty'));
        }

        const width = 600;
        const height = 700;
        const left = window.screenX + (window.outerWidth - width) / 2;
        const top = window.screenY + (window.outerHeight - height) / 2;

        const authWindow = window.open(
          url,
          'github_oauth_popup',
          `width=${width},height=${height},left=${left},top=${top},status=yes,scrollbars=yes`
        );

        if (!authWindow) {
          return reject(
            new Error('Popup blocked by browser. Please allow popups for this site.')
          );
        }

        let isResolved = false;

        const messageHandler = (event: MessageEvent) => {
          if (event.data?.type === 'GITHUB_AUTH_SUCCESS' && event.data?.data) {
            isResolved = true;
            window.removeEventListener('message', messageHandler);
            const authData = event.data.data;
            const account: GitHubAccount = {
              username: authData.username || 'community-roboticist',
              avatarUrl: authData.avatarUrl,
              profileUrl: authData.profileUrl,
              accessToken: authData.accessToken,
              authType: authData.authType || 'oauth',
              connectedAt: authData.connectedAt || new Date().toISOString(),
            };
            this.saveAccount(account);
            resolve(account);
          }
        };

        window.addEventListener('message', messageHandler);

        // Safety check if user closes popup without completing auth
        const popupChecker = setInterval(() => {
          if (authWindow.closed) {
            clearInterval(popupChecker);
            window.removeEventListener('message', messageHandler);
            if (!isResolved) {
              reject(new Error('GitHub authentication popup was closed before completion.'));
            }
          }
        }, 1000);
      } catch (err: any) {
        reject(err);
      }
    });
  }

  /**
   * Verifies a GitHub Personal Access Token (PAT) or instant Community Demo token
   */
  static async verifyToken(token: string): Promise<GitHubAccount> {
    const response = await fetch('/api/github/user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });

    const data = await response.json();
    if (!data.success || !data.account) {
      throw new Error(data.error || 'Invalid GitHub token provided.');
    }

    const account: GitHubAccount = {
      username: data.account.username || 'community-roboticist',
      avatarUrl: data.account.avatarUrl,
      profileUrl: data.account.profileUrl,
      accessToken: data.account.accessToken,
      authType: data.account.authType || 'pat',
      connectedAt: data.account.connectedAt || new Date().toISOString(),
    };

    this.saveAccount(account);
    return account;
  }

  /**
   * Lists repositories for connected GitHub account
   */
  static async listRepositories(token: string): Promise<GitHubRepository[]> {
    const response = await fetch('/api/github/repos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, action: 'list' }),
    });

    const data = await response.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to list GitHub repositories');
    }
    return data.repositories || [];
  }

  /**
   * Creates a new GitHub repository for saving robot projects and code snippets
   */
  static async createRepository(
    token: string,
    repoName: string,
    description?: string,
    isPrivate: boolean = false
  ): Promise<GitHubRepository> {
    const response = await fetch('/api/github/repos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token,
        action: 'create',
        repoName,
        description:
          description ||
          'Open-source AI Robotics blueprints and code snippets from 420 Robotics Studio',
        isPrivate,
      }),
    });

    const data = await response.json();
    if (!data.success || !data.repository) {
      throw new Error(data.error || 'Failed to create GitHub repository');
    }
    return data.repository;
  }

  /**
   * Saves a robot design project or code snippet directly to a repository
   */
  static async saveProjectToRepository(
    token: string,
    repoFullName: string,
    fileName: string,
    contentMarkdown: string,
    codeSnippet?: string,
    commitMessage?: string
  ): Promise<{
    commitUrl: string;
    path: string;
    content: string;
    commitSha: string;
  }> {
    const response = await fetch('/api/github/sync-file', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token,
        repoFullName,
        fileName,
        contentMarkdown,
        codeSnippet,
        message: commitMessage || `Add ${fileName} — 420 Robotics Studio`,
      }),
    });

    const data = await response.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to save project file to GitHub repository');
    }
    return data;
  }
}
