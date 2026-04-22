import React from "react";
<<<<<<< HEAD
import { Plus, Eraser, Trash2, Loader2, Zap, ChevronRight } from "lucide-react";
=======
import { Plus, Eraser, Trash2, Loader2, Zap, ChevronRight, RefreshCcw, CheckCircle2, ChevronDown, ListFilter } from "lucide-react";
>>>>>>> b0ef6bf (Update project with latest local changes)
import { motion, AnimatePresence } from "motion/react";
import { BulletSet, AppMode, BulletStrength } from "../../types";
import { JDVerbMode } from "../../lib/ai/providers";

interface RefinementSectionProps {
  bulletSets: BulletSet[];
  addSet: () => void;
  resetAllSets: () => void;
  clearSet: (id: string) => void;
  removeSet: (id: string) => void;
  updateSetContent: (id: string, content: string) => void;
  jdVerbMode: JDVerbMode;
  setJdVerbMode: (mode: JDVerbMode) => void;
  refinePoints: () => void;
<<<<<<< HEAD
=======
  handleReloadSet: (setId: string, bypassCache?: boolean) => void;
>>>>>>> b0ef6bf (Update project with latest local changes)
  isAnalyzing: boolean;
  setMode: (mode: AppMode) => void;
  evaluateBullets: (bullets: string[]) => Promise<void>;
  bulletEvaluations: BulletStrength[];
<<<<<<< HEAD
=======
  loadingStatus: string;
>>>>>>> b0ef6bf (Update project with latest local changes)
}

export const RefinementSection: React.FC<RefinementSectionProps> = ({
  bulletSets,
  addSet,
  resetAllSets,
  clearSet,
  removeSet,
  updateSetContent,
  jdVerbMode,
  setJdVerbMode,
  refinePoints,
<<<<<<< HEAD
  isAnalyzing,
=======
  handleReloadSet,
  isAnalyzing,
  loadingStatus,
>>>>>>> b0ef6bf (Update project with latest local changes)
  setMode,
  evaluateBullets,
  bulletEvaluations
}) => {
  const handleScoreBullets = () => {
    const allRefined = bulletSets.flatMap(s => s.refined.map(r => r.refined)).filter(Boolean);
    if (allRefined.length > 0) evaluateBullets(allRefined);
  };

  return (
    <div className="space-y-8">
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Experience Bullet Point Sets</h2>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={addSet}
              className="flex items-center gap-1 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-100 transition-all border border-indigo-100"
            >
              <Plus className="w-3 h-3" />
              Add Set
            </button>
            <button 
              onClick={resetAllSets}
              className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100"
            >
              <Eraser className="w-3 h-3" />
              Reset All
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {bulletSets.map((set) => (
            <div key={set.id} className="group space-y-2 relative">
              <div className="flex items-center justify-between px-1">
<<<<<<< HEAD
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{set.label}</label>
                <div className="flex gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                  <button 
=======
                <div className="flex items-center gap-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{set.label}</label>
                  {set.isRefining && <Loader2 className="w-2 h-2 animate-spin text-indigo-500" />}
                  {set.error && <span className="text-[8px] font-bold text-red-500 uppercase tracking-tighter">! {set.error}</span>}
                </div>
                <div className="flex gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleReloadSet(set.id)}
                    disabled={isAnalyzing || set.isRefining || !set.content.trim()}
                    title="Optimize this set only"
                    className="text-slate-400 hover:text-indigo-600 disabled:opacity-30 transition-colors"
                  >
                    <Zap className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={() => handleReloadSet(set.id, true)}
                    disabled={isAnalyzing || set.isRefining || !set.content.trim()}
                    title="Force reload (bypass cache)"
                    className="text-slate-400 hover:text-indigo-600 disabled:opacity-30 transition-colors"
                  >
                    <RefreshCcw className="w-3 h-3" />
                  </button>
                  <button 
>>>>>>> b0ef6bf (Update project with latest local changes)
                    onClick={() => clearSet(set.id)}
                    title="Clear Content"
                    className="text-slate-400 hover:text-amber-600 transition-colors"
                  >
                    <Eraser className="w-3 h-3" />
                  </button>
                  {bulletSets.length > 1 && (
                    <button 
                      onClick={() => removeSet(set.id)}
                      title="Remove Set"
                      className="text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
              <textarea
                value={set.content}
                onChange={(e) => updateSetContent(set.id, e.target.value)}
                placeholder={`Paste bullet points for ${set.label}...`}
<<<<<<< HEAD
                className="w-full h-48 p-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all resize-none text-sm leading-relaxed bg-slate-50/50"
              />
=======
                className={`w-full h-48 p-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all resize-none text-sm leading-relaxed bg-slate-50/50 ${set.isRefining ? "opacity-50 pointer-events-none" : ""}`}
              />
              
              {/* Progress Log Feed */}
              <AnimatePresence>
                {set.progressLogs && set.progressLogs.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-slate-900 rounded-lg p-3 font-mono text-[9px] overflow-hidden border border-slate-800 shadow-inner"
                  >
                    <div className="flex items-center gap-1.5 mb-2 border-b border-white/10 pb-1">
                       <ListFilter className="w-2.5 h-2.5 text-indigo-400" />
                       <span className="text-slate-400 uppercase tracking-widest font-bold">Refinement Log</span>
                    </div>
                    <div className="space-y-1 max-h-24 overflow-y-auto custom-scrollbar pr-1">
                      {set.progressLogs.map((log, lidx) => (
                        <div key={lidx} className="flex gap-2 items-start leading-tight">
                           <span className="text-white/20 shrink-0">[{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}]</span>
                           <span className={
                             log.type === 'success' ? 'text-emerald-400' :
                             log.type === 'skip' ? 'text-amber-400' :
                             log.type === 'error' ? 'text-rose-400' :
                             'text-indigo-300'
                           }>
                             {log.type === 'success' && "✔ "}
                             {log.type === 'skip' && "⏭ "}
                             {log.type === 'error' && "✘ "}
                             {log.message}
                           </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
>>>>>>> b0ef6bf (Update project with latest local changes)
            </div>
          ))}
        </div>

        <div className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">JD Action Verb Enforcement</h3>
            <p className="text-[10px] text-slate-400 font-medium">Prioritize verbs extracted from the job description for ATS alignment.</p>
          </div>
          <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
            {[
              { id: "strict", label: "Strict", desc: "JD Verbs Only" },
              { id: "prefer", label: "Prefer Order", desc: "Prioritize JD Sequence" },
              { id: "flexible", label: "Flexible", desc: "Any JD Verb" }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setJdVerbMode(m.id as JDVerbMode)}
                className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-tight transition-all flex flex-col items-center min-w-[100px] ${
                  jdVerbMode === m.id 
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20" 
                    : "text-slate-400 hover:bg-slate-50"
                }`}
              >
                {m.label}
                <span className={`text-[8px] font-medium normal-case block tracking-normal ${jdVerbMode === m.id ? "text-indigo-100" : "text-slate-300"}`}>
                  {m.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => {
              updateSetContent(bulletSets[0]?.id, "Designed the core banking application using Java, Spring Boot, Hibernate, and PostgreSQL, improving transaction efficiency by 40%.");
              if (bulletSets[1]) updateSetContent(bulletSets[1].id, "Developed scalable microservices architecture and integrated third-party payment gateways, reducing transaction failures by 30%.");
              if (bulletSets[2]) updateSetContent(bulletSets[2].id, "Maintained backend services supporting 100,000+ concurrent transactions, reducing latency by 30% through Redis caching optimization.");
            }}
            className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors"
          >
            Load Samples
          </button>
          {bulletSets.some(s => s.refined.length > 0) && (
            <button
              onClick={handleScoreBullets}
              disabled={isAnalyzing}
              className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm"
            >
              Audit Bullet Strength
            </button>
          )}
          <button
            onClick={refinePoints}
            disabled={isAnalyzing}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest shadow-lg shadow-indigo-600/20"
          >
            {isAnalyzing ? (
<<<<<<< HEAD
              <Loader2 className="w-5 h-5 animate-spin" />
=======
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{loadingStatus || "Processing..."}</span>
              </>
>>>>>>> b0ef6bf (Update project with latest local changes)
            ) : (
              <>
                Refine All Sets
                <Zap className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {bulletSets.some(s => s.refined.length > 0) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 pb-12"
          >
            {bulletSets.map((set) => (
              set.refined.length > 0 && (
                <div key={set.id} className="space-y-4">
                  <div className="flex items-center justify-between px-2">
                     <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{set.label} Refined</h3>
                  </div>
                  <div className="space-y-3">
                    {set.refined.map((point, idx) => {
                      const evaluation = bulletEvaluations[idx]; // Simplified mapping for now, should ideally match by content
                      return (
                        <div key={idx} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 group/point">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1 pr-8">
                               <p className="text-sm font-medium text-slate-800 leading-relaxed">
                                  {point.refined}
                               </p>
                               {evaluation && (
                                  <div className="flex flex-col gap-1 pt-1">
                                     <div className="flex items-center gap-2">
                                        <div className="flex gap-0.5">
                                           {[...Array(10)].map((_, i) => (
                                              <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < evaluation.score ? 'bg-indigo-500' : 'bg-slate-100'}`} />
                                           ))}
                                        </div>
                                        <span className={`text-[9px] font-black uppercase ${evaluation.level === 'Weak' ? 'text-red-500' : evaluation.level === 'Moderate' ? 'text-amber-500' : 'text-emerald-500'}`}>
                                           {evaluation.level} • {evaluation.score}/10
                                        </span>
                                     </div>
                                     <p className="text-[10px] text-slate-500 leading-tight italic">
                                        <span className="font-bold text-slate-600 uppercase tracking-tighter not-italic mr-1">Feedback:</span>
                                        {evaluation.feedback}
                                     </p>
                                     <div className="mt-1 p-2 bg-slate-50 rounded-lg border border-slate-100">
                                        <p className="text-[9px] text-indigo-600 font-bold uppercase tracking-widest mb-0.5">Quick Improvement:</p>
                                        <p className="text-[10px] text-slate-600 font-medium">{evaluation.suggestion}</p>
                                     </div>
                                  </div>
                               )}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold border border-indigo-100 rounded uppercase">
                                {point.verb}
                              </span>
                              {point.hasMetric && (
                                <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-bold border border-green-100 rounded uppercase">
                                  +Metric
                                </span>
                              )}
                            </div>
                          </div>
                          <p className="text-[10px] text-slate-300 italic truncate border-t border-slate-50 pt-3">
                            Original: {point.original}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )
            ))}
            <div className="flex justify-end p-4">
              <button 
                onClick={() => setMode("tailoring")}
                className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-all flex items-center gap-2 shadow-2xl"
              >
                Next: ATS Tailoring
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
