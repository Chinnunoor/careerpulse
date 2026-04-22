<<<<<<< HEAD
import { ProviderId, AnalysisResult, RefinedPoint, ResumeData, JDVerbMode, MatchScoreResult } from "./lib/ai/providers";

export type { ProviderId, AnalysisResult, RefinedPoint, ResumeData, JDVerbMode, MatchScoreResult };

export type AppMode = "analysis" | "refinement" | "tailoring" | "output" | "tracker";
export type CleanupMode = "keep-all" | "remove-empty" | "smart";
export type ProgressionMode = "automatic" | "manual";

export type ProviderStatus = "Not Added" | "Connected" | "Active" | "Cooling Down" | "Invalid" | "Error";
=======
import { ProviderId, AnalysisResult, RefinedPoint, ResumeData, JDVerbMode, MatchScoreResult, FormatProfile } from "./lib/ai/providers";

export type { ProviderId, AnalysisResult, RefinedPoint, ResumeData, JDVerbMode, MatchScoreResult, FormatProfile };

export type AppMode = "analysis" | "refinement" | "tailoring" | "output" | "tracker";
export type CleanupMode = "keep-all" | "remove-empty" | "remove-weak" | "compact-fit";
export type ProgressionMode = "automatic" | "manual";
export type ResumeTemplate = "simple" | "modern" | "compact" | "professional" | "preserved";

export type ProviderStatus = "Not Added" | "Connected" | "Ready" | "Active" | "Cooling Down" | "Invalid" | "Error";
>>>>>>> b0ef6bf (Update project with latest local changes)

export type ApplicationStatus = "Saved" | "Applied" | "Interviewing" | "Rejected" | "Offer" | "Closed";

export interface JobApplication {
  id: string;
  company: string;
  title: string;
  link?: string;
  dateApplied?: string;
  status: ApplicationStatus;
  notes?: string;
  resumeId: string;
  coverLetterId?: string;
}

export interface ResumeVersion {
  id: string;
  name: string;
  timestamp: string;
  jd: string;
  data: ResumeData;
  scores: {
    original?: MatchScoreResult;
    tailored?: MatchScoreResult;
    maxMatch?: MatchScoreResult;
  };
}

export interface BulletStrength {
  score: number; // 1-10
  level: "Weak" | "Moderate" | "Strong" | "Excellent";
  feedback: string;
  suggestion: string;
}

export interface CoverLetterConfig {
  style: "Professional" | "Enthusiastic" | "Formal" | "Concise";
  length: "Short" | "Medium" | "Detailed";
  tone: "Formal" | "Professional" | "Warm";
  companyName: string;
  hiringManager?: string;
}

<<<<<<< HEAD
=======
export interface LogEntry {
  type: "success" | "skip" | "error" | "info";
  message: string;
  timestamp: number;
}

>>>>>>> b0ef6bf (Update project with latest local changes)
export interface BulletSet {
  id: string;
  label: string;
  content: string;
  refined: RefinedPoint[];
<<<<<<< HEAD
=======
  isRefining?: boolean;
  error?: string | null;
  progressLogs?: LogEntry[];
>>>>>>> b0ef6bf (Update project with latest local changes)
}

export interface AppError {
  message: string;
  type?: 'quota';
  fallback?: ProviderId;
}

export interface AppCache {
  jdAnalysis: { input: string; result: AnalysisResult | null };
<<<<<<< HEAD
  refinement: { input: string; verbs: string; verbMode: JDVerbMode | ""; result: any };
  tailoring: { resume: string; jd: string; bullets: string; result: ResumeData | null };
=======
  refinement: { 
    [id: string]: { input: string; verbs: string; result: RefinedPoint[] } 
  };
  perBulletRefinement: {
    [key: string]: RefinedPoint; // key = bullet + verb + mode
  };
  tailoring: {
    formatProfile: { resume: string; result: FormatProfile | null };
    structure: { resume: string; result: ResumeData | null };
    optimized: { structure: string; jd: string; result: ResumeData | null };
    maxMatch: { optimized: string; jd: string; result: ResumeData | null };
    summary: { original: string; jd: string; result: string | null };
    jobTitle: { original: string; jd: string; result: string | null };
  };
  insights: { tailored: string; jd: string; result: ResumeData["insights"] | null };
>>>>>>> b0ef6bf (Update project with latest local changes)
}
