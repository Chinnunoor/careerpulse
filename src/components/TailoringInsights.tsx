import React from "react";
import { 
  Info, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  MinusCircle, 
  Activity,
  ChevronRight,
  Zap,
  Layout
} from "lucide-react";
import { ResumeData, TailoringInsight, ChangeHighlight } from "../lib/ai/providers";

interface TailoringInsightsProps {
  data: ResumeData | null;
  isAnalyzing: boolean;
  loadingStatus?: string;
}

export const TailoringInsights: React.FC<TailoringInsightsProps> = ({ 
  data, 
  isAnalyzing, 
  loadingStatus 
}) => {
  if (!isAnalyzing && !data) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 border-dashed">
        <Activity className="w-10 h-10 text-slate-200 mb-4" />
        <p className="text-sm text-slate-400 font-medium italic">
          Run tailoring to see live change insights and reasoning.
        </p>
      </div>
    );
  }

  const stages = [
    { label: "0. Layout Profile", status: loadingStatus?.includes("Layout") ? "active" : (data ? "complete" : "pending") },
    { label: "1. Parse Structure", status: loadingStatus?.includes("Parse") ? "active" : (data ? "complete" : "pending") },
    { label: "2. Inject Bullets", status: loadingStatus?.includes("Injecting") ? "active" : (data ? "complete" : "pending") },
    { label: "3. Align Skills", status: loadingStatus?.includes("Aligning") ? "active" : (data ? "complete" : "pending") },
    { label: "4. Max Match (Opt)", status: loadingStatus?.includes("ATS max match") ? "active" : (data ? "complete" : "pending") },
    { label: "5. Final Assembly", status: loadingStatus?.includes("Finalizing") ? "active" : (data ? "complete" : "pending") },
    { label: "6. Reasoning", status: isAnalyzing && loadingStatus?.includes("rationales") ? "active" : (data?.insights ? "complete" : "pending") }
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-indigo-500" />
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-700">Tailoring Insights</h2>
        </div>
        {isAnalyzing && (
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">Live Analysis</span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        {/* Progress Pipeline */}
        <section className="space-y-3">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Activity className="w-3 h-3" />
            Live Pipeline
          </h3>
          <div className="space-y-2">
            {stages.map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border ${
                  s.status === 'complete' ? 'bg-emerald-50 border-emerald-200 text-emerald-500' :
                  s.status === 'active' ? 'bg-indigo-50 border-indigo-200 text-indigo-500 animate-pulse' :
                  'bg-slate-50 border-slate-200 text-slate-300'
                }`}>
                  {s.status === 'complete' ? <CheckCircle2 className="w-2.5 h-2.5" /> : <div className="w-1.5 h-1.5 bg-current rounded-full" />}
                </div>
                <span className={`text-[11px] font-medium ${
                  s.status === 'complete' ? 'text-slate-600' :
                  s.status === 'active' ? 'text-indigo-600' :
                  'text-slate-400'
                }`}>
                  {s.label}
                </span>
                {s.status === 'active' && (
                  <div className="ml-auto w-12 h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 animate-[loading-bar_1s_infinite_linear]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {data?.insights && (
          <>
            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-indigo-50/50 p-2 rounded-lg border border-indigo-100 text-center">
                <div className="text-sm font-bold text-indigo-700">{data.insights.stats.updatedBullets}</div>
                <div className="text-[8px] font-bold text-indigo-500 uppercase">Bullets</div>
              </div>
              <div className="bg-emerald-50/50 p-2 rounded-lg border border-emerald-100 text-center">
                <div className="text-sm font-bold text-emerald-700">{data.insights.stats.updatedSections}</div>
                <div className="text-[8px] font-bold text-emerald-500 uppercase">Updates</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-center">
                <div className="text-sm font-bold text-slate-700">{data.insights.stats.preservedSections}</div>
                <div className="text-[8px] font-bold text-slate-500 uppercase">Preserved</div>
              </div>
            </div>

            {/* Change List */}
            <section className="space-y-3">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Info className="w-3 h-3" />
                Key Updates & Reasoning
              </h3>
              <div className="space-y-2">
                {data.insights.list.map((item, i) => (
                  <div key={i} className={`p-3 rounded-xl border text-[11px] ${
                    item.type === 'updated' ? 'bg-indigo-50/30 border-indigo-100' :
                    item.type === 'preservation' ? 'bg-emerald-50/30 border-emerald-100' :
                    'bg-slate-50 border-slate-100'
                  }`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-700 flex items-center gap-1.5">
                        {item.type === 'updated' ? <Zap className="w-3 h-3 text-indigo-500" /> : 
                         item.type === 'preservation' ? <ShieldCheck className="w-3 h-3 text-emerald-500" /> : 
                         <MinusCircle className="w-3 h-3 text-slate-400" />}
                        {item.label}
                      </span>
                      {item.tag && (
                        <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[8px] font-black uppercase tracking-tighter text-slate-500">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    {item.reason && <p className="text-slate-500 leading-relaxed">{item.reason}</p>}
                  </div>
                ))}
              </div>
            </section>

            {/* Before vs After */}
            <section className="space-y-3">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <ArrowRight className="w-3 h-3" />
                Before vs After
              </h3>
              <div className="space-y-3">
                {data.insights.highlights.map((h, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">{h.section}</div>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                      <div className="p-2 border-b border-slate-200/50">
                         <div className="text-[8px] font-bold text-rose-400 uppercase mb-0.5">Original</div>
                         <p className="text-[10px] text-slate-400 line-through truncate italic">{h.before}</p>
                      </div>
                      <div className="p-2 bg-indigo-50/30">
                         <div className="text-[8px] font-bold text-indigo-500 uppercase mb-0.5">Optimized</div>
                         <p className="text-[10px] text-slate-700 font-medium leading-relaxed">{h.after}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Preservation Footer */}
            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Layout className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-tight">Format Preservation Verified</div>
                <p className="text-[9px] text-emerald-600/80">Original section order and branding styles were maintained.</p>
              </div>
            </div>
          </>
        )}
      </div>

      {!isAnalyzing && (
        <div className="p-3 border-t border-slate-100 bg-slate-50/50 flex justify-center">
           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
             <CheckCircle2 className="w-3 h-3 text-emerald-500" />
             Review complete
           </p>
        </div>
      )}
    </div>
  );
};
