import React from "react";
<<<<<<< HEAD
import { Upload, CheckCircle2, AlertCircle, Zap, Loader2 } from "lucide-react";
import { BulletSet } from "../../types";
=======
import { Upload, CheckCircle2, AlertCircle, Zap, Loader2, RefreshCcw } from "lucide-react";
import { BulletSet, AppError } from "../../types";
import { TailoringInsights } from "../TailoringInsights";
import { ResumeData } from "../../lib/ai/providers";
>>>>>>> b0ef6bf (Update project with latest local changes)

interface TailoringSectionProps {
  resumeContent: string;
  setResumeContent: (content: string) => void;
  jobDescription: string;
  bulletSets: BulletSet[];
  uploadedFileName: string | null;
  isProcessingFile: boolean;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  removeFile: () => void;
  tailorResume: () => void;
  isAnalyzing: boolean;
  isMaxMatch: boolean;
  setIsMaxMatch: (val: boolean) => void;
<<<<<<< HEAD
=======
  loadingStatus?: string;
  error?: AppError | null;
  tailoredData?: ResumeData | null;
>>>>>>> b0ef6bf (Update project with latest local changes)
}

export const TailoringSection: React.FC<TailoringSectionProps> = ({
  resumeContent,
  setResumeContent,
  jobDescription,
  bulletSets,
  uploadedFileName,
  isProcessingFile,
  handleFileChange,
  removeFile,
  tailorResume,
  isAnalyzing,
  isMaxMatch,
<<<<<<< HEAD
  setIsMaxMatch
}) => {
  const hasRefinedBullets = bulletSets.some(s => s.refined.length > 0);
  const refinedSetsCount = bulletSets.filter(s => s.refined.length > 0).length;
=======
  setIsMaxMatch,
  loadingStatus,
  error,
  tailoredData
}) => {
  const hasRefinedBullets = bulletSets.some(s => s.refined?.length > 0);
  const refinedSetsCount = bulletSets.filter(s => s.refined?.length > 0).length;
>>>>>>> b0ef6bf (Update project with latest local changes)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Left: Input Form */}
      <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar pb-12">
        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
             <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Master Integration</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase block">Resume Content</label>
                {uploadedFileName ? (
                  <div className="flex items-center gap-2 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                    <span className="text-[9px] font-bold text-indigo-700 truncate max-w-[120px]">
                      {uploadedFileName}
                    </span>
                    <div className="flex gap-2 border-l border-indigo-200 pl-2">
                      <label className="cursor-pointer text-[9px] font-black text-indigo-500 hover:text-indigo-700 uppercase">
                        Change
                        <input type="file" className="hidden" accept=".pdf,.doc,.docx,.txt" onChange={handleFileChange} />
                      </label>
                      <button onClick={removeFile} className="text-[9px] font-black text-red-400 hover:text-red-600 uppercase">
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex items-center gap-1.5 cursor-pointer text-[10px] font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-widest transition-colors">
                    <Upload className="w-3 h-3" />
                    {isProcessingFile ? "Extracting..." : "Upload Resume"}
                    <input type="file" className="hidden" accept=".pdf,.doc,.docx,.txt" onChange={handleFileChange} />
                  </label>
                )}
              </div>
              <textarea 
                value={resumeContent} 
                onChange={(e) => setResumeContent(e.target.value)}
                placeholder="Paste the resume to be tailored or upload a file..."
                className="w-full h-40 p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-4 focus:ring-indigo-500/5 outline-none resize-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Target JD Status</p>
                <div className="text-[10px] font-medium text-slate-600 flex items-center gap-1">
                  {jobDescription ? <CheckCircle2 className="w-3 h-3 text-green-500" /> : <AlertCircle className="w-3 h-3 text-amber-500" />}
                  {jobDescription ? "Connected" : "Missing Input"}
                </div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Refined Bullets</p>
                <div className="text-[10px] font-medium text-slate-600 flex items-center gap-1">
                  {hasRefinedBullets ? <CheckCircle2 className="w-3 h-3 text-green-500" /> : <AlertCircle className="w-3 h-3 text-amber-500" />}
                  {hasRefinedBullets ? `${refinedSetsCount} Sets Loaded` : "Not Found"}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`rounded-xl border p-6 shadow-sm space-y-4 transition-all ${isMaxMatch ? 'bg-slate-900 border-slate-800 text-white shadow-indigo-500/20' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
               <div className={`w-2 h-2 rounded-full ${isMaxMatch ? 'bg-indigo-400 animate-pulse' : 'bg-slate-400'}`}></div>
               <h2 className={`text-xs font-bold uppercase tracking-widest ${isMaxMatch ? 'text-indigo-300' : 'text-slate-400'}`}>ATS Max Match Mode</h2>
            </div>
            <button 
              onClick={() => setIsMaxMatch(!isMaxMatch)}
              className={`w-10 h-5 rounded-full relative transition-colors ${isMaxMatch ? 'bg-indigo-600' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${isMaxMatch ? 'left-[22px]' : 'left-0.5'}`}></div>
            </button>
          </div>
          <p className={`text-[11px] leading-relaxed ${isMaxMatch ? 'text-slate-400' : 'text-slate-500'}`}>
            Aggressively maximize match score (95%+) by mirroring JD terminology, prioritizing relevant skills, and strengthening summary/bullets. <strong className="text-white">Truthful optimization only — no hallucinations.</strong>
          </p>
        </section>

        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
             <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Final Step: Master Tailoring</h2>
          </div>
          
<<<<<<< HEAD
          <button 
            onClick={tailorResume}
            disabled={isAnalyzing || !resumeContent || !jobDescription}
            className="w-full py-5 bg-indigo-600 hover:bg-slate-900 text-white font-bold rounded-xl transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 uppercase tracking-widest text-sm disabled:bg-slate-300"
          >
            {isAnalyzing ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Zap className="w-6 h-6" /> Generate Tailored Resume</>}
          </button>
          <p className="text-[10px] text-slate-400 text-center uppercase tracking-tighter">This replaces manual copy-pasting for final assembly.</p>
        </section>
      </div>

      {/* Right: Preview Area */}
      <div className="h-full flex flex-col space-y-4 overflow-hidden text-center justify-center">
         <div className="bg-slate-100/50 rounded-2xl border border-slate-200 border-dashed p-12 text-slate-400 italic">
            <Zap className="w-12 h-12 mx-auto mb-4 opacity-10" />
            <p className="text-sm">Run tailoring to see the final assembled content.</p>
         </div>
=======
          <div className="space-y-3">
            <button 
              onClick={tailorResume}
              disabled={isAnalyzing || !resumeContent || !jobDescription}
              className={`w-full py-5 ${error ? 'bg-amber-600' : 'bg-indigo-600'} hover:bg-slate-900 text-white font-bold rounded-xl transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 uppercase tracking-widest text-sm disabled:bg-slate-300`}
            >
              {isAnalyzing ? (
                <div className="flex items-center gap-3">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="text-[10px] sm:text-xs">
                    {loadingStatus || "Processing..."}
                  </span>
                </div>
              ) : (
                <>
                  {error ? <RefreshCcw className="w-6 h-6" /> : <Zap className="w-6 h-6" />}
                  {error ? "Retry Integration" : "Generate Tailored Resume"}
                </>
              )}
            </button>
            {isAnalyzing && (
               <div className="flex flex-col gap-2 p-3 bg-slate-50 border border-slate-100 rounded-lg animate-pulse">
                 <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-widest text-indigo-400">
                    <span>Integration Progress</span>
                    <span>Action Required</span>
                 </div>
                 <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 animate-loading-bar" />
                 </div>
               </div>
            )}
            {!isAnalyzing && !error && (
              <p className="text-[10px] text-slate-400 text-center uppercase tracking-tighter">This replaces manual copy-pasting for final assembly.</p>
            )}
            {error && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-[10px] font-medium text-red-600 leading-tight">{error.message}</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Right: Insights Panel */}
      <div className="h-full flex flex-col space-y-4 overflow-hidden">
         <TailoringInsights 
           data={tailoredData || null} 
           isAnalyzing={isAnalyzing} 
           loadingStatus={loadingStatus} 
         />
>>>>>>> b0ef6bf (Update project with latest local changes)
      </div>
    </div>
  );
};
