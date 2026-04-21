import React from "react";
import { ResumeData, CleanupMode } from "../types";

interface ResumeRendererProps {
  data: ResumeData;
  cleanupMode: CleanupMode;
  pdfRef: React.RefObject<HTMLDivElement | null>;
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({ data, cleanupMode, pdfRef }) => {
  const shouldShowSection = (section: any) => {
    if (cleanupMode === "keep-all") return true;
    if (!section) return false;
    if (Array.isArray(section)) return section.filter(i => i !== "").length > 0;
    if (typeof section === "string") return section.trim().length > 0;
    return true;
  };

  return (
    <div 
      ref={pdfRef}
      className="w-[210mm] min-h-[297mm] bg-white p-[15mm] shadow-none mx-auto"
      style={{ fontFamily: "'Inter', sans-serif", color: "#1e293b" }}
    >
      {/* Header */}
      <header className="text-center mb-6">
        <h1 className="text-3xl font-extrabold uppercase tracking-tight text-slate-900 mb-1 leading-none">
          {data.name}
        </h1>
        <p className="text-lg font-semibold text-indigo-600 mb-2">{data.title}</p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500 font-medium whitespace-nowrap">
          <span>{data.contact.location}</span>
          <span className="text-slate-300">•</span>
          <span>{data.contact.phone}</span>
          <span className="text-slate-300">•</span>
          <span>{data.contact.email}</span>
          {data.contact.linkedin && (
            <>
              <span className="text-slate-300">•</span>
              <span>{data.contact.linkedin}</span>
            </>
          )}
          {data.contact.website && (
            <>
              <span className="text-slate-300">•</span>
              <span>{data.contact.website}</span>
            </>
          )}
        </div>
      </header>

      {/* Summary */}
      {shouldShowSection(data.summary) && (
        <section className="mb-6">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b-2 border-slate-100 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-[13px] leading-relaxed text-slate-700 text-justify">
            {data.summary}
          </p>
        </section>
      )}

      {/* Technical Skills */}
      {shouldShowSection(data.skills) && (
        <section className="mb-6">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b-2 border-slate-100 pb-1 mb-2">
            Technical Expertise
          </h2>
          <div className="grid grid-cols-1 gap-y-1.5">
            {data.skills.map((group, idx) => (
              <div key={idx} className="flex text-[13px]">
                <span className="font-bold text-slate-800 min-w-[120px] shrink-0 uppercase tracking-tighter text-[9px] self-center">
                  {group.category}:
                </span>
                <span className="text-slate-600 ml-2">{group.skills.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {shouldShowSection(data.experience) && (
        <section className="mb-6">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b-2 border-slate-100 pb-1 mb-3">
            Professional Experience
          </h2>
          <div className="space-y-5">
            {data.experience.map((exp, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-baseline font-bold text-[14px] text-slate-900">
                  <h3>{exp.company}</h3>
                  <span className="text-[11px] text-slate-500 font-medium">{exp.period}</span>
                </div>
                <div className="flex justify-between items-baseline text-[12px] italic font-medium text-slate-600 mb-1">
                  <h4>{exp.role}</h4>
                  <span>{exp.location}</span>
                </div>
                <ul className="list-disc ml-4 space-y-1">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-[13px] text-slate-700 leading-snug pl-1 marker:text-slate-300">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {shouldShowSection(data.projects) && (
        <section className="mb-6">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b-2 border-slate-100 pb-1 mb-3">
            Key Projects
          </h2>
          <div className="space-y-4">
            {data.projects!.map((project, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-[14px] text-slate-900">{project.name}</h3>
                  <div className="flex gap-1">
                    {project.techStack?.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[8px] bg-slate-50 text-slate-400 px-1.5 py-0.5 rounded uppercase font-bold border border-slate-100">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-[13px] text-slate-700 leading-snug">{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {shouldShowSection(data.education) && (
          <section className="mb-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b-2 border-slate-100 pb-1 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {data.education.map((edu, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="flex justify-between items-baseline font-bold text-[14px] text-slate-900">
                    <h3>{edu.school}</h3>
                  </div>
                  <div className="flex justify-between items-baseline text-[12px] font-medium text-slate-600">
                    <span>{edu.degree}</span>
                    <span>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {shouldShowSection(data.certifications) && (
          <section className="mb-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b-2 border-slate-100 pb-1 mb-3">
              Certifications
            </h2>
            <ul className="list-disc ml-4 space-y-1">
              {data.certifications!.map((cert, idx) => (
                <li key={idx} className="text-[12px] text-slate-700 font-medium pl-1 marker:text-slate-300">
                  {cert}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
};
