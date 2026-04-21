import React from "react";
import { 
  Search, 
  FileText, 
  Zap, 
  Printer, 
  Settings, 
  Briefcase,
  BarChart2
} from "lucide-react";
import { AppMode } from "../../types";
import { ProviderId } from "../../lib/ai/providers";
import { GEMINI_API_KEY } from "../../constants";
import { ProviderStatus } from "../../types";

interface SidebarProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  activeProvider: ProviderId;
  providerKeys: Record<ProviderId, string>;
  providerStatuses: Record<ProviderId, ProviderStatus>;
  setIsSettingsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  mode, 
  setMode, 
  activeProvider, 
  providerKeys, 
  providerStatuses,
  setIsSettingsOpen 
}) => {
  const status = providerStatuses[activeProvider];
  
  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col justify-between shrink-0">
      <div className="space-y-8">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">CareerWriter AI</h1>
          </div>
          <nav className="space-y-1">
            <button 
              onClick={() => setMode("analysis")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${mode === "analysis" ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}`}
            >
              <Search className="w-4 h-4" />
              Analysis
            </button>
            <button 
              onClick={() => setMode("refinement")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${mode === "refinement" ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}`}
            >
              <FileText className="w-4 h-4" />
              Point Refinement
            </button>
            <button 
              onClick={() => setMode("tailoring")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${mode === "tailoring" ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}`}
            >
              <Zap className="w-4 h-4" />
              ATS Tailoring
            </button>
            <button 
              onClick={() => setMode("output")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${mode === "output" ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}`}
            >
              <Printer className="w-4 h-4" />
              Final Output
            </button>
            <button 
              onClick={() => setMode("tracker")}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${mode === "tracker" ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}`}
            >
              <BarChart2 className="w-4 h-4" />
              Application Tracker
            </button>
            <div className="pt-4 mt-4 border-t border-slate-100 space-y-1">
              <p className="text-[9px] font-bold text-slate-400 uppercase px-3 mb-1">Configuration</p>
              <button 
                onClick={() => setIsSettingsOpen(true)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-sm transition-colors ${false ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}`}
              >
                <div className="flex items-center gap-3">
                  <Settings className="w-4 h-4" />
                  AI Providers
                </div>
                <div className="flex items-center gap-1">
                   <span className="text-[10px] opacity-60 uppercase font-bold">{activeProvider}</span>
                   <div className={`w-1.5 h-1.5 rounded-full ${
                     status === 'Connected' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" : 
                     status === 'Cooling Down' ? "bg-amber-500 animate-pulse" :
                     "bg-slate-300"
                   }`} />
                </div>
              </button>
            </div>
          </nav>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl text-white">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2">Professional Access</p>
        <p className="text-xs leading-relaxed mb-4">Unlock priority AI access and higher usage limits.</p>
        <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-lg text-[10px] font-bold transition-all shadow-lg shadow-indigo-500/20 uppercase tracking-wider">
          Get Pro Access
        </button>
      </div>
    </aside>
  );
};
