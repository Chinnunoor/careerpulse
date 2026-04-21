import React from "react";
import { 
  Loader2, 
  Download, 
  RefreshCcw, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  TrendingUp, 
  Info,
  ArrowUpRight,
  FileText,
  Mail,
  Zap,
  Plus
} from "lucide-react";
import { ResumeData, CleanupMode, MatchScoreResult, CoverLetterConfig } from "../../types";
import { ResumeRenderer } from "../ResumeRenderer";

interface OutputSectionProps {
  tailoredResume: ResumeData | null;
  cleanupMode: CleanupMode;
  setCleanupMode: (mode: CleanupMode) => void;
  downloadPDF: () => void;
  isExporting: boolean;
  resetAll: () => void;
  pdfRef: React.RefObject<HTMLDivElement | null>;
  matchScores: {
    original: MatchScoreResult | null;
    tailored: MatchScoreResult | null;
    maxMatch: MatchScoreResult | null;
  };
  coverLetter: string;
  generateCoverLetter: (config: CoverLetterConfig) => Promise<void>;
  isAnalyzing: boolean;
  saveApplication: (app: { company: string, title: string, status: any, resumeId: string }) => void;
}

const ScoreCard = ({ title, score, active, diff }: { title: string; score: number | null; active?: boolean; diff?: number }) => (
  <div className={`p-4 rounded-xl border transition-all ${active ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/20' : 'bg-white border-slate-200 opacity-60'}`}>
    <div className="flex justify-between items-start mb-1">
      <p className={`text-[10px] font-bold uppercase tracking-widest ${active ? 'text-indigo-200' : 'text-slate-400'}`}>{title}</p>
      {diff !== undefined && diff > 0 && (
        <span className="flex items-center gap-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-full">
          <ArrowUpRight className="w-2.5 h-2.5" />
          +{diff}%
        </span>
      )}
    </div>
    <div className="flex items-end gap-1">
      <span className={`text-2xl font-black ${active ? 'text-white' : 'text-slate-700'}`}>{score ?? "--"}</span>
      <span className={`text-[10px] font-bold mb-1 ${active ? 'text-indigo-300' : 'text-slate-400'}`}>%</span>
    </div>
    <p className={`text-[9px] font-medium mt-1 ${active ? 'text-indigo-200/60' : 'text-slate-400'}`}>
      {score && score >= 90 ? 'Excellent Match' : score && score >= 80 ? 'Strong Match' : score && score >= 60 ? 'Improved' : 'Needs Improvement'}
    </p>
    {score && (
      <div className="mt-3 w-full h-1 bg-black/10 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 ${active ? 'bg-white' : 'bg-indigo-500'}`} 
          style={{ width: `${score}%` }} 
        />
      </div>
    )}
  </div>
);

export const OutputSection: React.FC<OutputSectionProps> = ({
  tailoredResume,
  cleanupMode,
  setCleanupMode,
  downloadPDF,
  isExporting,
  resetAll,
  pdfRef,
  matchScores,
  coverLetter,
  generateCoverLetter,
  isAnalyzing,
  saveApplication
}) => {
  const [activeTab, setActiveTab] = React.useState<"resume" | "cover-letter">("resume");
  const [clConfig, setClConfig] = React.useState<CoverLetterConfig>({
    style: "Professional",
    length: "Medium",
    tone: "Professional",
    companyName: ""
  });

  const activeScore = matchScores.maxMatch || matchScores.tailored;
  const originalScore = matchScores.original?.score || 0;
  
  const tailoredDiff = matchScores.tailored?.score ? matchScores.tailored.score - originalScore : undefined;
  const maxDiff = matchScores.maxMatch?.score ? matchScores.maxMatch.score - originalScore : undefined;

  const handleGenerateCL = () => {
    generateCoverLetter(clConfig);
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Final Professional Resume</h2>
          <p className="text-sm text-slate-500 font-medium">Your resume has been structurally optimized for ATS and human recruiters.</p>
        </div>
        <div className="flex flex-wrap gap-3">
           <button 
            onClick={() => saveApplication({ company: clConfig.companyName || "Unknown Co", title: tailoredResume?.title || "Role", status: "Applied", resumeId: Date.now().toString() })}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/20"
           >
             <Plus className="w-4 h-4" />
             Save to Tracker
           </button>
           <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
             {(["keep-all", "remove-empty", "smart"] as CleanupMode[]).map((modeOption) => (
               <button
                 key={modeOption}
                 onClick={() => setCleanupMode(modeOption)}
                 className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all ${cleanupMode === modeOption ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
               >
                 {modeOption.replace("-", " ")}
               </button>
             ))}
           </div>
           <button 
            onClick={downloadPDF}
            disabled={isExporting || !tailoredResume}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20 disabled:bg-slate-300"
           >
             {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
             {isExporting ? "Exporting..." : "Download PDF"}
           </button>
           <button 
            onClick={resetAll}
            className="px-4 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-100 transition-all flex items-center gap-2"
           >
             <RefreshCcw className="w-4 h-4" />
             Reset
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: ATS Analytics Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-900/10">
            <div className="flex items-center gap-2 mb-6">
               <TrendingUp className="w-4 h-4 text-indigo-400" />
               <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400">ATS Match Analysis</h3>
            </div>
            
            <div className="grid grid-cols-1 gap-3 mb-6">
              <ScoreCard title="Original Match" score={matchScores.original?.score || null} />
              <ScoreCard title="Tailored Match" score={matchScores.tailored?.score || null} active={!!matchScores.tailored} diff={tailoredDiff} />
              <ScoreCard title="Max Match Optimized" score={matchScores.maxMatch?.score || null} active={!!matchScores.maxMatch} diff={maxDiff} />
            </div>

            {activeScore && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                       <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                       <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Top Content Matches</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[...(activeScore.matchedKeywords || []), ...(activeScore.matchedSkills || [])].slice(0, 10).map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[9px] text-slate-200">{tag}</span>
                      ))}
                    </div>
                  </div>

                  {activeScore.missingKeywords.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                         <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                         <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Missing Elements</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[...activeScore.missingKeywords, ...activeScore.missingSkills].slice(0, 8).map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 bg-red-500/10 border border-red-500/20 rounded text-[9px] text-red-300">{tag}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-white/5">
                   <div className="flex items-center gap-2 mb-3">
                      <Info className="w-3.5 h-3.5 text-indigo-400" />
                      <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">Strategy Insights</p>
                   </div>
                   <div className="space-y-3">
                      {activeScore.weakSections.map((ws, i) => (
                        <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5">
                           <p className="text-[9px] font-black uppercase text-indigo-200 mb-1">{ws.section}</p>
                           <p className="text-[10px] text-slate-400 leading-relaxed font-medium">{ws.improvement}</p>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="bg-indigo-600/20 rounded-xl p-4 border border-indigo-500/30">
                   <p className="text-[10px] font-bold text-indigo-300 leading-relaxed italic text-center">
                     "Maximum truthful alignment achieved without inventing experience. {activeScore.score >= 95 ? 'Ready for high-probability submission.' : 'Some gaps remain due to non-matching original content.'}"
                   </p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right: Output Tabs Area */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit">
            <button 
              onClick={() => setActiveTab("resume")}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'resume' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <FileText className="w-4 h-4" />
              Tailored Resume
            </button>
            <button 
              onClick={() => setActiveTab("cover-letter")}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'cover-letter' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Mail className="w-4 h-4" />
              Cover Letter
            </button>
          </div>

          {activeTab === "resume" ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="p-8 pb-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Professional Layout Preview</span>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[9px] font-bold rounded uppercase tracking-tighter">ATS Optimized</span>
                </div>
              </div>
              <div className="p-4 md:p-8 lg:p-12 overflow-x-auto bg-slate-50 flex justify-center custom-scrollbar max-h-[1000px]">
                <div className="border border-slate-200 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)]">
                  {tailoredResume ? (
                    <ResumeRenderer data={tailoredResume} cleanupMode={cleanupMode} pdfRef={pdfRef} />
                  ) : (
                    <div className="w-[210mm] h-[297mm] bg-white flex items-center justify-center text-slate-300 italic">
                      No tailored resume content available.
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                 <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                   <Mail className="w-5 h-5 text-indigo-500" />
                   Cover Letter Generator
                 </h3>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-4">
                       <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Target Company</label>
                          <input 
                            type="text" value={clConfig.companyName} onChange={e => setClConfig({...clConfig, companyName: e.target.value})}
                            placeholder="Enter company name..."
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                          />
                       </div>
                       <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Style</label>
                          <select 
                            value={clConfig.style} onChange={e => setClConfig({...clConfig, style: e.target.value as any})}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                          >
                             <option>Professional</option>
                             <option>Enthusiastic</option>
                             <option>Formal</option>
                             <option>Concise</option>
                          </select>
                       </div>
                    </div>
                    <div className="space-y-4">
                       <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Hiring Manager (Optional)</label>
                          <input 
                            type="text" value={clConfig.hiringManager} onChange={e => setClConfig({...clConfig, hiringManager: e.target.value})}
                            placeholder="e.g. Jane Doe"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                          />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Length</label>
                            <select 
                              value={clConfig.length} onChange={e => setClConfig({...clConfig, length: e.target.value as any})}
                              className="w-full px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs"
                            >
                               <option>Short</option>
                               <option>Medium</option>
                               <option>Detailed</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Tone</label>
                            <select 
                              value={clConfig.tone} onChange={e => setClConfig({...clConfig, tone: e.target.value as any})}
                              className="w-full px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs"
                            >
                               <option>Professional</option>
                               <option>Formal</option>
                               <option>Warm</option>
                            </select>
                          </div>
                       </div>
                    </div>
                 </div>

                 <button 
                  onClick={handleGenerateCL}
                  disabled={isAnalyzing}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/20 disabled:bg-slate-300"
                 >
                   {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                   {coverLetter ? "Regenerate Cover Letter" : "Generate Cover Letter"}
                 </button>
              </div>

              {coverLetter && (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4 animate-in fade-in slide-in-from-bottom-4">
                   <div className="flex items-center justify-between">
                     <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Generated Cover Letter</h4>
                     <button 
                       onClick={() => navigator.clipboard.writeText(coverLetter)}
                       className="p-2 hover:bg-slate-50 text-indigo-600 rounded-lg transition-colors flex items-center gap-2 text-[10px] font-bold uppercase"
                     >
                       Copy Text
                     </button>
                   </div>
                   <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 font-serif text-slate-800 whitespace-pre-wrap leading-relaxed shadow-inner max-h-[500px] overflow-y-auto">
                      {coverLetter}
                   </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
