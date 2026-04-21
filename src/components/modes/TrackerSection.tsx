import React from "react";
import { 
  Plus, 
  Trash2, 
  Search, 
  Calendar, 
  Building2, 
  Link as LinkIcon, 
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle,
  FileText,
  Activity,
  History,
  TrendingUp,
  Layout
} from "lucide-react";
import { JobApplication, ResumeVersion, ApplicationStatus } from "../../types";

interface TrackerSectionProps {
  applications: JobApplication[];
  resumeHistory: ResumeVersion[];
  setApplications: React.Dispatch<React.SetStateAction<JobApplication[]>>;
  setResumeHistory: React.Dispatch<React.SetStateAction<ResumeVersion[]>>;
  setMode: (mode: any) => void;
  setTailoredResume: (data: any) => void;
  setMatchScores: (scores: any) => void;
  setJobDescription: (jd: string) => void;
}

export const TrackerSection: React.FC<TrackerSectionProps> = ({
  applications,
  resumeHistory,
  setApplications,
  setResumeHistory,
  setMode,
  setTailoredResume,
  setMatchScores,
  setJobDescription
}) => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<ApplicationStatus | "All">("All");

  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === "Applied").length,
    interviews: applications.filter(a => a.status === "Interviewing").length,
    offers: applications.filter(a => a.status === "Offer").length,
    resumes: resumeHistory.length
  };

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         app.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id: string, status: ApplicationStatus) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const deleteApp = (id: string) => {
    setApplications(prev => prev.filter(a => a.id !== id));
  };

  const loadResumeVersion = (version: ResumeVersion) => {
    setTailoredResume(version.data);
    setMatchScores(version.scores);
    setJobDescription(version.jd);
    setMode("output");
  };

  const deleteResumeVersion = (id: string) => {
    setResumeHistory(prev => prev.filter(v => v.id !== id));
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Career Dashboard</h2>
          <p className="text-sm text-slate-500 font-medium">Track your job search progress and manage your resume inventory.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total Apps", value: stats.total, icon: Activity, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Applied", value: stats.applied, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Interviews", value: stats.interviews, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Offers", value: stats.offers, icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Resume versions", value: stats.resumes, icon: FileText, color: "text-purple-600", bg: "bg-purple-50" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
             <div className={`w-8 h-8 ${stat.bg} ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-4 h-4" />
             </div>
             <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black text-slate-900">{stat.value}</p>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Application Tracker */}
        <div className="lg:col-span-8 space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[500px]">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Layout className="w-4 h-4 text-indigo-500" />
                    Application Pipeline
                  </h3>
               </div>
               <div className="flex gap-2">
                  <div className="relative">
                     <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                     <input 
                       type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                       placeholder="Search company or role..."
                       className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500/20 w-48 md:w-64"
                     />
                  </div>
                  <select 
                    value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-500 outline-none"
                  >
                    <option value="All">All Status</option>
                    <option value="Saved">Saved</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
               </div>
            </div>

            <div className="p-0 overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Company & Role</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Date</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredApps.length > 0 ? filteredApps.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                               <Building2 className="w-5 h-5" />
                            </div>
                            <div>
                               <p className="text-sm font-bold text-slate-800">{app.company}</p>
                               <p className="text-xs text-slate-500">{app.title}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                           <select 
                             value={app.status} onChange={e => updateStatus(app.id, e.target.value as ApplicationStatus)}
                             className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter outline-none cursor-pointer ${
                               app.status === 'Applied' ? 'bg-blue-100 text-blue-700' :
                               app.status === 'Interviewing' ? 'bg-amber-100 text-amber-700' :
                               app.status === 'Offer' ? 'bg-emerald-100 text-emerald-700' :
                               app.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                               'bg-slate-100 text-slate-600'
                             }`}
                           >
                             <option value="Saved">Saved</option>
                             <option value="Applied">Applied</option>
                             <option value="Interviewing">Interviewing</option>
                             <option value="Offer">Offer</option>
                             <option value="Rejected">Rejected</option>
                             <option value="Closed">Closed</option>
                           </select>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 text-slate-400 text-xs">
                             <Calendar className="w-3.5 h-3.5" />
                             {new Date().toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-6 py-5 text-right">
                           <div className="flex items-center justify-end gap-2">
                              {app.link && (
                                <a href={app.link} target="_blank" rel="noreferrer" className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 transition-all">
                                   <LinkIcon className="w-4 h-4" />
                                </a>
                              )}
                              <button onClick={() => deleteApp(app.id)} className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg text-slate-300 transition-all">
                                 <Trash2 className="w-4 h-4" />
                              </button>
                           </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-20 text-center text-slate-400 italic text-sm">
                           No applications found matching your criteria.
                        </td>
                      </tr>
                    )}
                  </tbody>
               </table>
            </div>
          </section>
        </div>

        {/* Right: Resume Version Management */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 <History className="w-4 h-4 text-indigo-500" />
                 Resume Inventory
               </h3>
               <span className="bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full text-[10px] font-bold">{resumeHistory.length}</span>
            </div>

            <div className="space-y-3">
              {resumeHistory.length > 0 ? resumeHistory.map((v) => (
                <div key={v.id} className="group p-4 bg-slate-50 hover:bg-indigo-50/50 rounded-xl border border-slate-100 hover:border-indigo-100 transition-all">
                   <div className="flex justify-between items-start mb-2">
                      <div className="space-y-0.5">
                         <p className="text-sm font-bold text-slate-800">{v.name}</p>
                         <p className="text-[10px] text-slate-400">{new Date(v.timestamp).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                         <span className="text-[10px] font-black text-indigo-600">{v.scores.maxMatch?.score || v.scores.tailored?.score || "--"}%</span>
                      </div>
                   </div>
                   <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => loadResumeVersion(v)}
                        className="flex-1 py-1.5 bg-white border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                      >
                         Open Version
                      </button>
                      <button onClick={() => deleteResumeVersion(v.id)} className="p-1.5 hover:bg-red-100 text-red-500 rounded-lg transition-colors border border-transparent hover:border-red-200">
                         <Trash2 className="w-3.5 h-3.5" />
                      </button>
                   </div>
                </div>
              )) : (
                <div className="py-12 text-center text-slate-300 italic text-xs">
                  Inventory is empty.<br/>Save resumes from the Final Output screen.
                </div>
              )}
            </div>
          </section>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-600/20">
             <h4 className="font-bold text-sm mb-2">Strategic Tip</h4>
             <p className="text-xs text-indigo-100 leading-relaxed opacity-90">
               Maintain unique resume versions for every major role category (e.g. "Cloud Architect" vs "Backend Lead") to speed up future tailoring.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
