import React from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Cpu, 
  Zap, 
  Trash2, 
  RefreshCcw, 
  AlertCircle 
} from "lucide-react";
import { ProviderId, providers } from "../lib/ai/providers";
import { GEMINI_API_KEY } from "../constants";
import { ProviderStatus } from "../types";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeProvider: ProviderId;
  switchActiveProvider: (pid: ProviderId) => void;
  providerKeys: Record<ProviderId, string>;
  providerStatuses: Record<ProviderId, ProviderStatus>;
  rateLimitedProviders: Record<ProviderId, number>;
  tempKeyInput: Record<ProviderId, string>;
  setTempKeyInput: React.Dispatch<React.SetStateAction<Record<ProviderId, string>>>;
  validateKeyForProvider: (pid: ProviderId, key: string) => void;
  removeProviderKey: (pid: ProviderId) => void;
  successMessage: string | null;
  clearCooldown: (pid: ProviderId) => void;
<<<<<<< HEAD
=======
  runRuntimeDiagnostic: (pid: ProviderId) => void;
>>>>>>> b0ef6bf (Update project with latest local changes)
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  activeProvider,
  switchActiveProvider,
  providerKeys,
  providerStatuses,
  rateLimitedProviders,
  tempKeyInput,
  setTempKeyInput,
  validateKeyForProvider,
  removeProviderKey,
  successMessage,
<<<<<<< HEAD
  clearCooldown
=======
  clearCooldown,
  runRuntimeDiagnostic
>>>>>>> b0ef6bf (Update project with latest local changes)
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="px-8 pt-8 pb-6 bg-slate-50 border-b border-slate-100 shrink-0">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                    <Cpu className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-slate-800">AI Provider Configuration</h2>
                    <p className="text-xs text-slate-500 font-medium font-mono">ACTIVE_PROVIDER: <span className="text-indigo-600">{activeProvider.toUpperCase()}</span></p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <Zap className="w-5 h-5 text-slate-400 rotate-45" />
                </button>
              </div>
            </div>
            
            <AnimatePresence>
              {successMessage && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 py-2 bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest text-center border-b border-green-100 overflow-hidden"
                >
                  {successMessage}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="p-8 overflow-y-auto flex-1 custom-scrollbar space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(Object.keys(providers) as ProviderId[]).map((pid) => (
                  <div 
                    key={pid} 
                    onClick={() => {
                      if (providerStatuses[pid] === "Connected" && activeProvider !== pid) {
                        switchActiveProvider(pid);
                      }
                    }}
                    className={`p-5 rounded-2xl border transition-all duration-300 ${
                      activeProvider === pid 
                        ? 'bg-indigo-50/50 border-indigo-300 ring-1 ring-indigo-200/50 shadow-md scale-[1.01] cursor-default' 
                        : providerStatuses[pid] === "Connected"
                          ? 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-md cursor-pointer'
                          : 'bg-white border-slate-100 hover:border-slate-300 shadow-sm cursor-default'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          activeProvider === pid ? 'bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.4)]' : 
                          providerStatuses[pid] === 'Cooling Down' ? 'bg-amber-500 animate-pulse' :
<<<<<<< HEAD
                          providerStatuses[pid] === 'Connected' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 
=======
                          providerStatuses[pid] === 'Ready' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 
                          providerStatuses[pid] === 'Connected' ? 'bg-emerald-300' : 
>>>>>>> b0ef6bf (Update project with latest local changes)
                          providerStatuses[pid] === 'Invalid' ? 'bg-red-500' :
                          'bg-slate-300'
                        }`} />
                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${activeProvider === pid ? 'text-indigo-600' : 'text-slate-800'}`}>
                          {providers[pid].name}
                        </span>
                      </div>
                      
                      {/* Primary Contextual Action */}
                      {providerStatuses[pid] === "Cooling Down" ? (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            clearCooldown(pid);
                          }}
                          className="px-3 py-1 bg-amber-100 text-amber-700 text-[9px] font-black rounded-full hover:bg-amber-600 hover:text-white transition-all uppercase tracking-widest shadow-sm"
                        >
                          Retry Now
                        </button>
                      ) : activeProvider === pid ? (
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[9px] font-black rounded-full uppercase tracking-widest shadow-sm">
                          Active
                        </span>
                      ) : providerStatuses[pid] === "Connected" ? (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            switchActiveProvider(pid);
                          }}
                          className="px-3 py-1 bg-white border-2 border-indigo-100 text-indigo-600 text-[9px] font-black rounded-full hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all uppercase tracking-widest shadow-sm"
                        >
                          Activate
                        </button>
                      ) : tempKeyInput[pid].trim() ? (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            validateKeyForProvider(pid, tempKeyInput[pid]);
                          }}
                          disabled={providerStatuses[pid] === "Validating..."}
                          className="px-3 py-1 bg-slate-900 text-white text-[9px] font-black rounded-full hover:bg-slate-800 disabled:opacity-50 transition-all uppercase tracking-widest shadow-sm"
                        >
                          {providerStatuses[pid] === "Validating..." ? "..." : "Validate"}
                        </button>
                      ) : (
                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest py-1">
                          Add Key
                        </span>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="relative">
                        <input
                          type="password"
                          value={tempKeyInput[pid] || (providerKeys[pid] ? "••••••••••••••••" : "")}
                          onChange={(e) => setTempKeyInput(prev => ({ ...prev, [pid]: e.target.value }))}
                          onClick={(e) => e.stopPropagation()}
                          placeholder={`Enter ${providers[pid].name} Key`}
                          className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-[11px] font-mono tracking-widest bg-slate-50/50"
                        />
                        {providerKeys[pid] && !tempKeyInput[pid] && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              removeProviderKey(pid);
                            }}
                            className="absolute right-3 top-2.5 text-slate-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between px-1">
                         <div className="flex flex-col">
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Status</p>
                           <p className={`text-[10px] font-bold ${
                             providerStatuses[pid] === 'Cooling Down' ? 'text-amber-500' :
<<<<<<< HEAD
                             providerStatuses[pid] === 'Connected' ? 'text-emerald-600' : 
=======
                             providerStatuses[pid] === 'Ready' ? 'text-emerald-600' : 
                             providerStatuses[pid] === 'Connected' ? 'text-emerald-500' : 
>>>>>>> b0ef6bf (Update project with latest local changes)
                             providerStatuses[pid] === 'Invalid' ? 'text-red-500' : 
                             'text-slate-500'
                           }`}>
                             {providerStatuses[pid] === 'Cooling Down' && rateLimitedProviders[pid]
                               ? `Cooling Down (${Math.ceil((rateLimitedProviders[pid] - Date.now()) / 1000)}s)`
                               : providerStatuses[pid]}
                           </p>
                         </div>
                         
<<<<<<< HEAD
                         {(providerStatuses[pid] === 'Connected' || providerStatuses[pid] === 'Cooling Down') && !tempKeyInput[pid] && (
=======
                         {providerStatuses[pid] === 'Connected' && !tempKeyInput[pid] && (
                           <button
                             onClick={(e) => {
                               e.stopPropagation();
                               runRuntimeDiagnostic(pid);
                             }}
                             className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[9px] font-black rounded-full hover:bg-indigo-600 hover:text-white transition-all uppercase tracking-widest shadow-sm flex items-center gap-1.5"
                           >
                             <Cpu className="w-2.5 h-2.5" />
                             Run Diagnostic
                           </button>
                         )}

                         {(providerStatuses[pid] === 'Ready' || providerStatuses[pid] === 'Cooling Down') && !tempKeyInput[pid] && (
>>>>>>> b0ef6bf (Update project with latest local changes)
                           <button
                             onClick={(e) => {
                               e.stopPropagation();
                               validateKeyForProvider(pid, providerKeys[pid] || (pid === 'gemini' ? GEMINI_API_KEY : ""));
                             }}
                             className="text-[9px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest transition-colors flex items-center gap-1"
                           >
                             <RefreshCcw className="w-2.5 h-2.5" />
                             Re-Validate
                           </button>
                         )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 rounded-2xl p-6 text-white space-y-4">
                 <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Provider Abstraction Active</h3>
                 </div>
                 <p className="text-[11px] leading-relaxed text-slate-400">
                    The Insights Engine is now provider-agnostic. All functions (JD Analysis, Refinement, Tailoring) dynamically adapt to your selected provider's API. Your keys are stored locally in the browser and never leave your device except to communicate with the provider's official endpoints.
                 </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
