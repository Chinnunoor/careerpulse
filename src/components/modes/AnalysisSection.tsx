import React from "react";
import { Search, Loader2, ChevronRight, Search as SearchIcon, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AnalysisResult } from "../../lib/ai/providers";
import { ProgressionMode, AppMode } from "../../types";

interface AnalysisSectionProps {
  jobDescription: string;
  setJobDescription: (jd: string) => void;
  isAnalyzing: boolean;
  analyzeJob: () => void;
  result: AnalysisResult | null;
  progressionMode: ProgressionMode;
  setProgressionMode: (mode: ProgressionMode) => void;
  setMode: (mode: AppMode) => void;
}

export const AnalysisSection: React.FC<AnalysisSectionProps> = ({
  jobDescription,
  setJobDescription,
  isAnalyzing,
  analyzeJob,
  result,
  progressionMode,
  setProgressionMode,
  setMode
}) => {
  return (
    <>
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Target Job Description</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Auto-Advance:</span>
              <button 
                onClick={() => setProgressionMode(progressionMode === "automatic" ? "manual" : "automatic")}
                className={`w-8 h-4 rounded-full relative transition-colors duration-200 ${progressionMode === "automatic" ? "bg-indigo-600" : "bg-slate-300"}`}
              >
                <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all duration-200 ${progressionMode === "automatic" ? "left-[18px]" : "left-0.5"}`} />
              </button>
            </div>

            {isAnalyzing && (
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-bold uppercase animate-pulse">
                Processing...
              </span>
            )}
          </div>
        </div>
        
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job requirements here..."
          className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all resize-none text-sm leading-relaxed mb-4 bg-slate-50/50"
        />
        
        <div className="flex gap-3">
          <button
            onClick={() => setJobDescription("Senior Software Engineer\n\nResponsibilities:\n- Design and architect scalable microservices.\n- Implement high-performance front-end components using React.\n- Maintain and optimize database queries.\n- Lead technical discussions and mentor junior developers.\n- Collaborate with product managers to define roadmaps.\n\nRequirements:\n- Proficiency in JavaScript, TypeScript, and Node.js.\n- Experience with AWS, Docker, and Kubernetes.\n- Strong understanding of SQL and NoSQL databases.\n- Excellent communication and leadership skills.")}
            className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors"
          >
            Load Sample Job
          </button>
          <button
            onClick={analyzeJob}
            disabled={isAnalyzing || !jobDescription.trim()}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-lg shadow-indigo-600/20"
          >
            {isAnalyzing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                Run Deep Analysis
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </section>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8">
        <AnimatePresence mode="wait">
          {!result && !isAnalyzing ? (
            <div className="col-span-1 md:col-span-3 h-64 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-center p-8 bg-white/50">
              <SearchIcon className="w-10 h-10 text-slate-300 mb-3" />
              <p className="text-slate-400 text-sm font-medium">Enter details above to begin analysis</p>
            </div>
          ) : isAnalyzing ? (
            <div className="col-span-1 md:col-span-3 h-64 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest tracking-tighter">AI_ENGINE_PROCESSING</p>
            </div>
          ) : (
            <>
              {/* Keywords */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                  <h3 className="font-bold text-slate-800 text-sm">1. Key Keywords</h3>
                </div>
                <div className="flex flex-wrap gap-2 overflow-y-auto pr-2 custom-scrollbar">
                  {result?.keywords.map((kw, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                      {kw}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Technical Skills */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <h3 className="font-bold text-slate-800 text-sm">2. Technical Skills Groups</h3>
                </div>
                <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                  {result?.technicalSkillsGroups.map((category, idx) => (
                    <div key={idx}>
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">{category.category}</p>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {category.skills.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Action Verbs */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <h3 className="font-bold text-slate-800 text-sm">3. Responsibility Action Verbs</h3>
                </div>
                <div className="space-y-2 overflow-y-auto pr-2 custom-scrollbar">
                  {result?.actionVerbs.map((verb, idx) => (
                    <div key={idx} className="p-2 bg-amber-50 rounded border border-amber-100 transition-colors hover:bg-amber-100">
                      <p className="text-xs font-bold text-amber-700 uppercase tracking-widest">{verb}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {result && !isAnalyzing && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center pb-12"
        >
          <button 
            onClick={() => setMode("refinement")}
            className="group px-8 py-3 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl font-bold uppercase tracking-[0.2em] text-xs transition-all flex items-center gap-3 shadow-xl hover:shadow-indigo-600/20"
          >
            Continue to Point Refinement
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      )}
    </>
  );
};
