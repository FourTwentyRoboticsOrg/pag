import React, { useState } from 'react';
import {
  Sparkles,
  Image as ImageIcon,
  Edit3,
  Camera,
  Brain,
  Zap,
  Download,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Send,
  HelpCircle,
  GitBranch,
  FolderGit2,
} from 'lucide-react';
import {
  AspectRatio,
  ImageSize,
  GeminiImageModel,
  AiChatMessage,
  GeneratedRobotAsset,
  GitHubAccount,
  GitHubRepository,
  SavedRobotDesign,
} from '../types';
import { AI_STUDIO_SUGGESTED_PROMPTS } from '../data/mockData';
import { GitHubOAuthServiceCard } from './GitHubOAuthServiceCard';
import { GitHubService } from '../services/githubService';

interface AiRobotStudioProps {
  initialPrompt?: string;
  gitHubAccount?: GitHubAccount | null;
  selectedRepo?: GitHubRepository | null;
  onOpenGitHubModal?: () => void;
  onSaveDesignToGitHub?: (design: SavedRobotDesign) => void;
}

export const AiRobotStudio: React.FC<AiRobotStudioProps> = ({
  initialPrompt = '',
  gitHubAccount,
  selectedRepo,
  onOpenGitHubModal,
  onSaveDesignToGitHub,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'generate' | 'edit' | 'analyze' | 'thinking' | 'fast' | 'github'>('generate');

  const [localAccount, setLocalAccount] = useState<GitHubAccount | null>(() =>
    gitHubAccount !== undefined ? gitHubAccount : GitHubService.getSavedAccount()
  );
  const [localRepo, setLocalRepo] = useState<GitHubRepository | null>(() =>
    selectedRepo !== undefined ? selectedRepo : GitHubService.getSavedRepository()
  );
  const activeAccount = gitHubAccount !== undefined ? gitHubAccount : localAccount;
  const activeRepo = selectedRepo !== undefined ? selectedRepo : localRepo;

  // --- TOOL 1: GENERATE IMAGE STATE ---
  const [genPrompt, setGenPrompt] = useState<string>(
    initialPrompt || AI_STUDIO_SUGGESTED_PROMPTS[0]
  );
  const [genModel, setGenModel] = useState<GeminiImageModel>('gemini-3-pro-image-preview');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [imageSize, setImageSize] = useState<ImageSize>('1K');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedRobotAsset[]>([
    {
      id: 'default-1',
      prompt: 'A solar-powered yard patrol robot made from GoPro and PVC pipes in a warm sunset backyard',
      imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
      aspectRatio: '1:1',
      imageSize: '1K',
      modelUsed: 'gemini-3-pro-image-preview',
      timestamp: 'Sample Artwork',
    },
  ]);
  const [selectedImageForEdit, setSelectedImageForEdit] = useState<string | null>(null);

  // --- TOOL 2: EDIT IMAGE STATE ---
  const [editPrompt, setEditPrompt] = useState<string>('Add rugged all-terrain rubber wheels and a solar canopy');
  const [editBase64, setEditBase64] = useState<string>('');
  const [editPreviewUrl, setEditPreviewUrl] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editResultUrl, setEditResultUrl] = useState<string | null>(null);
  const [editError, setEditError] = useState<string | null>(null);

  // --- TOOL 3: ANALYZE PHOTO STATE ---
  const [analyzeBase64, setAnalyzeBase64] = useState<string>('');
  const [analyzePreviewUrl, setAnalyzePreviewUrl] = useState<string>('');
  const [analyzePrompt, setAnalyzePrompt] = useState<string>(
    'Analyze these hardware parts and suggest an open-source 420 Robotics build plan.'
  );
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analyzeResult, setAnalyzeResult] = useState<string | null>(null);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);

  // --- TOOL 4: THINKING MODE (gemini-3.1-pro-preview with HIGH thinking) ---
  const [thinkingInput, setThinkingInput] = useState<string>(
    'How do I safely wire two 12V DC gearhead motors to an ESP32 using an L298N motor driver powered by a solar trickle battery?'
  );
  const [thinkingMessages, setThinkingMessages] = useState<AiChatMessage[]>([
    {
      id: 'th-1',
      role: 'assistant',
      text: 'Welcome to 420 Robotics Chief Engineering Mode. I use Gemini 3.1 Pro with High Thinking Level to solve complex wiring, computer vision pipelines, safety protocols, and motor driver designs.',
      timestamp: 'Ready',
      modelUsed: 'gemini-3.1-pro-preview (ThinkingLevel.HIGH)',
    },
  ]);
  const [isThinking, setIsThinking] = useState<boolean>(false);

  // --- TOOL 5: FAST ASSISTANT (gemini-3.1-flash-lite) ---
  const [fastInput, setFastInput] = useState<string>('What battery is best for a small 12V DC rover?');
  const [fastMessages, setFastMessages] = useState<AiChatMessage[]>([
    {
      id: 'fast-1',
      role: 'assistant',
      text: 'Hi! I’m the fast low-latency 420 Robotics assistant. Ask me any quick question about parts, voltages, or open-source guides.',
      timestamp: 'Ready',
      modelUsed: 'gemini-3.1-flash-lite',
    },
  ]);
  const [isFastLoading, setIsFastLoading] = useState<boolean>(false);

  // All 8 Aspect Ratios
  const aspectRatios: AspectRatio[] = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];
  const imageSizes: ImageSize[] = ['1K', '2K', '4K'];

  // Handler: Generate Image
  const handleGenerateImage = async () => {
    if (!genPrompt.trim()) return;
    setIsGenerating(true);
    setGenError(null);
    try {
      const res = await fetch('/api/gemini/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: genPrompt,
          model: genModel,
          aspectRatio,
          imageSize,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to generate image');
      }
      const newAsset: GeneratedRobotAsset = {
        id: `gen-${Date.now()}`,
        prompt: genPrompt,
        imageUrl: data.imageUrl,
        aspectRatio,
        imageSize,
        modelUsed: genModel,
        timestamp: new Date().toLocaleTimeString(),
      };
      setGeneratedImages((prev) => [newAsset, ...prev]);
    } catch (err: any) {
      console.error('Image generation error:', err);
      setGenError(err?.message || 'Error communicating with server');
    } finally {
      setIsGenerating(false);
    }
  };

  // Handler: File Upload for Edit
  const handleFileUploadForEdit = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setEditBase64(base64);
      setEditPreviewUrl(base64);
    };
    reader.readAsDataURL(file);
  };

  // Handler: Edit Image
  const handleEditImage = async () => {
    if (!editBase64 || !editPrompt.trim()) return;
    setIsEditing(true);
    setEditError(null);
    try {
      const res = await fetch('/api/gemini/edit-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base64Image: editBase64,
          prompt: editPrompt,
          aspectRatio: '1:1',
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to edit image');
      }
      setEditResultUrl(data.imageUrl);
    } catch (err: any) {
      console.error('Image edit error:', err);
      setEditError(err?.message || 'Error editing image');
    } finally {
      setIsEditing(false);
    }
  };

  // Handler: File Upload for Analyze
  const handleFileUploadForAnalyze = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setAnalyzeBase64(base64);
      setAnalyzePreviewUrl(base64);
    };
    reader.readAsDataURL(file);
  };

  // Handler: Analyze Image
  const handleAnalyzeImage = async () => {
    if (!analyzeBase64) return;
    setIsAnalyzing(true);
    setAnalyzeError(null);
    setAnalyzeResult(null);
    try {
      const res = await fetch('/api/gemini/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base64Image: analyzeBase64,
          prompt: analyzePrompt,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to analyze image');
      }
      setAnalyzeResult(data.analysis);
    } catch (err: any) {
      console.error('Image analyze error:', err);
      setAnalyzeError(err?.message || 'Error analyzing image');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handler: Thinking Chat
  const handleSendThinkingMessage = async () => {
    if (!thinkingInput.trim()) return;
    const userMsg: AiChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: thinkingInput,
      timestamp: new Date().toLocaleTimeString(),
    };
    setThinkingMessages((prev) => [...prev, userMsg]);
    setThinkingInput('');
    setIsThinking(true);
    try {
      const res = await fetch('/api/gemini/thinking-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsg.text,
          history: thinkingMessages,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Thinking error');
      }
      const assistMsg: AiChatMessage = {
        id: `ast-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString(),
        modelUsed: data.modelUsed,
      };
      setThinkingMessages((prev) => [...prev, assistMsg]);
    } catch (err: any) {
      console.error('Thinking error:', err);
      const errMsg: AiChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        text: `Error: ${err?.message || 'Could not reach server'}`,
        timestamp: new Date().toLocaleTimeString(),
      };
      setThinkingMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  // Handler: Fast Chat
  const handleSendFastMessage = async () => {
    if (!fastInput.trim()) return;
    const userMsg: AiChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: fastInput,
      timestamp: new Date().toLocaleTimeString(),
    };
    setFastMessages((prev) => [...prev, userMsg]);
    setFastInput('');
    setIsFastLoading(true);
    try {
      const res = await fetch('/api/gemini/fast-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg.text }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Fast chat error');
      }
      const assistMsg: AiChatMessage = {
        id: `ast-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString(),
        modelUsed: data.modelUsed,
      };
      setFastMessages((prev) => [...prev, assistMsg]);
    } catch (err: any) {
      console.error('Fast chat error:', err);
      const errMsg: AiChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        text: `Error: ${err?.message || 'Could not reach server'}`,
        timestamp: new Date().toLocaleTimeString(),
      };
      setFastMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsFastLoading(false);
    }
  };

  return (
    <div className="py-12 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>420 AI ROBOT STUDIO — GEMINI 3 SERIES</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Design, Analyze & Build with AI
          </h1>
          <p className="text-base sm:text-lg text-slate-300">
            Everyday people shouldn’t need engineering degrees to innovate. Use Gemini AI to
            generate blueprints, analyze your spare parts, or solve complex wiring.
          </p>

          {/* GitHub Repository Sync Bar */}
          <div className="pt-2">
            <div className="inline-flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs shadow-md max-w-xl mx-auto">
              <div className="flex items-center gap-2 text-slate-300">
                <FolderGit2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>
                  {gitHubAccount
                    ? `Synced with GitHub: @${gitHubAccount.username}`
                    : 'Sync AI-generated robotic designs directly to your personal GitHub repository.'}
                </span>
              </div>

              <button
                onClick={() => {
                  if (onOpenGitHubModal) {
                    onOpenGitHubModal();
                  }
                  setActiveSubTab('github');
                }}
                className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all ${
                  activeAccount
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>
                  {activeAccount
                    ? activeRepo
                      ? `${activeRepo.name}`
                      : `@${activeAccount.username}`
                    : 'Connect GitHub'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Studio Sub-Tabs Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-800 pb-4">
          <button
            onClick={() => setActiveSubTab('generate')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'generate'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-blue-400" />
            <span>High-Quality Image Generator</span>
          </button>

          <button
            onClick={() => setActiveSubTab('edit')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'edit'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Edit3 className="w-4 h-4 text-amber-400" />
            <span>Create & Edit Images</span>
          </button>

          <button
            onClick={() => setActiveSubTab('analyze')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'analyze'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Camera className="w-4 h-4 text-emerald-400" />
            <span>Analyze Parts Photo</span>
          </button>

          <button
            onClick={() => setActiveSubTab('thinking')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'thinking'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Brain className="w-4 h-4 text-white" />
            <span>Chief Engineer (Thinking Mode)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('fast')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'fast'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Zap className="w-4 h-4 text-yellow-400" />
            <span>Low-Latency Q&A</span>
          </button>

          <button
            onClick={() => setActiveSubTab('github')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeSubTab === 'github'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/30'
                : 'bg-slate-900 text-emerald-300 hover:bg-slate-800 border border-emerald-500/30'
            }`}
          >
            <GitBranch className="w-4 h-4 text-emerald-400" />
            <span>GitHub OAuth &amp; Sync Service</span>
          </button>
        </div>

        {/* --- TOOL 1 CONTENT: GENERATE IMAGES --- */}
        {activeSubTab === 'generate' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <span>Generate Open-Source Robot Artwork & Blueprints</span>
              </h2>

              {/* Model selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Gemini Model
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setGenModel('gemini-3-pro-image-preview')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      genModel === 'gemini-3-pro-image-preview'
                        ? 'border-blue-500 bg-blue-500/10 text-white font-bold'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300'
                    }`}
                  >
                    <p className="text-xs font-bold text-blue-400">Pro Studio Quality</p>
                    <p className="text-xs">gemini-3-pro-image-preview</p>
                  </button>

                  <button
                    onClick={() => setGenModel('gemini-3.1-flash-image-preview')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      genModel === 'gemini-3.1-flash-image-preview'
                        ? 'border-blue-500 bg-blue-500/10 text-white font-bold'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300'
                    }`}
                  >
                    <p className="text-xs font-bold text-emerald-400">Fast & Responsive</p>
                    <p className="text-xs">gemini-3.1-flash-image-preview</p>
                  </button>
                </div>
              </div>

              {/* Aspect Ratio Affordance */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Aspect Ratio (8 Options)
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`py-2 px-1 rounded-lg text-xs font-bold border transition-all text-center ${
                        aspectRatio === ratio
                          ? 'bg-blue-600 border-blue-500 text-white shadow'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Size Affordance */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Resolution Size (1K, 2K, 4K)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {imageSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setImageSize(size)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all text-center ${
                        imageSize === size
                          ? 'bg-red-600 border-red-500 text-white shadow'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {size} Studio
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Prompt */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Robot Description or Prompt
                </label>
                <textarea
                  value={genPrompt}
                  onChange={(e) => setGenPrompt(e.target.value)}
                  rows={4}
                  placeholder="Describe your open-source robotics concept..."
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Preset Prompts */}
              <div>
                <p className="text-xs font-bold text-slate-400 mb-2">Community Suggestion Prompts:</p>
                <div className="flex flex-wrap gap-1.5">
                  {AI_STUDIO_SUGGESTED_PROMPTS.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setGenPrompt(prompt)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300 hover:border-blue-500 text-left transition-colors"
                    >
                      {prompt.slice(0, 48)}...
                    </button>
                  ))}
                </div>
              </div>

              {genError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{genError}</span>
                </div>
              )}

              <button
                onClick={handleGenerateImage}
                disabled={isGenerating}
                className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-red-600 via-blue-600 to-indigo-600 hover:opacity-90 text-white shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating Studio Image...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Robot Artwork ({imageSize} • {aspectRatio})</span>
                  </>
                )}
              </button>
            </div>

            {/* Generated Results Gallery */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Generated Concept Gallery
              </h3>
              <div className="grid grid-cols-1 gap-6">
                {generatedImages.map((img) => (
                  <div
                    key={img.id}
                    className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl"
                  >
                    <div className="relative bg-slate-950 flex items-center justify-center p-2">
                      <img
                        src={img.imageUrl}
                        alt={img.prompt}
                        className="max-h-[420px] w-auto rounded-xl object-contain"
                      />
                      <div className="absolute top-4 right-4 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 text-white text-xs font-bold border border-slate-700">
                          {img.aspectRatio}
                        </span>
                        {img.imageSize && (
                          <span className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-bold">
                            {img.imageSize}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <p className="text-xs text-slate-300">{img.prompt}</p>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800 pt-3">
                        <span>Model: {img.modelUsed}</span>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                              setEditBase64(img.imageUrl);
                              setEditPreviewUrl(img.imageUrl);
                              setActiveSubTab('edit');
                            }}
                            className="text-blue-400 hover:underline font-bold"
                          >
                            Send to Editor
                          </button>
                          <a
                            href={img.imageUrl}
                            download="420-robotics-concept.png"
                            className="text-slate-300 hover:text-white flex items-center gap-1"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- TOOL 2 CONTENT: EDIT IMAGES --- */}
        {activeSubTab === 'edit' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-400" />
                <span>Create & Edit Images (gemini-3.1-flash-image-preview)</span>
              </h2>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  1. Upload or Select Robot Design to Edit
                </label>
                <div className="border-2 border-dashed border-slate-800 rounded-xl p-4 text-center hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUploadForEdit}
                    className="hidden"
                    id="edit-upload"
                  />
                  <label
                    htmlFor="edit-upload"
                    className="cursor-pointer flex flex-col items-center justify-center py-4"
                  >
                    <Camera className="w-8 h-8 text-blue-400 mb-2" />
                    <span className="text-sm font-bold text-white">Click to Upload Image</span>
                    <span className="text-xs text-slate-400">
                      Or select "Send to Editor" from any generated image
                    </span>
                  </label>
                </div>
              </div>

              {editPreviewUrl && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                  <img
                    src={editPreviewUrl}
                    alt="Source preview"
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <p className="text-xs font-bold text-white">Image Loaded for AI Editing</p>
                    <p className="text-xs text-slate-400">Ready to modify with prompt below</p>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  2. Modification Instruction
                </label>
                <textarea
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  placeholder="e.g. Add rugged all-terrain wheels and solar panels..."
                />
              </div>

              {editError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs">
                  {editError}
                </div>
              )}

              <button
                onClick={handleEditImage}
                disabled={!editBase64 || isEditing}
                className="w-full py-4 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isEditing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Applying AI Edits...</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-5 h-5" />
                    <span>Generate Modified Image</span>
                  </>
                )}
              </button>
            </div>

            {/* Edited Result */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Modified Output
              </h3>
              {editResultUrl ? (
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
                  <img
                    src={editResultUrl}
                    alt="Edited Robot"
                    className="w-full rounded-xl object-contain max-h-[440px]"
                  />
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
                    <span>Model: gemini-3.1-flash-image-preview</span>
                    <a
                      href={editResultUrl}
                      download="420-robotics-edited.png"
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-12 text-center text-slate-400">
                  <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-sm">No edited output yet. Upload an image and click Generate.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- TOOL 3 CONTENT: ANALYZE IMAGE (PHOTO UPLOAD) --- */}
        {activeSubTab === 'analyze' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Camera className="w-5 h-5 text-emerald-400" />
                <span>Analyze Spare Parts Photo (gemini-3.1-pro-preview)</span>
              </h2>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  1. Snap or Upload Photo of Household Electronics
                </label>
                <div className="border-2 border-dashed border-slate-800 rounded-xl p-6 text-center hover:border-emerald-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUploadForAnalyze}
                    className="hidden"
                    id="analyze-upload"
                  />
                  <label
                    htmlFor="analyze-upload"
                    className="cursor-pointer flex flex-col items-center justify-center"
                  >
                    <Camera className="w-10 h-10 text-emerald-400 mb-2" />
                    <span className="text-sm font-bold text-white">Upload Parts Photo</span>
                    <span className="text-xs text-slate-400 mt-1">
                      Phones, GoPros, motors, batteries, Arduino boards, PVC pipe
                    </span>
                  </label>
                </div>
              </div>

              {analyzePreviewUrl && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                  <img
                    src={analyzePreviewUrl}
                    alt="Parts preview"
                    className="w-24 h-24 object-cover rounded-lg border border-slate-800"
                  />
                  <div>
                    <p className="text-xs font-bold text-emerald-400">Photo Loaded</p>
                    <p className="text-xs text-slate-300">
                      Ready for AI Parts Breakdown & Build Blueprint
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  2. Analysis Goal
                </label>
                <input
                  type="text"
                  value={analyzePrompt}
                  onChange={(e) => setAnalyzePrompt(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {analyzeError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs">
                  {analyzeError}
                </div>
              )}

              <button
                onClick={handleAnalyzeImage}
                disabled={!analyzeBase64 || isAnalyzing}
                className="w-full py-4 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyzing Hardware & Inventing Build...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate 420 Robotics Build Plan</span>
                  </>
                )}
              </button>
            </div>

            {/* Analysis Result */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                AI Chief Engineer Parts Breakdown
              </h3>
              {analyzeResult ? (
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Custom Open-Source Build Generated!</span>
                  </div>
                  <div className="whitespace-pre-wrap text-sm text-slate-300 leading-relaxed font-mono bg-slate-950 p-4 rounded-xl border border-slate-800 max-h-[460px] overflow-y-auto">
                    {analyzeResult}
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-12 text-center text-slate-400">
                  <Brain className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-sm">
                    Upload a photo of your electronics or spare parts to see what robot you can build!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- TOOL 4 CONTENT: CHIEF ENGINEER THINKING MODE --- */}
        {activeSubTab === 'thinking' && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    420 Chief Robotics Engineer — High Thinking Mode
                  </h2>
                  <p className="text-xs text-slate-400">
                    Powered by gemini-3.1-pro-preview with{' '}
                    <span className="text-red-400 font-bold">ThinkingLevel.HIGH</span>
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-red-600 text-white font-bold text-xs">
                Max Reasoning
              </span>
            </div>

            {/* Messages box */}
            <div className="space-y-4 max-h-[420px] overflow-y-auto p-4 rounded-xl bg-slate-950 border border-slate-800">
              {thinkingMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-3xl rounded-xl p-4 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-red-600 text-white font-semibold'
                        : 'bg-slate-900 border border-slate-800 text-slate-200'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                    <div className="mt-2 text-[10px] opacity-70 flex items-center justify-between gap-4">
                      <span>{msg.role === 'user' ? 'You' : '420 AI Chief Engineer'}</span>
                      <span>{msg.modelUsed || msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex gap-2">
              <input
                type="text"
                value={thinkingInput}
                onChange={(e) => setThinkingInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendThinkingMessage()}
                placeholder="Ask complex wiring, computer vision, voltage, or ROS2 architecture questions..."
                className="flex-1 rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
              <button
                onClick={handleSendThinkingMessage}
                disabled={isThinking || !thinkingInput.trim()}
                className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isThinking ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Ask Chief Engineer</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* --- TOOL 5 CONTENT: LOW-LATENCY FAST CHAT --- */}
        {activeSubTab === 'fast' && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Instant Robotics Assistant — Low-Latency Mode
                  </h2>
                  <p className="text-xs text-slate-400">
                    Powered by{' '}
                    <span className="text-blue-400 font-bold">gemini-3.1-flash-lite</span> for quick
                    Q&A
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-blue-600 text-white font-bold text-xs">
                Fast Lite
              </span>
            </div>

            {/* Messages box */}
            <div className="space-y-4 max-h-[420px] overflow-y-auto p-4 rounded-xl bg-slate-950 border border-slate-800">
              {fastMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-3xl rounded-xl p-4 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'bg-slate-900 border border-slate-800 text-slate-200'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                    <div className="mt-2 text-[10px] opacity-70 flex items-center justify-between gap-4">
                      <span>{msg.role === 'user' ? 'You' : 'Fast Assistant'}</span>
                      <span>{msg.modelUsed || msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex gap-2">
              <input
                type="text"
                value={fastInput}
                onChange={(e) => setFastInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendFastMessage()}
                placeholder="Ask quick questions about batteries, motors, or sensors..."
                className="flex-1 rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleSendFastMessage}
                disabled={isFastLoading || !fastInput.trim()}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isFastLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Instant Send</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* --- TOOL 6 CONTENT: GITHUB OAUTH & REPO SYNC SERVICE --- */}
        {activeSubTab === 'github' && (
          <GitHubOAuthServiceCard
            gitHubAccount={activeAccount}
            onConnectAccount={(acc) => {
              setLocalAccount(acc);
              GitHubService.saveAccount(acc);
            }}
            onDisconnectAccount={() => {
              setLocalAccount(null);
              GitHubService.saveAccount(null);
            }}
            selectedRepo={activeRepo}
            onSelectRepository={(repo) => {
              setLocalRepo(repo);
              GitHubService.saveRepository(repo);
            }}
            onSaveDesignSuccess={onSaveDesignToGitHub}
          />
        )}
      </div>
    </div>
  );
};
