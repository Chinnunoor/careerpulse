import { ProviderId, AnalysisResult, RefinedPoint, ResumeData, JDVerbMode, MatchScoreResult } from "./lib/ai/providers";

export type { ProviderId, AnalysisResult, RefinedPoint, ResumeData, JDVerbMode, MatchScoreResult };

export type AppMode = "analysis" | "refinement" | "tailoring" | "output" | "tracker";
export type CleanupMode = "keep-all" | "remove-empty" | "smart";
export type ProgressionMode = "automatic" | "manual";

export type ProviderStatus = "Not Added" | "Connected" | "Active" | "Cooling Down" | "Invalid" | "Error";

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

export interface BulletSet {
  id: string;
  label: string;
  content: string;
  refined: RefinedPoint[];
}

export interface AppError {
  message: string;
  type?: 'quota';
  fallback?: ProviderId;
}

export interface AppCache {
  jdAnalysis: { input: string; result: AnalysisResult | null };
  refinement: { input: string; verbs: string; verbMode: JDVerbMode | ""; result: any };
  tailoring: { resume: string; jd: string; bullets: string; result: ResumeData | null };
}
