export interface UserAccount {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  isMonthlySupporter?: boolean;
  pledgeHistory?: DonationPledge[];
}

export interface DonationPledge {
  id: string;
  amount: number;
  type: 'one_time' | 'monthly';
  targetImpact: string;
  timestamp: string;
  donorName: string;
  donorEmail: string;
  note?: string;
}

export interface ImpactStory {
  id: string;
  title: string;
  subtitle: string;
  category: 'safety' | 'education' | 'community' | 'accessibility';
  story: string;
  robotUsed: string;
  hardwareCost: string;
  location: string;
  imageUrl: string;
}

export interface OpenSourceRobotProject {
  id: string;
  name: string;
  tagline: string;
  estimatedCost: string;
  buildTime: string;
  partsList: string[];
  description: string;
  imageUrl: string;
  category: 'safety' | 'assistive' | 'education' | 'environment';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export type AspectRatio = '1:1' | '2:3' | '3:2' | '3:4' | '4:3' | '9:16' | '16:9' | '21:9';
export type ImageSize = '1K' | '2K' | '4K';

export type GeminiImageModel = 'gemini-3-pro-image-preview' | 'gemini-3.1-flash-image-preview';

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  modelUsed?: string;
}

export interface GeneratedRobotAsset {
  id: string;
  prompt: string;
  imageUrl: string;
  aspectRatio: AspectRatio;
  imageSize?: ImageSize;
  modelUsed: string;
  timestamp: string;
}

export interface TutorialComponentItem {
  id: string;
  name: string;
  category: 'Household Found' | 'Affordable Electronics' | 'Optional Upgrade';
  estimatedCost: string;
  householdSource: string;
  whyNeeded: string;
  isEssential: boolean;
}

export interface TutorialStep {
  stepNumber: number;
  title: string;
  duration: string;
  objective: string;
  toolsNeeded: string[];
  partsUsed: string[];
  instructions: string[];
  diagramTitle: string;
  diagramDescription: string;
  diagramType: 'chassis' | 'wiring' | 'ai_brain' | 'test_run' | 'schematic';
  proTip: string;
  videoLinkText: string;
  videoUrl: string;
}

export interface TutorialModule {
  id: string;
  moduleNumber: number;
  title: string;
  subtitle: string;
  overview: string;
  estimatedTime: string;
  costCategory: string;
  steps: TutorialStep[];
}

export interface GitHubAccount {
  username: string;
  avatarUrl?: string;
  profileUrl?: string;
  accessToken: string;
  authType: 'oauth' | 'pat';
  connectedAt: string;
}

export interface GitHubRepository {
  name: string;
  fullName: string;
  htmlUrl: string;
  description?: string;
  private: boolean;
  defaultBranch: string;
}

export interface SavedRobotDesign {
  id: string;
  title: string;
  description: string;
  type: 'build_plan' | 'code_snippet' | 'wiring_diagram' | 'ai_analysis' | 'full_project';
  contentMarkdown: string;
  codeSnippet?: string;
  codeLanguage?: 'cpp' | 'python' | 'javascript' | 'json' | 'markdown';
  fileName: string;
  repositoryFullName: string;
  commitSha?: string;
  commitUrl?: string;
  syncedAt: string;
  authorUsername: string;
}

