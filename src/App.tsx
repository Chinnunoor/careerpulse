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
<<<<<<< HEAD
=======
import { 
  Document, 
  Packer, 
  Paragraph, 
  TextRun, 
  HeadingLevel, 
  AlignmentType,
} from "docx";
import { saveAs } from "file-saver";
>>>>>>> b0ef6bf (Update project with latest local changes)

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
<<<<<<< HEAD
  ProviderStatus
=======
  ProviderStatus,
  ResumeTemplate
>>>>>>> b0ef6bf (Update project with latest local changes)
} from "./types";
import { 
  providers, 
  ProviderId, 
  AnalysisResult, 
<<<<<<< HEAD
  RefinementResult, 
  ResumeData,
  JDVerbMode
=======
  RefinedPoint, 
  ResumeData,
  JDVerbMode,
  FormatProfile,
  JDVerbHelper
>>>>>>> b0ef6bf (Update project with latest local changes)
} from "./lib/ai/providers";
import { 
  GEMINI_API_KEY, 
  DEFAULT_BULLET_SETS, 
  RESUME_STORAGE_KEY,
  PROVIDER_KEYS_STORAGE_KEY,
  ACTIVE_PROVIDER_STORAGE_KEY,
  PROVIDER_COOLDOWNS_STORAGE_KEY
} from "./constants";
<<<<<<< HEAD
import { cleanInput } from "./lib/utils";
=======
import { cleanInput, sanitizeResumeData } from "./lib/utils";
>>>>>>> b0ef6bf (Update project with latest local changes)

// Components
import { Sidebar } from "./components/layout/Sidebar";
import { SettingsModal } from "./components/SettingsModal";
import { AnalysisSection } from "./components/modes/AnalysisSection";
import { RefinementSection } from "./components/modes/RefinementSection";
import { TailoringSection } from "./components/modes/TailoringSection";
import { OutputSection } from "./components/modes/OutputSection";
import { TrackerSection } from "./components/modes/TrackerSection";

<<<<<<< HEAD
=======
// Persistence Keys
const PERSISTENT_TEMPLATE_STORAGE_KEY = "AIS_MASTER_TEMPLATE";

>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
=======
  const [originalTailoredResume, setOriginalTailoredResume] = useState<ResumeData | null>(null);
>>>>>>> b0ef6bf (Update project with latest local changes)
  const [isMaxMatch, setIsMaxMatch] = useState(false);
  const [matchScores, setMatchScores] = useState<{
    original: MatchScoreResult | null;
    tailored: MatchScoreResult | null;
    maxMatch: MatchScoreResult | null;
  }>({ original: null, tailored: null, maxMatch: null });
  
  const [cleanupMode, setCleanupMode] = useState<CleanupMode>("remove-empty");
<<<<<<< HEAD
  const [jdVerbMode, setJdVerbMode] = useState<JDVerbMode>("prefer");
  const [isExporting, setIsExporting] = useState(false);
=======
  const [activeTemplate, setActiveTemplate] = useState<ResumeTemplate>("preserved");
  const [jdVerbMode, setJdVerbMode] = useState<JDVerbMode>("prefer");
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState("");
>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
=======
  // Restore Master Template on Mount
  useEffect(() => {
    const saved = localStorage.getItem(PERSISTENT_TEMPLATE_STORAGE_KEY);
    if (saved) {
      const { profile, structure, rawText, fileName } = JSON.parse(saved);
      cacheRef.current.tailoring.formatProfile = { resume: rawText, result: profile };
      cacheRef.current.tailoring.structure = { resume: rawText, result: structure };
      setResumeContent(rawText);
      setUploadedFileName(fileName);
      
      // Sync bullet sets if they are empty
      setBulletSets(prev => {
        if (prev === DEFAULT_BULLET_SETS || prev.length === 0) {
           return structure.experience.map((exp: any, idx: number) => ({
            id: (idx + 1).toString(),
            label: exp.company || `Company ${idx + 1}`,
            content: exp.bullets.join("\n"),
            refined: [],
            isRefining: false
          }));
        }
        return prev;
      });
    }
  }, []);

>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
    refinement: { input: "", verbs: "", verbMode: "", result: null },
    tailoring: { resume: "", jd: "", bullets: "", result: null }
=======
    refinement: {},
    perBulletRefinement: {},
    tailoring: {
      formatProfile: { resume: "", result: null },
      structure: { resume: "", result: null },
      optimized: { structure: "", jd: "", result: null },
      maxMatch: { optimized: "", jd: "", result: null },
      summary: { original: "", jd: "", result: null },
      jobTitle: { original: "", jd: "", result: null },
    },
    insights: { tailored: "", jd: "", result: null }
>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
    statusText?: string
=======
    statusText?: string,
    timeoutMs: number = 30000
>>>>>>> b0ef6bf (Update project with latest local changes)
  ): Promise<T | null> => {
    const startTime = performance.now();
    
    if (abortControllerRef.current) abortControllerRef.current.abort();
    abortControllerRef.current = new AbortController();

    if (statusText) setLoadingStatus(statusText);
    
    // Check if current provider is in cooldown
    const now = Date.now();
    if (rateLimitedProviders[activeProvider] && now < rateLimitedProviders[activeProvider]) {
<<<<<<< HEAD
      const waitSec = Math.ceil((rateLimitedProviders[activeProvider] - now) / 1000);
      
      // Auto-switch attempt if current is cooling down
=======
>>>>>>> b0ef6bf (Update project with latest local changes)
      const fallback = (Object.entries(providerKeys)
          .find(([id, key]) => id !== activeProvider && (key || (id === 'gemini' && GEMINI_API_KEY)) && (!rateLimitedProviders[id as ProviderId] || now > (rateLimitedProviders[id as ProviderId] || 0)))?.[0] as ProviderId) || null;

      if (fallback) {
<<<<<<< HEAD
        console.warn(`[AI-AUTO-SWITCH] ${activeProvider.toUpperCase()} is cooling down. Switching to ${fallback.toUpperCase()}`);
        setActiveProvider(fallback);
        localStorage.setItem(ACTIVE_PROVIDER_STORAGE_KEY, fallback);
        // Continue with the new provider
        return operation(fallback, providerKeys[fallback] || (fallback === 'gemini' ? GEMINI_API_KEY : ""));
      }

      setError({ message: `${providers[activeProvider].name} is cooling down. Recovery in ${waitSec}s.` });
      setLoadingStatus("");
=======
        setActiveProvider(fallback);
        localStorage.setItem(ACTIVE_PROVIDER_STORAGE_KEY, fallback);
        return operation(fallback, providerKeys[fallback] || (fallback === 'gemini' ? GEMINI_API_KEY : ""));
      }
>>>>>>> b0ef6bf (Update project with latest local changes)
      return null;
    }

    const providerKey = providerKeys[activeProvider] || (activeProvider === "gemini" ? GEMINI_API_KEY : "");
    if (!providerKey) {
<<<<<<< HEAD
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
=======
      setError({ message: `API key for ${providers[activeProvider].name} is required.` });
      setIsSettingsOpen(true);
      return null;
    }

    const timeoutPromise = new Promise<null>((_, reject) => 
      setTimeout(() => reject(new Error(`STAGE_TIMEOUT:${label}`)), timeoutMs)
    );

    try {
      console.log(`[AI Call] Requested: ${activeProvider} | Label: ${label}`);
      const result = await Promise.race([
        operation(activeProvider, providerKey),
        timeoutPromise
      ]);
      
      console.log(`[AI Call] SUCCESS: ${activeProvider}`);
      setLoadingStatus("");
      return result as T;
    } catch (err: any) {
      if (err.name === 'AbortError') return null;
      
      const isTimeout = err.message.startsWith("STAGE_TIMEOUT");
      const errorMessage = err.message || "";
      console.error(`[AI Call] FAILURE: ${activeProvider} | Reason: ${errorMessage}`);

>>>>>>> b0ef6bf (Update project with latest local changes)
      const isQuotaError = 
        err.status === 429 || 
        errorMessage.includes("429") || 
        errorMessage.toLowerCase().includes("quota") ||
        errorMessage.toLowerCase().includes("rate limit") ||
<<<<<<< HEAD
        errorMessage.toLowerCase().includes("billing") ||
        errorMessage.toLowerCase().includes("too many requests");
      
      if (isQuotaError) {
        // Mark as cooling down (60 second cooldown)
=======
        errorMessage.toLowerCase().includes("too many requests");
      
      if (isTimeout) {
        setError({ message: `${label} took too long. Check input size or retry.` });
      } else if (isQuotaError) {
>>>>>>> b0ef6bf (Update project with latest local changes)
        const cooldownMs = 60 * 1000;
        setRateLimitedProviders(prev => ({ ...prev, [activeProvider]: Date.now() + cooldownMs }));
        setProviderStatuses(prev => ({ ...prev, [activeProvider]: "Cooling Down" }));

<<<<<<< HEAD
=======
        // FALLBACK LOGIC
>>>>>>> b0ef6bf (Update project with latest local changes)
        const fallback = (Object.entries(providerKeys)
          .find(([id, key]) => id !== activeProvider && (key || (id === 'gemini' && GEMINI_API_KEY)) && (!rateLimitedProviders[id as ProviderId] || Date.now() > (rateLimitedProviders[id as ProviderId] || 0)))?.[0] as ProviderId) || null;

        if (fallback) {
<<<<<<< HEAD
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
=======
          console.warn(`[AI Call] Quota reached on ${activeProvider}. Falling back to: ${fallback}`);
          setActiveProvider(fallback);
          localStorage.setItem(ACTIVE_PROVIDER_STORAGE_KEY, fallback);
          // Recursively call with the fallback provider
          return await operation(fallback, providerKeys[fallback] || (fallback === 'gemini' ? GEMINI_API_KEY : ""));
        } else {
          console.error(`[AI Call] Quota reached on ${activeProvider} and NO FALLBACK AVAILABLE.`);
          throw new Error("PROVIDER_QUOTA_EXCEEDED");
        }
      } else {
        console.error(`[AI Call] Runtime Error on ${activeProvider}. Falling back if possible.`);
        setError({ message: `AI failure in ${label}: ${errorMessage.substring(0, 80)}. Attempting fallback...` });

        // Force fallback on non-quota errors too if possible
        const fallback = (Object.entries(providerKeys)
          .find(([id, key]) => id !== activeProvider && (key || (id === 'gemini' && GEMINI_API_KEY)) && (!rateLimitedProviders[id as ProviderId] || Date.now() > (rateLimitedProviders[id as ProviderId] || 0)))?.[0] as ProviderId) || null;

        if (fallback) {
           setActiveProvider(fallback);
           return await operation(fallback, providerKeys[fallback] || (fallback === 'gemini' ? GEMINI_API_KEY : ""));
        }
>>>>>>> b0ef6bf (Update project with latest local changes)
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

<<<<<<< HEAD
=======
  const runRuntimeDiagnostic = async (pid: ProviderId) => {
    const key = providerKeys[pid] || (pid === 'gemini' ? GEMINI_API_KEY : "");
    if (!key) return;

    setProviderStatuses(prev => ({ ...prev, [pid]: "Validating..." }));
    try {
      console.log(`[Diagnostic] Testing ${pid} runtime capability...`);
      // Standard diagnostic: try a tiny refinement task
      const result = await providers[pid].refineSingleBullet(
        "Managed a team of software developers.",
        "Led",
        "prefer",
        key
      );

      if (result && result.refined) {
        setProviderStatuses(prev => ({ ...prev, [pid]: "Ready" }));
        setSuccessMessage(`${providers[pid].name} passed runtime diagnostic! All systems operational.`);
      } else {
        throw new Error("Provider returned empty diagnostic result.");
      }
    } catch (err: any) {
      console.error(`[Diagnostic] ${pid} failed:`, err);
      setProviderStatuses(prev => ({ ...prev, [pid]: "Error" }));
      setError({ message: `${providers[pid].name} runtime check failed: ${err.message}` });
    }
    setTimeout(() => setSuccessMessage(null), 3000);
  };

>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
        setResumeContent(cleanInput(rawText));
=======
        const cleaned = cleanInput(rawText);
        setResumeContent(cleaned);
        
        // --- Trigger Persistent Template Caching ---
        // We do this immediately to lock in the "Master Template"
        setLoadingStatus("Analyzing master template...");
        const formatProf = await safeAiCall<FormatProfile>((pid, key) => 
          providers[pid].extractFormatProfile(cleaned, key), 
          "MASTER-STYLE", "Analyzing your template style..."
        );
        if (formatProf) {
          cacheRef.current.tailoring.formatProfile = { resume: cleaned, result: formatProf };
        }
        
        const structure = await safeAiCall<ResumeData>((pid, key) => 
          providers[pid].extractResumeStructure(cleaned, "preserved", key), 
          "MASTER-STRUCTURE", "Mapping your resume sections..."
        );
        if (structure) {
          cacheRef.current.tailoring.structure = { resume: cleaned, result: structure };
          // Ensure the detected section order is stored in meta if formatProf found it
          if (formatProf && !structure.meta?.originalSectionOrder) {
            structure.meta = { ...structure.meta, originalSectionOrder: formatProf.sectionOrder };
          }
          
          // Persist to localStorage for "Analyze Once, Store Forever"
          localStorage.setItem(PERSISTENT_TEMPLATE_STORAGE_KEY, JSON.stringify({
            profile: formatProf,
            structure: structure,
            rawText: cleaned,
            fileName: file.name
          }));
          
          setActiveTemplate("preserved");
          
          // If structure has bullet points, update bulletSets to match
          if (structure.experience && structure.experience.length > 0) {
            const newSets: BulletSet[] = structure.experience.map((exp, idx) => ({
              id: (idx + 1).toString(),
              label: exp.company || `Company ${idx + 1}`,
              content: exp.bullets.join("\n"),
              refined: [],
              isRefining: false
            }));
            setBulletSets(newSets);
          }
        }
>>>>>>> b0ef6bf (Update project with latest local changes)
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

<<<<<<< HEAD
=======
  const refineSingleSet = useCallback(async (setId: string, startIndex: number = 0, bypassCache: boolean = false): Promise<{ nextIndex: number; interrupted: boolean }> => {
    const set = bulletSets.find(s => s.id === setId);
    if (!set || !set.content.trim()) return { nextIndex: startIndex, interrupted: false };

    const rawVerbs = analysisResult?.actionVerbs || [];
    const dedupedVerbs = JDVerbHelper.deduplicate(rawVerbs);
    const bullets = set.content.split("\n").filter(b => b.trim());
    
    setBulletSets(prev => prev.map(s => s.id === setId ? { 
      ...s, 
      isRefining: true, 
      error: null,
      progressLogs: [{ type: "info", message: "Starting sequential refinement...", timestamp: Date.now() }] 
    } : s));

    const newRefined: RefinedPoint[] = [];
    // We should initialize newRefined with existing ones if we are resuming?
    // Actually, bullets.length might be different if user edited. 
    // Let's stick to the core loop.
    let currentVerbIndex = startIndex;
    let interrupted = false;

    for (let i = 0; i < bullets.length; i++) {
        const bullet = bullets[i];
        const targetVerb = dedupedVerbs[currentVerbIndex] || null;
        
        // Cache Key: bullet + targetVerb + mode
        const cacheKey = `${bullet}|${targetVerb}|${jdVerbMode}`;
        
        // 1. Check Caches
        if (!bypassCache) {
            const cachedResult = cacheRef.current.perBulletRefinement[cacheKey];
            if (cachedResult) {
                newRefined.push(cachedResult);
                currentVerbIndex++;
                setBulletSets(prev => prev.map(s => s.id === setId ? { 
                    ...s, 
                    progressLogs: [...(s.progressLogs || []), { 
                        type: "success", 
                        message: `Bullet ${i+1} balanced (CACHED): ${cachedResult.verb || 'preserved'}`, 
                        timestamp: Date.now() 
                    }]
                } : s));
                continue;
            }
        }

        // 2. Local Skip optimization (Basic Well-Formed check)
        if (JDVerbHelper.isWellFormed(bullet, dedupedVerbs) && !bypassCache) {
            const skipResult = { original: bullet, refined: bullet, verb: null, hasMetric: true };
            newRefined.push(skipResult);
            // We don't necessarily want to "consume" a verb for a well-formed bullet if we didn't try to change it
            // but for sequential order, let's keep it simple: one bullet - one slot.
            currentVerbIndex++;
             setBulletSets(prev => prev.map(s => s.id === setId ? { 
                ...s, 
                progressLogs: [...(s.progressLogs || []), { 
                    type: "skip", 
                    message: `Bullet ${i+1} already strong. Moving next.`, 
                    timestamp: Date.now() 
                }]
            } : s));
            continue;
        }

        if (!targetVerb) {
             const fallback = { original: bullet, refined: bullet, verb: null, hasMetric: false };
             newRefined.push(fallback);
             setBulletSets(prev => prev.map(s => s.id === setId ? { 
                ...s, 
                progressLogs: [...(s.progressLogs || []), { 
                    type: "info", 
                    message: `Bullet ${i+1} preserved (no verbs remaining).`, 
                    timestamp: Date.now() 
                }]
            } : s));
             continue;
        }

        // 3. AI Refinement (Single Bullet)
        try {
            setBulletSets(prev => prev.map(s => s.id === setId ? { 
                ...s, 
                progressLogs: [...(s.progressLogs || []), { 
                    type: "info", 
                    message: `Refining Bullet ${i+1} with "${targetVerb}"...`, 
                    timestamp: Date.now() 
                }]
            } : s));

            const res = await safeAiCall<RefinedPoint>((pid, key) => 
                providers[pid].refineSingleBullet(bullet, targetVerb, jdVerbMode, key),
                `REFINEMENT-BULLET-${i}`, `Refining with ${targetVerb}...`
            );

            if (res) {
                newRefined.push(res);
                cacheRef.current.perBulletRefinement[cacheKey] = res;
                currentVerbIndex++;
                setBulletSets(prev => prev.map(s => s.id === setId ? { 
                    ...s, 
                    progressLogs: [...(s.progressLogs || []), { 
                        type: "success", 
                        message: `Bullet ${i+1} refined: ${res.verb || 'simplified'}`, 
                        timestamp: Date.now() 
                    }]
                } : s));
            } else {
                throw new Error("AI returned empty result");
            }
        } catch (err: any) {
             const isQuota = err.message === "PROVIDER_QUOTA_EXCEEDED" || 
                             err.message.includes("429") || 
                             err.message.toLowerCase().includes("quota");
             
             if (isQuota) {
                // Quota check: Stop processing and mark as interrupted
                // Fill remaining with a clear placeholder so the UI shows the original but labeled
                for (let j = i; j < bullets.length; j++) {
                    newRefined.push({ 
                        original: bullets[j], 
                        refined: bullets[j], 
                        verb: "Quota Interrupted (Original Kept)", 
                        hasMetric: false 
                    });
                }

                setBulletSets(prev => prev.map(s => s.id === setId ? { 
                    ...s, 
                    isRefining: false,
                    error: "Quota Interrupted",
                    progressLogs: [...(s.progressLogs || []), { 
                        type: "error", 
                        message: `⚠ Bullet ${i+1} paused: provider quota reached. Remaining bullets deferred.`, 
                        timestamp: Date.now() 
                    }]
                } : s));
                // We return currentVerbIndex so it can be resumed exactly from this point
                interrupted = true;
                break;
             }

             // Standard error: keep original and move to next
             const fallback = { original: bullet, refined: bullet, verb: "Error (kept original)", hasMetric: false };
             newRefined.push(fallback);
             setBulletSets(prev => prev.map(s => s.id === setId ? { 
                ...s, 
                progressLogs: [...(s.progressLogs || []), { 
                    type: "error", 
                    message: `Bullet ${i+1} failed: ${err.message || 'error'}. Original kept.`, 
                    timestamp: Date.now() 
                }]
            } : s));
            currentVerbIndex++; // Next verb
        }
        
        // Immediate partial save for UI feedback
        setBulletSets(prev => prev.map(s => s.id === setId ? { ...s, refined: [...newRefined] } : s));
    }

    if (!interrupted) {
        setBulletSets(prev => prev.map(s => s.id === setId ? { 
            ...s, 
            isRefining: false, 
            progressLogs: [...(s.progressLogs || []), { type: "success", message: "Set refinement complete.", timestamp: Date.now() }] 
        } : s));
    }

    return { nextIndex: currentVerbIndex, interrupted };
  }, [bulletSets, analysisResult, jdVerbMode, safeAiCall]);

>>>>>>> b0ef6bf (Update project with latest local changes)
  const refinePoints = useCallback(async () => {
    const active = bulletSets.filter(s => s.content.trim());
    if (!active.length) return setError({ message: "No bullet points provided." });
    
<<<<<<< HEAD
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
=======
    setIsAnalyzing(true);
    setError(null);
    setLoadingStatus("Running sequential refinement...");

    let globalVerbIndex = 0;
    let anyInterrupted = false;
    for (const set of active) {
        const result = await refineSingleSet(set.id, globalVerbIndex);
        globalVerbIndex = result.nextIndex;
        if (result.interrupted) {
            anyInterrupted = true;
            break;
        }
    }

    setIsAnalyzing(false);
    setLoadingStatus("");
    if (!anyInterrupted) {
        setSuccessMessage("All points refined successfully.");
        setTimeout(() => setSuccessMessage(null), 3000);
    } else {
        setError({ message: "Refinement partially interrupted by provider quota. You can retry remaining points later." });
    }
  }, [bulletSets, refineSingleSet]);

  const handleReloadSet = useCallback(async (setId: string, bypassCache: boolean = false) => {
    let offset = 0;
    const active = bulletSets.filter(s => s.content.trim());
    for (const s of active) {
      if (s.id === setId) break;
      offset += s.content.split("\n").filter(b => b.trim()).length;
    }
    await refineSingleSet(setId, offset, bypassCache);
  }, [bulletSets, refineSingleSet]);

  const updateTailoredResume = useCallback((newData: ResumeData) => {
    setTailoredResume(newData);
  }, []);

  const tailorResume = useCallback(async () => {
    setIsAnalyzing(true);
    setError(null);
    setLoadingStatus("Checking Prime Resume...");

    const cleanedJD = cleanInput(jobDescription).substring(0, 8000);
    const cleanedResText = cleanInput(resumeContent).substring(0, 15000);
    const skillsText = analysisResult?.technicalSkillsGroups.map(g => `${g.category}: ${g.skills.join(", ")}`).join("\n") || "";

    try {
      // Stage 1: Load Prime Resume (Preservation First)
      let formatProfile = cacheRef.current.tailoring.formatProfile.result;
      let baseData = cacheRef.current.tailoring.structure.result;

      // Ensure we have a master template to patch into
      if (!baseData || cacheRef.current.tailoring.structure.resume !== cleanedResText) {
        setLoadingStatus("Retrieving master structure...");
        baseData = await safeAiCall<ResumeData>((pid, key) => 
          providers[pid].extractResumeStructure(cleanedResText, "preserved", key), 
          "PRIME-LOAD", "Loading source structure..."
        );
        if (baseData) {
          cacheRef.current.tailoring.structure = { resume: cleanedResText, result: baseData };
          if (!formatProfile) {
            formatProfile = await safeAiCall<FormatProfile>((pid, key) => 
               providers[pid].extractFormatProfile(cleanedResText, key), 
               "PRIME-FORMAT", "Loading style profile..."
            );
            if (formatProfile) cacheRef.current.tailoring.formatProfile = { resume: cleanedResText, result: formatProfile };
          }
        }
      }
      if (!baseData) throw new Error("No source resume structure found. Please re-upload.");

      // Stage 2: Patch Local EXPERIENCE (Instant - No AI)
      setLoadingStatus("Patching experience blocks...");
      let workingData: ResumeData = {
        ...baseData,
        experience: baseData.experience.map((exp, idx) => {
          // Set 1 -> Exp 1, Set 2 -> Exp 2...
          const refinedSet = bulletSets[idx];
          if (refinedSet && refinedSet.refined.length > 0) {
            return { ...exp, bullets: refinedSet.refined.map(r => r.refined) };
          }
          return exp;
        }),
        meta: {
          originalSectionOrder: formatProfile?.sectionOrder || baseData.meta?.originalSectionOrder,
          layoutType: formatProfile?.layoutType || baseData.meta?.layoutType || 'standard'
        }
      };

      // Stage 3: Patch JOB TITLE (Cache Aware)
      let patchedTitle = cacheRef.current.tailoring.jobTitle.result;
      if (cacheRef.current.tailoring.jobTitle.original !== baseData.title || cacheRef.current.tailoring.jobTitle.jd !== cleanedJD || !patchedTitle) {
        setLoadingStatus("Patching target title...");
        patchedTitle = await safeAiCall<string>((pid, key) => 
          providers[pid].optimizeJobTitle(baseData.title, cleanedJD, key), 
          "PATCH-TITLE", "Tailoring job title..."
        );
        if (patchedTitle) cacheRef.current.tailoring.jobTitle = { original: baseData.title, jd: cleanedJD, result: patchedTitle };
      }
      if (patchedTitle) workingData.title = patchedTitle;

      // Stage 4: Patch SUMMARY (Cache Aware)
      let patchedSummary = cacheRef.current.tailoring.summary.result;
      if (cacheRef.current.tailoring.summary.original !== baseData.summary || cacheRef.current.tailoring.summary.jd !== cleanedJD || !patchedSummary) {
        setLoadingStatus("Patching summary...");
        patchedSummary = await safeAiCall<string>((pid, key) => 
          providers[pid].optimizeSummary(baseData.summary, cleanedJD, key), 
          "PATCH-SUMMARY", "Tailoring summary..."
        );
        if (patchedSummary) cacheRef.current.tailoring.summary = { original: baseData.summary, jd: cleanedJD, result: patchedSummary };
      }
      if (patchedSummary) workingData.summary = patchedSummary;

      // Stage 5: Patch TECHNICAL SKILLS (Cache Aware)
      const skillsKey = JSON.stringify(baseData.skills);
      let patchedSkills = cacheRef.current.tailoring.optimized.result?.skills;
      if (cacheRef.current.tailoring.optimized.structure !== skillsKey || cacheRef.current.tailoring.optimized.jd !== cleanedJD || !patchedSkills) {
        setLoadingStatus("Patching skill groups...");
        const newSkills = await safeAiCall<ResumeData['skills']>((pid, key) => 
          providers[pid].patchTechnicalSkills(baseData!.skills, cleanedJD, skillsText, key), 
          "PATCH-SKILLS", "Optimizing technical skills..."
        );
        if (newSkills) {
          patchedSkills = newSkills;
          cacheRef.current.tailoring.optimized = { structure: skillsKey, jd: cleanedJD, result: { ...workingData, skills: newSkills } };
        }
      }
      if (patchedSkills) workingData.skills = patchedSkills;

      // Stage 6: Final Local Reassembly & Content Guardrail
      setLoadingStatus("Running content guardrail...");
      const finalCleanedData = sanitizeResumeData(workingData);
      
      setTailoredResume(finalCleanedData);
      setOriginalTailoredResume(finalCleanedData);
      setActiveTemplate("preserved");
      
      // Stage 7: Background Work (Non-blocking) using cleaned data
      const fetchInsights = async () => {
        const tailoredKey = JSON.stringify(finalCleanedData);
        if (cacheRef.current.insights.tailored === tailoredKey && cacheRef.current.insights.jd === cleanedJD && cacheRef.current.insights.result) {
          setTailoredResume(prev => prev ? { ...prev, insights: cacheRef.current.insights.result! } : prev);
          return;
        }
        const insights = await safeAiCall<ResumeData['insights']>((pid, key) => 
          providers[pid].generateTailoringInsights(finalCleanedData, cleanedJD, key), 
          "BG-INSIGHTS", "Generating rationales..."
        );
        if (insights) {
           cacheRef.current.insights = { tailored: tailoredKey, jd: cleanedJD, result: insights };
           setTailoredResume(prev => prev ? { ...prev, insights } : prev);
        }
      };
      
      fetchInsights();

      const runScoring = async () => {
        const trimmedRes = JSON.stringify(finalCleanedData).substring(0, 10000);
        const originalScore = await safeAiCall<MatchScoreResult>((pid, key) => providers[pid].getMatchScore(cleanedResText, cleanedJD, key), "SCORE-ORIG", "Scoring original...");
        const currentScore = await safeAiCall<MatchScoreResult>((pid, key) => providers[pid].getMatchScore(trimmedRes, cleanedJD, key), "SCORE-TAILORED", "Scoring tailored...");
        
        const scores = { original: originalScore, tailored: isMaxMatch ? null : currentScore, maxMatch: isMaxMatch ? currentScore : null };
        setMatchScores(scores);

        const newVersion: ResumeVersion = {
          id: Date.now().toString(),
          name: `Tailored: ${finalCleanedData.title || "Resume"}`,
          timestamp: new Date().toISOString(),
          jd: cleanedJD,
          data: finalCleanedData,
          scores
        };
        setResumeHistory(prev => [newVersion, ...prev]);
      };
      runScoring();

      setMode("output");
    } catch (err: any) {
      console.error("[TAILOR-PATCH-FAIL]", err);
      setError({ message: err.message || "Tailoring patch system failed." });
    } finally {
      setIsAnalyzing(false);
      setLoadingStatus("");
    }
  }, [resumeContent, jobDescription, bulletSets, analysisResult, safeAiCall, isMaxMatch]);

  const downloadPDF = async (targetCompany?: string) => {
    if (!pdfRef.current || !tailoredResume) return;
    setIsExporting(true);
    setExportStatus("Paginating document...");
    
    try {
      const element = pdfRef.current;
      const canvas = await html2canvas(element, { 
        scale: 3, 
        useCORS: true, 
        backgroundColor: "#ffffff",
        logging: false,
        height: element.scrollHeight,
        windowHeight: element.scrollHeight
      });
      
      setExportStatus("Generating A4 pages...");
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      setExportStatus("Saving file...");
      const safePerson = tailoredResume.name.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_');
      const safeCompany = targetCompany ? targetCompany.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_') : 'Tailored';
      const fileName = `${safePerson}_${safeCompany}_Resume.pdf`;
      pdf.save(fileName);
      setSuccessMessage("PDF downloaded successfully!");
    } catch (err) {
      setError({ message: "PDF generation failed. Document might be too complex." });
    } finally {
      setIsExporting(false);
      setExportStatus("");
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  };

  const downloadDOCX = async (targetCompany?: string) => {
    if (!tailoredResume) return;
    setIsExporting(true);
    setExportStatus("Preparing Word document...");
    
    try {
      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({
              text: tailoredResume.name.toUpperCase(),
              heading: HeadingLevel.HEADING_1,
              alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
              text: tailoredResume.title,
              alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
              text: `${tailoredResume.contact.location} | ${tailoredResume.contact.phone} | ${tailoredResume.contact.email}`,
              alignment: AlignmentType.CENTER,
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              text: "PROFESSIONAL SUMMARY",
              heading: HeadingLevel.HEADING_2,
            }),
            new Paragraph({ text: tailoredResume.summary }),
            new Paragraph({ text: "" }),
            new Paragraph({
              text: "TECHNICAL EXPERTISE",
              heading: HeadingLevel.HEADING_2,
            }),
            ... (tailoredResume.skills || []).map(s => new Paragraph({
              children: [
                new TextRun({ text: `${s.category}: `, bold: true }),
                new TextRun((s.skills || []).join(", "))
              ]
            })),
            new Paragraph({ text: "" }),
            new Paragraph({
              text: "PROFESSIONAL EXPERIENCE",
              heading: HeadingLevel.HEADING_2,
            }),
            ...(tailoredResume.experience || []).flatMap(exp => [
              new Paragraph({
                children: [
                  new TextRun({ text: exp.company, bold: true }),
                  new TextRun({ text: `\t${exp.period}`, bold: true })
                ],
              }),
              new Paragraph({ text: `${exp.role} | ${exp.location}`, style: "italic" }),
              ...(exp.bullets || []).map(b => new Paragraph({ text: `• ${b}`, indent: { left: 360 } })),
              new Paragraph({ text: "" }),
            ]),
            new Paragraph({
              text: "EDUCATION",
              heading: HeadingLevel.HEADING_2,
            }),
            ...(tailoredResume.education || []).map(edu => new Paragraph({
              text: `${edu.school} - ${edu.degree} (${edu.period})`
            })),
          ],
        }],
      });

      const blob = await Packer.toBlob(doc);
      const safePerson = tailoredResume.name.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_');
      const safeCompany = targetCompany ? targetCompany.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_') : 'Tailored';
      saveAs(blob, `${safePerson}_${safeCompany}_Resume.docx`);
      setSuccessMessage("DOCX downloaded!");
    } catch (err) {
      setError({ message: "Word export failed." });
    } finally {
      setIsExporting(false);
      setExportStatus("");
    }
  };

  const downloadTXT = (targetCompany?: string) => {
    if (!tailoredResume) return;
    const content = `
${tailoredResume.name.toUpperCase()}
${tailoredResume.title}
${tailoredResume.contact.location} | ${tailoredResume.contact.phone} | ${tailoredResume.contact.email}

PROFESSIONAL SUMMARY
${tailoredResume.summary}

TECHNICAL EXPERTISE
${(tailoredResume.skills || []).map(s => `${s.category}: ${(s.skills || []).join(", ")}`).join('\n')}

PROFESSIONAL EXPERIENCE
${(tailoredResume.experience || []).map(exp => `
${exp.company} | ${exp.period}
${exp.role} | ${exp.location}
${(exp.bullets || []).map(b => `• ${b}`).join('\n')}
`).join('\n')}

EDUCATION
${(tailoredResume.education || []).map(edu => `${edu.school} - ${edu.degree} (${edu.period})`).join('\n')}
    `.trim();

    const safePerson = tailoredResume.name.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_');
    const safeCompany = targetCompany ? targetCompany.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_') : 'Tailored';
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `${safePerson}_${safeCompany}_Resume.txt`);
  };

  const copyToClipboard = (formatted: boolean) => {
    if (!tailoredResume) return;
    let content = "";
    if (formatted) {
      content = `
${tailoredResume.name}
${tailoredResume.title}
${tailoredResume.contact.email} | ${tailoredResume.contact.phone}

--- SUMMARY ---
${tailoredResume.summary}

--- EXPERIENCE ---
${(tailoredResume.experience || []).map(exp => `
${exp.company}
${exp.role} (${exp.period})
${(exp.bullets || []).map(b => `• ${b}`).join('\n')}
`).join('\n')}
      `.trim();
    } else {
      content = JSON.stringify(tailoredResume, null, 2);
    }
    
    navigator.clipboard.writeText(content).then(() => {
      setSuccessMessage("Copied to clipboard!");
      setTimeout(() => setSuccessMessage(null), 2000);
    });
>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
=======
    localStorage.removeItem(PERSISTENT_TEMPLATE_STORAGE_KEY);
>>>>>>> b0ef6bf (Update project with latest local changes)
    setMode("analysis");
    setJobDescription("");
    setResumeContent("");
    setBulletSets(DEFAULT_BULLET_SETS);
    setAnalysisResult(null);
    setTailoredResume(null);
    setUploadedFileName(null);
    setError(null);
<<<<<<< HEAD
=======
    cacheRef.current = {
      jdAnalysis: { input: "", result: null },
      refinement: {},
      tailoring: {
        formatProfile: { resume: "", result: null },
        structure: { resume: "", result: null },
        optimized: { structure: "", jd: "", result: null },
        maxMatch: { optimized: "", jd: "", result: null },
        summary: { original: "", jd: "", result: null },
        jobTitle: { original: "", jd: "", result: null },
      },
      insights: { tailored: "", jd: "", result: null }
    };
>>>>>>> b0ef6bf (Update project with latest local changes)
  };

  // --- Render Helpers ---
  const updateSetContent = (id: string, content: string) => {
    setBulletSets(prev => prev.map(s => s.id === id ? { ...s, content } : s));
  };
  const addSet = () => setBulletSets(prev => [...prev, { id: String(prev.length + 1), label: `Set ${prev.length + 1}`, content: "", refined: [] }]);
  const removeSet = (id: string) => setBulletSets(prev => prev.length > 1 ? prev.filter(s => s.id !== id) : prev);
  const clearSet = (id: string) => setBulletSets(prev => prev.map(s => s.id === id ? { ...s, content: "", refined: [] } : s));

<<<<<<< HEAD
=======
  const resetToGenerated = useCallback(() => {
    if (originalTailoredResume) {
      setTailoredResume(originalTailoredResume);
    }
  }, [originalTailoredResume]);

>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
              isAnalyzing={isAnalyzing} setMode={setMode}
=======
              handleReloadSet={handleReloadSet}
              isAnalyzing={isAnalyzing} loadingStatus={loadingStatus} setMode={setMode}
>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
=======
              loadingStatus={loadingStatus}
              error={error}
              tailoredData={tailoredResume}
>>>>>>> b0ef6bf (Update project with latest local changes)
            />
          )}

          {mode === "output" && (
            <OutputSection 
              tailoredResume={tailoredResume} cleanupMode={cleanupMode} setCleanupMode={setCleanupMode}
<<<<<<< HEAD
              downloadPDF={downloadPDF} isExporting={isExporting} resetAll={resetAll} pdfRef={pdfRef}
              matchScores={matchScores}
              coverLetter={coverLetter} generateCoverLetter={generateCoverLetter}
              isAnalyzing={isAnalyzing} saveApplication={saveApplication}
=======
              activeTemplate={activeTemplate} setActiveTemplate={setActiveTemplate}
              downloadPDF={downloadPDF} downloadDOCX={downloadDOCX} downloadTXT={downloadTXT} copyToClipboard={copyToClipboard}
              isExporting={isExporting} exportStatus={exportStatus} resetAll={resetAll} pdfRef={pdfRef}
              matchScores={matchScores}
              coverLetter={coverLetter} generateCoverLetter={generateCoverLetter}
              isAnalyzing={isAnalyzing} saveApplication={saveApplication}
              saveResumeVersion={saveResumeVersion}
              onUpdateResume={setTailoredResume}
              resetToGenerated={resetToGenerated}
>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
=======
          runRuntimeDiagnostic={runRuntimeDiagnostic}
>>>>>>> b0ef6bf (Update project with latest local changes)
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
