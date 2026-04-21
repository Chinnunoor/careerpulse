/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from "react";
import { 
  AlertCircle,
  Loader2, 
  RefreshCcw,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import mammoth from "mammoth";

// Types & Config
import { 
  AppMode, 
  CleanupMode, 
  ProgressionMode,
  MatchScoreResult,
  BulletSet, 
  AppError, 
  AppCache,
  JobApplication,
  ResumeVersion,
  BulletStrength,
  CoverLetterConfig,
  ProviderStatus
} from "./types";
import { 
  providers, 
  ProviderId, 
  AnalysisResult, 
  RefinementResult, 
  ResumeData,
  JDVerbMode
} from "./lib/ai/providers";
import { 
  GEMINI_API_KEY, 
  DEFAULT_BULLET_SETS, 
  RESUME_STORAGE_KEY,
  PROVIDER_KEYS_STORAGE_KEY,
  ACTIVE_PROVIDER_STORAGE_KEY,
  PROVIDER_COOLDOWNS_STORAGE_KEY
} from "./constants";
import { cleanInput } from "./lib/utils";

// Components
import { Sidebar } from "./components/layout/Sidebar";
import { SettingsModal } from "./components/SettingsModal";
import { AnalysisSection } from "./components/modes/AnalysisSection";
import { RefinementSection } from "./components/modes/RefinementSection";
import { TailoringSection } from "./components/modes/TailoringSection";
import { OutputSection } from "./components/modes/OutputSection";
import { TrackerSection } from "./components/modes/TrackerSection";

export default function App() {
  // --- State ---
  const [mode, setMode] = useState<AppMode>("analysis");
  const [jobDescription, setJobDescription] = useState("");
  const [resumeContent, setResumeContent] = useState("");
  
  const [bulletSets, setBulletSets] = useState<BulletSet[]>(() => {
    const saved = localStorage.getItem(RESUME_STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_BULLET_SETS;
  });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [tailoredResume, setTailoredResume] = useState<ResumeData | null>(null);
  const [isMaxMatch, setIsMaxMatch] = useState(false);
  const [matchScores, setMatchScores] = useState<{
    original: MatchScoreResult | null;
    tailored: MatchScoreResult | null;
    maxMatch: MatchScoreResult | null;
  }>({ original: null, tailored: null, maxMatch: null });
  
  const [cleanupMode, setCleanupMode] = useState<CleanupMode>("remove-empty");
  const [jdVerbMode, setJdVerbMode] = useState<JDVerbMode>("prefer");
  const [isExporting, setIsExporting] = useState(false);
  const [progressionMode, setProgressionMode] = useState<ProgressionMode>("automatic");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [error, setError] = useState<AppError | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState<string>("");
  const [rateLimitedProviders, setRateLimitedProviders] = useState<Record<ProviderId, number>>(() => {
    const saved = localStorage.getItem(PROVIDER_COOLDOWNS_STORAGE_KEY);
    if (!saved) return {};
    const data = JSON.parse(saved);
    // Filter out expired cooldowns immediately
    const now = Date.now();
    const active: Record<string, number> = {};
    Object.entries(data).forEach(([pid, end]) => {
      if ((end as number) > now) active[pid] = end as number;
    });
    return active;
  });

  // New Features State
  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const saved = localStorage.getItem("AIS_APPLICATIONS");
    return saved ? JSON.parse(saved) : [];
  });
  const [resumeHistory, setResumeHistory] = useState<ResumeVersion[]>(() => {
    const saved = localStorage.getItem("AIS_RESUME_HISTORY");
    return saved ? JSON.parse(saved) : [];
  });
  const [coverLetter, setCoverLetter] = useState<string>("");
  const [bulletEvaluations, setBulletEvaluations] = useState<BulletStrength[]>([]);

  // AI Provider State
  const [activeProvider, setActiveProvider] = useState<ProviderId>(() => 
    (localStorage.getItem(ACTIVE_PROVIDER_STORAGE_KEY) as ProviderId) || "gemini"
  );
  const [providerKeys, setProviderKeys] = useState<Record<ProviderId, string>>(() => {
    const saved = localStorage.getItem(PROVIDER_KEYS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : { gemini: "", openai: "", anthropic: "", mistral: "" };
  });
  const [providerStatuses, setProviderStatuses] = useState<Record<ProviderId, ProviderStatus>>(() => {
    const savedKeys = localStorage.getItem(PROVIDER_KEYS_STORAGE_KEY);
    const keys = savedKeys ? JSON.parse(savedKeys) : { gemini: "", openai: "", anthropic: "", mistral: "" };
    
    const savedCooldowns = localStorage.getItem(PROVIDER_COOLDOWNS_STORAGE_KEY);
    const cooldowns = savedCooldowns ? JSON.parse(savedCooldowns) : {};
    const now = Date.now();

    const getStatus = (pid: ProviderId): ProviderStatus => {
      if (cooldowns[pid] && (cooldowns[pid] as number) > now) return "Cooling Down";
      const key = keys[pid] || (pid === "gemini" ? GEMINI_API_KEY : "");
      return key ? "Connected" : "Not Added";
    };

    return {
      gemini: getStatus("gemini"),
      openai: getStatus("openai"),
      anthropic: getStatus("anthropic"),
      mistral: getStatus("mistral")
    };
  });
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [tempKeyInput, setTempKeyInput] = useState<Record<ProviderId, string>>({
    gemini: "", openai: "", anthropic: "", mistral: ""
  });

  // --- Refs ---
  const abortControllerRef = useRef<AbortController | null>(null);
  const cacheRef = useRef<AppCache>({
    jdAnalysis: { input: "", result: null },
    refinement: { input: "", verbs: "", verbMode: "", result: null },
    tailoring: { resume: "", jd: "", bullets: "", result: null }
  });
  const pdfRef = useRef<HTMLDivElement>(null);

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(bulletSets));
  }, [bulletSets]);

  useEffect(() => {
    localStorage.setItem("AIS_APPLICATIONS", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("AIS_RESUME_HISTORY", JSON.stringify(resumeHistory));
  }, [resumeHistory]);

  useEffect(() => {
    localStorage.setItem(PROVIDER_COOLDOWNS_STORAGE_KEY, JSON.stringify(rateLimitedProviders));
  }, [rateLimitedProviders]);

  // Cooldown Ticker Effect
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const needsUpdate = Object.entries(rateLimitedProviders).some(([_, end]) => now >= (end as number));
      
      if (needsUpdate) {
        setRateLimitedProviders(prev => {
          const next: Record<string, number> = {};
          let changed = false;
          Object.entries(prev).forEach(([pid, end]) => {
            const endTime = end as number;
            if (now < endTime) {
              next[pid] = endTime;
            } else {
              changed = true;
              // Reset status back to Connected if it was cooling down
              setProviderStatuses(prevStatuses => ({
                ...prevStatuses,
                [pid]: providerKeys[pid as ProviderId] || (pid === 'gemini' && GEMINI_API_KEY) ? "Connected" : "Not Added"
              }));
            }
          });
          return changed ? next : prev;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [rateLimitedProviders, providerKeys]);

  // --- AI Call Wrapper ---
  const safeAiCall = useCallback(async <T,>(
    operation: (pid: ProviderId, key: string) => Promise<T>,
    label: string,
    statusText?: string
  ): Promise<T | null> => {
    const startTime = performance.now();
    
    if (abortControllerRef.current) abortControllerRef.current.abort();
    abortControllerRef.current = new AbortController();

    if (statusText) setLoadingStatus(statusText);
    
    // Check if current provider is in cooldown
    const now = Date.now();
    if (rateLimitedProviders[activeProvider] && now < rateLimitedProviders[activeProvider]) {
      const waitSec = Math.ceil((rateLimitedProviders[activeProvider] - now) / 1000);
      
      // Auto-switch attempt if current is cooling down
      const fallback = (Object.entries(providerKeys)
          .find(([id, key]) => id !== activeProvider && (key || (id === 'gemini' && GEMINI_API_KEY)) && (!rateLimitedProviders[id as ProviderId] || now > (rateLimitedProviders[id as ProviderId] || 0)))?.[0] as ProviderId) || null;

      if (fallback) {
        console.warn(`[AI-AUTO-SWITCH] ${activeProvider.toUpperCase()} is cooling down. Switching to ${fallback.toUpperCase()}`);
        setActiveProvider(fallback);
        localStorage.setItem(ACTIVE_PROVIDER_STORAGE_KEY, fallback);
        // Continue with the new provider
        return operation(fallback, providerKeys[fallback] || (fallback === 'gemini' ? GEMINI_API_KEY : ""));
      }

      setError({ message: `${providers[activeProvider].name} is cooling down. Recovery in ${waitSec}s.` });
      setLoadingStatus("");
      return null;
    }

    const providerKey = providerKeys[activeProvider] || (activeProvider === "gemini" ? GEMINI_API_KEY : "");
    if (!providerKey) {
      setError({ message: `API key for ${providers[activeProvider].name} is required to continue.` });
      setIsSettingsOpen(true);
      setLoadingStatus("");
      return null;
    }

    console.log(`[AI-DISPATCH] Using ${activeProvider.toUpperCase()} for ${label}`);

    try {
      const result = await operation(activeProvider, providerKey);
      const endTime = performance.now();
      console.log(`[AI-PERF] ${activeProvider}:${label} took ${((endTime - startTime) / 1000).toFixed(2)}s`);
      setLoadingStatus("");
      return result;
    } catch (err: any) {
      if (err.name === 'AbortError') return null;

      const errorMessage = err.message || "";
      const isQuotaError = 
        err.status === 429 || 
        errorMessage.includes("429") || 
        errorMessage.toLowerCase().includes("quota") ||
        errorMessage.toLowerCase().includes("rate limit") ||
        errorMessage.toLowerCase().includes("billing") ||
        errorMessage.toLowerCase().includes("too many requests");
      
      if (isQuotaError) {
        // Mark as cooling down (60 second cooldown)
        const cooldownMs = 60 * 1000;
        setRateLimitedProviders(prev => ({ ...prev, [activeProvider]: Date.now() + cooldownMs }));
        setProviderStatuses(prev => ({ ...prev, [activeProvider]: "Cooling Down" }));

        const fallback = (Object.entries(providerKeys)
          .find(([id, key]) => id !== activeProvider && (key || (id === 'gemini' && GEMINI_API_KEY)) && (!rateLimitedProviders[id as ProviderId] || Date.now() > (rateLimitedProviders[id as ProviderId] || 0)))?.[0] as ProviderId) || null;

        if (fallback) {
          console.warn(`[AI-FAILOVER] ${activeProvider.toUpperCase()} rate limited. Switching to ${fallback.toUpperCase()}`);
          setError({ 
            message: `${providers[activeProvider].name} temporarily unavailable. Switched to ${providers[fallback].name}.`,
            type: 'quota',
            fallback: fallback
          });
          // Perform the switch immediately
          setActiveProvider(fallback);
          localStorage.setItem(ACTIVE_PROVIDER_STORAGE_KEY, fallback);
          // Auto-continue with the new provider
          return operation(fallback, providerKeys[fallback] || (fallback === 'gemini' ? GEMINI_API_KEY : ""));
        } else {
          setError({ 
            message: `${providers[activeProvider].name} is cooling down. No other providers are ready.`,
            type: 'quota'
          });
        }
      } else {
        setError({ message: `AI failure: ${errorMessage.substring(0, 80)}...` });
      }
      setLoadingStatus("");
      return null;
    }
  }, [activeProvider, providerKeys, rateLimitedProviders]);

  // --- Actions ---
  const validateKeyForProvider = async (pid: ProviderId, key: string) => {
    if (!key.trim()) return;
    setProviderStatuses(prev => ({ ...prev, [pid]: "Validating..." }));
    try {
      const isValid = await providers[pid].validateKey(key);
      if (isValid) {
        const newKeys = { ...providerKeys, [pid]: key };
        setProviderKeys(newKeys);
        localStorage.setItem(PROVIDER_KEYS_STORAGE_KEY, JSON.stringify(newKeys));
        setProviderStatuses(prev => ({ ...prev, [pid]: "Connected" }));
        setTempKeyInput(prev => ({ ...prev, [pid]: "" }));
      }
    } catch (err: any) {
      const msg = err.message || "";
      if (err.status === 429 || msg.includes("429") || msg.toLowerCase().includes("quota")) {
        setRateLimitedProviders(prev => ({ ...prev, [pid]: Date.now() + 60 * 1000 }));
        setProviderStatuses(prev => ({ ...prev, [pid]: "Cooling Down" }));
        
        // Even if it hit a quota, the key itself might be valid (e.g. billing limit reached)
        // User instructions say: "Do NOT mark the API key as invalid"
        const newKeys = { ...providerKeys, [pid]: key };
        setProviderKeys(newKeys);
        localStorage.setItem(PROVIDER_KEYS_STORAGE_KEY, JSON.stringify(newKeys));
        setTempKeyInput(prev => ({ ...prev, [pid]: "" }));
      } else {
        setProviderStatuses(prev => ({ ...prev, [pid]: "Invalid" }));
      }
    }
  };

  const removeProviderKey = (pid: ProviderId) => {
    const newKeys = { ...providerKeys, [pid]: "" };
    setProviderKeys(newKeys);
    localStorage.setItem(PROVIDER_KEYS_STORAGE_KEY, JSON.stringify(newKeys));
    setProviderStatuses(prev => ({ ...prev, [pid]: "Not Added" }));
    if (activeProvider === pid) setActiveProvider("gemini");
  };

  const clearCooldown = (pid: ProviderId) => {
    setRateLimitedProviders(prev => {
      const next = { ...prev };
      delete next[pid];
      return next;
    });
    setProviderStatuses(prev => ({
      ...prev,
      [pid]: providerKeys[pid as ProviderId] || (pid === 'gemini' && GEMINI_API_KEY) ? "Connected" : "Not Added"
    }));
  };

  const switchActiveProvider = (pid: ProviderId) => {
    setActiveProvider(pid);
    localStorage.setItem(ACTIVE_PROVIDER_STORAGE_KEY, pid);
    setSuccessMessage(`${providers[pid].name} activated successfully`);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const processResumeFile = async (file: File) => {
    setIsProcessingFile(true);
    setError(null);
    try {
      const type = file.name.split('.').pop()?.toLowerCase();
      let rawText = "";
      if (type === "pdf") {
        if (activeProvider !== "gemini") throw new Error("PDF extraction is currently optimized for Gemini.");
        const reader = new FileReader();
        const base64 = await new Promise<string>((res) => {
          reader.onload = () => res((reader.result as string).split(',')[1]);
          reader.readAsDataURL(file);
        });
        rawText = await safeAiCall(() => providers.gemini.extractText(base64, providerKeys.gemini || GEMINI_API_KEY), "EXTRACT", "Extracting PDF...") || "";
      } else if (type === "docx") {
        rawText = (await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value;
      } else if (type === "txt") {
        rawText = await file.text();
      } else {
        throw new Error("Unsupported format (PDF/DOCX/TXT only).");
      }
      if (rawText) {
        setUploadedFileName(file.name);
        setResumeContent(cleanInput(rawText));
      }
    } catch (err: any) {
      setError({ message: err.message });
    } finally {
      setIsProcessingFile(false);
    }
  };

  const analyzeJob = useCallback(async () => {
    const cleaned = cleanInput(jobDescription);
    if (!cleaned) return setError({ message: "Job description is empty." });
    if (cacheRef.current.jdAnalysis.input === cleaned && cacheRef.current.jdAnalysis.result) {
      return setAnalysisResult(cacheRef.current.jdAnalysis.result);
    }

    setIsAnalyzing(true);
    setError(null);
    const res = await safeAiCall((pid, key) => providers[pid].analyzeJD(cleaned, key), "ANALYSIS", "Analyzing Job...");
    if (res) {
      setAnalysisResult(res);
      cacheRef.current.jdAnalysis = { input: cleaned, result: res };
      
      if (progressionMode === "automatic") {
        setSuccessMessage("Analysis complete. Moving to Point Refinement...");
        setTimeout(() => {
          setMode("refinement");
          setSuccessMessage(null);
        }, 1500);
      } else {
        setSuccessMessage("Analysis complete. Review results below.");
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    }
    setIsAnalyzing(false);
  }, [jobDescription, safeAiCall, progressionMode]);

  const refinePoints = useCallback(async () => {
    const active = bulletSets.filter(s => s.content.trim());
    if (!active.length) return setError({ message: "No bullet points provided." });
    
    const inputKey = active.map(s => s.content).join("\n");
    const verbs = analysisResult?.actionVerbs || [];
    const verbsKey = verbs.join(",");

    if (cacheRef.current.refinement.input === inputKey && cacheRef.current.refinement.verbs === verbsKey && cacheRef.current.refinement.verbMode === jdVerbMode && cacheRef.current.refinement.result) {
      const cached = cacheRef.current.refinement.result;
      setBulletSets(prev => prev.map(s => {
        const idx = active.findIndex(a => a.id === s.id);
        return idx !== -1 ? { ...s, refined: cached.refinedSets[idx] } : s;
      }));
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    const res = await safeAiCall<RefinementResult>((pid, key) => providers[pid].refinePoints(active.map(a => a.content), verbs, jdVerbMode, key), "REFINEMENT", "Refining Bullets...");
    if (res) {
      setBulletSets(prev => prev.map(s => {
        const idx = active.findIndex(a => a.id === s.id);
        return idx !== -1 ? { ...s, refined: res.refinedSets[idx] } : s;
      }));
      cacheRef.current.refinement = { input: inputKey, verbs: verbsKey, verbMode: jdVerbMode, result: res };
    }
    setIsAnalyzing(false);
  }, [bulletSets, analysisResult, jdVerbMode, safeAiCall]);

  const tailorResume = useCallback(async () => {
    const cleanedRes = cleanInput(resumeContent);
    const cleanedJD = cleanInput(jobDescription);
    const refinedText = bulletSets.flatMap(s => s.refined).map(p => p.refined).join("\n");
    const skills = analysisResult?.technicalSkillsGroups.map(g => `${g.category}: ${g.skills.join(", ")}`).join("\n") || "";

    if (cacheRef.current.tailoring.resume === cleanedRes && cacheRef.current.tailoring.jd === cleanedJD && cacheRef.current.tailoring.bullets === refinedText && cacheRef.current.tailoring.result) {
      setTailoredResume(cacheRef.current.tailoring.result);
      return setMode("output");
    }

    setIsAnalyzing(true);
    setError(null);
    const res = await safeAiCall<ResumeData>((pid, key) => providers[pid].tailorResume(cleanedRes, cleanedJD, skills, refinedText, key, isMaxMatch), "TAILORING", "Tailoring Resume...");
    if (res) {
      setTailoredResume(res);
      cacheRef.current.tailoring = { resume: cleanedRes, jd: cleanedJD, bullets: refinedText, result: res };
      
      // Calculate scores after tailoring
      const originalText = await safeAiCall<string>(() => Promise.resolve(cleanedRes), "PREP", "Analyzing original...");
      const trimmedRes = JSON.stringify(res).substring(0, 10000);
      
      const originalScore = await safeAiCall<MatchScoreResult>((pid, key) => providers[pid].getMatchScore(cleanedRes, cleanedJD, key), "SCORE-ORIGINAL", "Scoring original...");
      const currentScore = await safeAiCall<MatchScoreResult>((pid, key) => providers[pid].getMatchScore(trimmedRes, cleanedJD, key), "SCORE-TAILORED", "Scoring tailored...");
      
      const scores = {
        original: originalScore,
        tailored: isMaxMatch ? null : currentScore,
        maxMatch: isMaxMatch ? currentScore : null
      };
      setMatchScores(scores);

      // Auto-save version
      const newVersion: ResumeVersion = {
        id: Date.now().toString(),
        name: `Tailored: ${res.title || "Resume"}`,
        timestamp: new Date().toISOString(),
        jd: cleanedJD,
        data: res,
        scores
      };
      setResumeHistory(prev => [newVersion, ...prev]);

      setMode("output");
    }
    setIsAnalyzing(false);
  }, [resumeContent, jobDescription, bulletSets, analysisResult, safeAiCall, isMaxMatch]);

  const downloadPDF = async () => {
    if (!pdfRef.current) return;
    setIsExporting(true);
    setLoadingStatus("Generating PDF...");
    try {
      const canvas = await html2canvas(pdfRef.current, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
      const img = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      pdf.addImage(img, "PNG", 0, 0, pdfWidth, (pdf.getImageProperties(img).height * pdfWidth) / pdf.getImageProperties(img).width);
      pdf.save(`${tailoredResume?.name?.replace(/\s+/g, '_') || 'Resume'}_Tailored.pdf`);
    } catch (err) {
      setError({ message: "PDF generation failed." });
    } finally {
      setIsExporting(false);
      setLoadingStatus("");
    }
  };

  const generateCoverLetter = async (config: CoverLetterConfig) => {
    if (!tailoredResume) return;
    const result = await safeAiCall(
      (pid, key) => providers[pid].generateCoverLetter(tailoredResume, jobDescription, config, key),
      "Cover Letter Generation",
      "Drafting Cover Letter..."
    );
    if (result) {
      setCoverLetter(result);
      setSuccessMessage("Cover letter generated!");
    }
  };

  const evaluateBullets = async (bullets: string[]) => {
    const result = await safeAiCall(
      (pid, key) => providers[pid].evaluateBullets(bullets, jobDescription, key),
      "Bullet Evaluation",
      "Scoring Bullets..."
    );
    if (result) setBulletEvaluations(result);
  };

  const saveApplication = (app: Omit<JobApplication, 'id'>) => {
    const newApp: JobApplication = { ...app, id: Date.now().toString() };
    setApplications(prev => [newApp, ...prev]);
    setSuccessMessage(`Application for ${app.company} saved to tracker!`);
  };

  const saveResumeVersion = (name: string) => {
    if (!tailoredResume) return;
    const newVersion: ResumeVersion = {
      id: Date.now().toString(),
      name,
      timestamp: new Date().toISOString(),
      jd: jobDescription,
      data: tailoredResume,
      scores: matchScores
    };
    setResumeHistory(prev => [newVersion, ...prev]);
    setSuccessMessage(`Resume version "${name}" saved!`);
  };

  const resetAll = () => {
    setMode("analysis");
    setJobDescription("");
    setResumeContent("");
    setBulletSets(DEFAULT_BULLET_SETS);
    setAnalysisResult(null);
    setTailoredResume(null);
    setUploadedFileName(null);
    setError(null);
  };

  // --- Render Helpers ---
  const updateSetContent = (id: string, content: string) => {
    setBulletSets(prev => prev.map(s => s.id === id ? { ...s, content } : s));
  };
  const addSet = () => setBulletSets(prev => [...prev, { id: String(prev.length + 1), label: `Set ${prev.length + 1}`, content: "", refined: [] }]);
  const removeSet = (id: string) => setBulletSets(prev => prev.length > 1 ? prev.filter(s => s.id !== id) : prev);
  const clearSet = (id: string) => setBulletSets(prev => prev.map(s => s.id === id ? { ...s, content: "", refined: [] } : s));

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <Sidebar 
        mode={mode} 
        setMode={setMode} 
        activeProvider={activeProvider} 
        providerKeys={providerKeys} 
        providerStatuses={providerStatuses}
        setIsSettingsOpen={setIsSettingsOpen} 
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-slate-500">Mode:</span>
            <span className="font-semibold py-1 px-3 bg-slate-100 rounded-full">
              {mode === "analysis" ? "JD Analysis" : mode === "refinement" ? "Point Refinement" : mode === "tailoring" ? "ATS Tailoring" : "Final Download"}
            </span>
          </div>
          <div className="flex gap-2 text-[10px] text-slate-400 font-mono items-center">
            {isAnalyzing && (
              <span className="flex items-center gap-2 text-indigo-500">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>{loadingStatus || "PROCESSING..."}</span>
              </span>
            )}
            {!isAnalyzing && "ENG_STATE: IDLE"}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-3 text-red-700 text-xs font-medium sticky top-0 z-20 shadow-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p>{error.message}</p>
                  {error.type === 'quota' && error.fallback && (
                    <button 
                      onClick={() => {
                        switchActiveProvider(error.fallback!);
                        setError(null);
                        setTimeout(() => {
                          if (mode === 'analysis') analyzeJob();
                          else if (mode === 'refinement') refinePoints();
                          else if (mode === 'tailoring') tailorResume();
                        }, 100);
                      }}
                      className="mt-2 flex items-center gap-1.5 px-2.5 py-1 bg-white border border-red-200 hover:bg-red-100 text-red-700 rounded-lg transition-all font-bold uppercase tracking-widest text-[9px] shadow-sm"
                    >
                      <RefreshCcw className="w-3 h-3" />
                      Retry with {providers[error.fallback].name}
                    </button>
                  )}
                </div>
                <button onClick={() => setError(null)} className="p-1 hover:bg-red-100 rounded-md transition-colors shrink-0">
                  <X className="w-3 h-3" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {mode === "analysis" && (
            <AnalysisSection 
              jobDescription={jobDescription} setJobDescription={setJobDescription}
              isAnalyzing={isAnalyzing} analyzeJob={analyzeJob} result={analysisResult} 
              progressionMode={progressionMode} setProgressionMode={setProgressionMode}
              setMode={setMode}
            />
          )}

          {mode === "refinement" && (
            <RefinementSection 
              bulletSets={bulletSets} addSet={addSet} resetAllSets={() => setBulletSets(DEFAULT_BULLET_SETS)} 
              clearSet={clearSet} removeSet={removeSet} updateSetContent={updateSetContent}
              jdVerbMode={jdVerbMode} setJdVerbMode={setJdVerbMode} refinePoints={refinePoints}
              isAnalyzing={isAnalyzing} setMode={setMode}
              evaluateBullets={evaluateBullets} bulletEvaluations={bulletEvaluations}
            />
          )}

          {mode === "tailoring" && (
            <TailoringSection 
              resumeContent={resumeContent} setResumeContent={setResumeContent} jobDescription={jobDescription}
              bulletSets={bulletSets} uploadedFileName={uploadedFileName} isProcessingFile={isProcessingFile}
              handleFileChange={(e) => { const f = e.target.files?.[0]; if (f) processResumeFile(f); }} 
              removeFile={() => { setUploadedFileName(null); setResumeContent(""); }}
              tailorResume={tailorResume} isAnalyzing={isAnalyzing}
              isMaxMatch={isMaxMatch} setIsMaxMatch={setIsMaxMatch}
            />
          )}

          {mode === "output" && (
            <OutputSection 
              tailoredResume={tailoredResume} cleanupMode={cleanupMode} setCleanupMode={setCleanupMode}
              downloadPDF={downloadPDF} isExporting={isExporting} resetAll={resetAll} pdfRef={pdfRef}
              matchScores={matchScores}
              coverLetter={coverLetter} generateCoverLetter={generateCoverLetter}
              isAnalyzing={isAnalyzing} saveApplication={saveApplication}
            />
          )}

          {mode === "tracker" && (
            <TrackerSection 
              applications={applications} resumeHistory={resumeHistory}
              setApplications={setApplications} setResumeHistory={setResumeHistory}
              setMode={setMode} setTailoredResume={setTailoredResume}
              setMatchScores={setMatchScores} setJobDescription={setJobDescription}
            />
          )}
        </div>

        <SettingsModal 
          isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)}
          activeProvider={activeProvider} switchActiveProvider={switchActiveProvider}
          providerKeys={providerKeys} providerStatuses={providerStatuses}
          rateLimitedProviders={rateLimitedProviders}
          tempKeyInput={tempKeyInput} setTempKeyInput={setTempKeyInput}
          validateKeyForProvider={validateKeyForProvider} removeProviderKey={removeProviderKey}
          successMessage={successMessage}
          clearCooldown={clearCooldown}
        />

        <footer className="h-12 border-t border-slate-200 bg-white px-8 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
          <div className="flex gap-4">
            <span className="font-medium">Insights Engine v{analysisResult ? "2.5" : "1.0"}</span>
            <span className="text-green-500 uppercase tracking-widest flex items-center gap-1 font-bold">
              <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
              Privacy Active
            </span>
          </div>
          <div>&copy; 2024 CareerWriter Expert Tools</div>
        </footer>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
}
