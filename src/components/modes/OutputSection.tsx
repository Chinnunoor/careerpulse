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
<<<<<<< HEAD
  Plus
} from "lucide-react";
import { ResumeData, CleanupMode, MatchScoreResult, CoverLetterConfig } from "../../types";
=======
  Plus,
  Layout,
  Printer,
  Copy,
  FileDown,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ResumeData, CleanupMode, MatchScoreResult, CoverLetterConfig, ResumeTemplate } from "../../types";
>>>>>>> b0ef6bf (Update project with latest local changes)
import { ResumeRenderer } from "../ResumeRenderer";

interface OutputSectionProps {
  tailoredResume: ResumeData | null;
  cleanupMode: CleanupMode;
  setCleanupMode: (mode: CleanupMode) => void;
<<<<<<< HEAD
  downloadPDF: () => void;
  isExporting: boolean;
  resetAll: () => void;
=======
  activeTemplate: ResumeTemplate;
  setActiveTemplate: (t: ResumeTemplate) => void;
  downloadPDF: (company?: string) => void;
  downloadDOCX: (company?: string) => void;
  downloadTXT: (company?: string) => void;
  copyToClipboard: (formatted: boolean) => void;
  isExporting: boolean;
  exportStatus: string;
  resetAll: () => void;
  resetToGenerated?: () => void;
>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
=======
  saveResumeVersion: (name: string) => void;
  onUpdateResume?: (newData: ResumeData) => void;
>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
  downloadPDF,
  isExporting,
  resetAll,
=======
  activeTemplate,
  setActiveTemplate,
  downloadPDF,
  downloadDOCX,
  downloadTXT,
  copyToClipboard,
  isExporting,
  exportStatus,
  resetAll,
  resetToGenerated,
>>>>>>> b0ef6bf (Update project with latest local changes)
  pdfRef,
  matchScores,
  coverLetter,
  generateCoverLetter,
  isAnalyzing,
<<<<<<< HEAD
  saveApplication
}) => {
  const [activeTab, setActiveTab] = React.useState<"resume" | "cover-letter">("resume");
=======
  saveApplication,
  saveResumeVersion,
  onUpdateResume
}) => {
  const [activeTab, setActiveTab] = React.useState<"resume" | "cover-letter">("resume");
  const [isPreviewMode, setIsPreviewMode] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  const [showExportMenu, setShowExportMenu] = React.useState(false);
>>>>>>> b0ef6bf (Update project with latest local changes)
  const [clConfig, setClConfig] = React.useState<CoverLetterConfig>({
    style: "Professional",
    length: "Medium",
    tone: "Professional",
    companyName: ""
  });

<<<<<<< HEAD
=======
  const [versionName, setVersionName] = React.useState(`${tailoredResume?.name || 'Personal'}_${new Date().toLocaleDateString()}`);

>>>>>>> b0ef6bf (Update project with latest local changes)
  const activeScore = matchScores.maxMatch || matchScores.tailored;
  const originalScore = matchScores.original?.score || 0;
  
  const tailoredDiff = matchScores.tailored?.score ? matchScores.tailored.score - originalScore : undefined;
  const maxDiff = matchScores.maxMatch?.score ? matchScores.maxMatch.score - originalScore : undefined;

  const handleGenerateCL = () => {
    generateCoverLetter(clConfig);
  };

<<<<<<< HEAD
=======
  const handleUpdate = (newData: ResumeData) => {
    if (onUpdateResume) onUpdateResume(newData);
  };

  // Quality Checks
  const qualityChecks = [
    { label: "Contact Info Presence", valid: !!(tailoredResume?.contact.email && tailoredResume?.contact.phone), icon: CheckCircle2 },
    { label: "Role Title Optimized", valid: !!tailoredResume?.title, icon: CheckCircle2 },
    { label: "Bullets Tailored", valid: (tailoredResume?.experience.every(e => e.bullets.length > 0)) , icon: CheckCircle2 },
    { label: "ATS Keywords Integrated", valid: (activeScore?.score || 0) > 85, icon: CheckCircle2 },
  ];

>>>>>>> b0ef6bf (Update project with latest local changes)
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Final Professional Resume</h2>
          <p className="text-sm text-slate-500 font-medium">Your resume has been structurally optimized for ATS and human recruiters.</p>
        </div>
<<<<<<< HEAD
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
=======
        <div className="flex flex-wrap gap-2">
           <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 ${isEditing ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-white text-slate-600 border-slate-200'} border rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-all flex items-center gap-2`}
           >
             <Layout className="w-4 h-4" />
             {isEditing ? "Exit Edit Mode" : "Edit Resume"}
           </button>

           {isEditing && resetToGenerated && (
             <button 
              onClick={resetToGenerated}
              className="px-4 py-2 bg-white text-rose-600 border-rose-100 border rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-rose-50 transition-all flex items-center gap-2"
             >
               <RefreshCcw className="w-4 h-4" />
               Reset to Generated
             </button>
           )}

           <button 
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className={`px-4 py-2 ${isPreviewMode ? 'bg-indigo-50 text-indigo-600 border-indigo-200' : 'bg-white text-slate-600 border-slate-200'} border rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-all flex items-center gap-2`}
           >
             <Printer className="w-4 h-4" />
             {isPreviewMode ? "Close Preview" : "Print Preview"}
           </button>

           <div className="relative">
             <button 
              onClick={() => setShowExportMenu(!showExportMenu)}
              disabled={isExporting || !tailoredResume}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20 disabled:bg-slate-300"
             >
               {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
               {isExporting ? exportStatus || "Exporting..." : "Download Options"}
               <ChevronDown className="w-3.5 h-3.5 ml-1" />
             </button>

             {showExportMenu && (
               <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-2xl shadow-slate-200/50 z-50 overflow-hidden animate-in fade-in zoom-in-95">
                 <div className="p-2 space-y-1">
                   <button onClick={() => { downloadPDF(clConfig.companyName); setShowExportMenu(false); }} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors group">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-red-50 text-red-600 rounded-lg flex items-center justify-center font-bold text-xs uppercase">PDF</div>
                       <div className="text-left">
                         <p className="text-xs font-bold text-slate-800">Download A4 PDF</p>
                         <p className="text-[9px] text-slate-400 uppercase font-medium">Best for applying</p>
                       </div>
                     </div>
                   </button>
                   <button onClick={() => { downloadDOCX(clConfig.companyName); setShowExportMenu(false); }} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xs uppercase">DOCX</div>
                       <div className="text-left">
                         <p className="text-xs font-bold text-slate-800">Download Word</p>
                         <p className="text-[9px] text-slate-400 uppercase font-medium">Best for editing</p>
                       </div>
                     </div>
                   </button>
                   <button onClick={() => { downloadTXT(clConfig.companyName); setShowExportMenu(false); }} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-slate-100 text-slate-600 rounded-lg flex items-center justify-center font-bold text-xs uppercase">TXT</div>
                       <div className="text-left">
                         <p className="text-xs font-bold text-slate-800">Plain Text</p>
                         <p className="text-[9px] text-slate-400 uppercase font-medium">Best for ATS Paste</p>
                       </div>
                     </div>
                   </button>
                   <div className="h-px bg-slate-100 my-1 mx-2" />
                   <button onClick={() => { copyToClipboard(true); setShowExportMenu(false); }} className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                     <Copy className="w-4 h-4 text-slate-400" />
                     <p className="text-xs font-bold text-slate-800">Copy Formatted</p>
                   </button>
                 </div>
               </div>
             )}
           </div>

>>>>>>> b0ef6bf (Update project with latest local changes)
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
<<<<<<< HEAD
        <div className="lg:col-span-4 space-y-6">
=======
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
>>>>>>> b0ef6bf (Update project with latest local changes)
          <section className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-900/10">
            <div className="flex items-center gap-2 mb-6">
               <TrendingUp className="w-4 h-4 text-indigo-400" />
               <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400">ATS Match Analysis</h3>
            </div>
            
            <div className="grid grid-cols-1 gap-3 mb-6">
              <ScoreCard title="Original Match" score={matchScores.original?.score || null} />
<<<<<<< HEAD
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
=======
              <ScoreCard title="Improved Score" score={activeScore?.score || null} active={!!activeScore} diff={maxDiff || tailoredDiff} />
            </div>

            {/* Quality Checklist */}
            <div className="space-y-3 pt-6 border-t border-white/10">
               <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Export Readiness</h4>
               <div className="space-y-2">
                 {qualityChecks.map((check, i) => (
                   <div key={i} className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                     <span className="text-[10px] font-medium text-slate-300">{check.label}</span>
                     {check.valid ? (
                       <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                     ) : (
                       <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                     )}
                   </div>
                 ))}
               </div>
            </div>

            {activeScore && (
              <div className="mt-8 space-y-4">
                 <div className="bg-indigo-600/20 rounded-xl p-4 border border-indigo-500/30">
                    <p className="text-[10px] font-bold text-indigo-300 leading-relaxed italic text-center">
                      "Professional quality confirmed. Document structure matches modern ATS parsing expectations."
                    </p>
                 </div>
              </div>
            )}
          </section>

          {/* Quick Controls Section */}
          <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Layout className="w-3.5 h-3.5" />
                Template Styles
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {(['preserved', 'simple', 'modern', 'compact', 'professional'] as ResumeTemplate[]).map(t => (
                  <button
                    key={t}
                    onClick={() => setActiveTemplate(t)}
                    className={`p-2 rounded-lg border text-[10px] font-bold uppercase transition-all ${activeTemplate === t ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}`}
                  >
                    {t === 'preserved' ? 'Prime (Original)' : t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5" />
                Page Fit Logic
              </h4>
              <div className="flex flex-col gap-1.5">
                {(["keep-all", "remove-empty", "remove-weak", "compact-fit"] as CleanupMode[]).map((modeOption) => (
                  <button
                    key={modeOption}
                    onClick={() => setCleanupMode(modeOption)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border ${cleanupMode === modeOption ? "bg-indigo-50 text-indigo-600 border-indigo-200" : "bg-white text-slate-400 border-slate-200 hover:text-slate-600"}`}
                  >
                    {modeOption.replace("-", " ")}
                    {cleanupMode === modeOption && <CheckCircle2 className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
               <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                 <FileDown className="w-3.5 h-3.5" />
                 Quick Version
               </h4>
               <div className="flex gap-2">
                  <input 
                    type="text" value={versionName} onChange={e => setVersionName(e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] focus:ring-2 focus:ring-indigo-500/20 outline-none"
                    placeholder="Version name..."
                  />
                  <button 
                   onClick={() => saveResumeVersion(versionName)}
                   className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </section>
>>>>>>> b0ef6bf (Update project with latest local changes)
        </div>

        {/* Right: Output Tabs Area */}
        <div className="lg:col-span-8 space-y-6">
<<<<<<< HEAD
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
=======
          <div className="flex items-center justify-between">
            <div className="flex gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit">
              <button 
                onClick={() => setActiveTab("resume")}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'resume' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <FileText className="w-4 h-4" />
                Resume Output
              </button>
              <button 
                onClick={() => setActiveTab("cover-letter")}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'cover-letter' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <Mail className="w-4 h-4" />
                Cover Letter
              </button>
            </div>
            
            {activeTab === "resume" && (
              <div className="flex items-center gap-2">
                 <button 
                   onClick={() => copyToClipboard(false)}
                   className="p-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 text-[10px] font-bold uppercase flex items-center gap-1.5"
                 >
                   <Copy className="w-3.5 h-3.5" />
                   Plain Text
                 </button>
                 <button 
                  onClick={() => saveApplication({ company: clConfig.companyName || "Target Company", title: tailoredResume?.title || "Target Role", status: "Applied", resumeId: Date.now().toString() })}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/20"
                 >
                   <Plus className="w-4 h-4" />
                   Track Application
                 </button>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "resume" ? (
              <motion.div 
                key="resume"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
              >
                <div className="p-8 pb-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">A4 Document View</span>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-100 text-green-700 text-[9px] font-bold rounded uppercase tracking-tighter">
                      <CheckCircle2 className="w-3 h-3" />
                      ATS Optimized
                    </div>
                    {isPreviewMode && (
                      <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[9px] font-bold rounded uppercase tracking-tighter animate-pulse">
                        Print Preview Mode
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 bg-white border border-slate-200 px-3 py-1 rounded-full flex items-center gap-2">
                    <Layout className="w-3 h-3" />
                    {activeTemplate.toUpperCase()} TEMPLATE
                  </div>
                </div>
                
                <div className={`p-4 md:p-8 lg:p-12 overflow-x-auto bg-slate-100/50 flex flex-col items-center custom-scrollbar ${isPreviewMode ? 'min-h-[1200px]' : 'max-h-[1000px]'}`}>
                  <div className={`bg-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] transition-transform duration-500 overflow-visible relative ${isPreviewMode ? 'scale-100' : 'scale-95 origin-top'}`}>
                    {tailoredResume ? (
                      <ResumeRenderer 
                        data={tailoredResume} 
                        cleanupMode={cleanupMode} 
                        pdfRef={pdfRef} 
                        activeTemplate={activeTemplate} 
                        isEditable={isEditing}
                        onUpdate={handleUpdate}
                      />
                    ) : (
                      <div className="w-[210mm] h-[297mm] bg-white flex items-center justify-center text-slate-300 italic">
                        No tailored resume content available.
                      </div>
                    )}
                  </div>
                  
                  {isPreviewMode && tailoredResume && (
                    <div className="mt-8 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-8">
                       End of Document Preview
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="cover-letter"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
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
                              type="text" value={clConfig.hiringManager || ""} onChange={e => setClConfig({...clConfig, hiringManager: e.target.value})}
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
                      <div className="flex gap-2">
                        <button 
                          onClick={() => navigator.clipboard.writeText(coverLetter)}
                          className="px-3 py-1.5 hover:bg-slate-50 text-indigo-600 rounded-lg transition-colors flex items-center gap-2 text-[10px] font-bold uppercase"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          Copy Text
                        </button>
                        <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-[10px] font-bold uppercase flex items-center gap-2">
                          <Download className="w-3.5 h-3.5" />
                          Download PDF
                        </button>
                      </div>
                    </div>
                    <div className="p-8 bg-slate-50 rounded-xl border border-slate-100 font-serif text-slate-800 whitespace-pre-wrap leading-relaxed shadow-inner max-h-[600px] overflow-y-auto italic">
                        {coverLetter}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
>>>>>>> b0ef6bf (Update project with latest local changes)
        </div>
      </div>
    </div>
  );
};
