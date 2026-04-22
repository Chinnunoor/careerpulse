import React from "react";
<<<<<<< HEAD
import { ResumeData, CleanupMode } from "../types";
=======
import { ResumeData, CleanupMode, ResumeTemplate } from "../types";
import { sanitizeResumeData } from "../lib/utils";
>>>>>>> b0ef6bf (Update project with latest local changes)

interface ResumeRendererProps {
  data: ResumeData;
  cleanupMode: CleanupMode;
  pdfRef: React.RefObject<HTMLDivElement | null>;
<<<<<<< HEAD
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({ data, cleanupMode, pdfRef }) => {
=======
  activeTemplate: ResumeTemplate;
  isEditable?: boolean;
  onUpdate?: (newData: ResumeData) => void;
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({ 
  data, 
  cleanupMode, 
  pdfRef,
  activeTemplate,
  isEditable = false,
  onUpdate
}) => {
  // Final safeguard check before rendering/exporting
  const cleanData = React.useMemo(() => sanitizeResumeData(data), [data]);
  const dataToRender = cleanData;

  const handleEdit = (field: string, value: any, nestedPath?: string) => {
    if (!onUpdate) return;
    
    const newData = { ...data };
    if (nestedPath) {
      const paths = nestedPath.split('.');
      let current: any = newData;
      for (let i = 0; i < paths.length - 1; i++) {
        current = current[paths[i]];
      }
      current[paths[paths.length - 1]] = value;
    } else {
      (newData as any)[field] = value;
    }
    onUpdate(newData);
  };

  const EditWrapper = ({ children, field, nestedPath, className }: { children: React.ReactNode, field: string, nestedPath?: string, className?: string }) => {
    if (!isEditable) return <div className={className}>{children}</div>;
    return (
      <div 
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEdit(field, e.currentTarget.innerText, nestedPath)}
        className={`${className} outline-none focus:bg-slate-50 focus:ring-1 focus:ring-indigo-200 rounded px-1 -mx-1 transition-all edit-block`}
      >
        {children}
      </div>
    );
  };

  const getTemplateStyles = () => {
    switch (activeTemplate) {
      case "preserved":
        return {
          fontFamily: "'Inter', sans-serif",
          headerBg: "text-center mb-8 border-b-2 border-slate-900 pb-4",
          accentColor: "text-slate-900",
          sectionBorder: "border-slate-900",
          bulletColor: "marker:text-slate-900",
          standardDoc: true,
          dense: true
        };
      case "modern":
        return {
          fontFamily: "'Inter', sans-serif",
          headerBg: "bg-slate-900 text-white p-10 -m-[15mm] mb-10",
          accentColor: "text-slate-900",
          sectionBorder: "border-slate-200",
          bulletColor: "marker:text-slate-400"
        };
      case "professional":
        return {
          fontFamily: "serif",
          headerBg: "text-center mb-8 border-b pb-6",
          accentColor: "text-slate-900",
          sectionBorder: "border-slate-200",
          bulletColor: "marker:text-slate-600"
        };
      default:
        return {
          fontFamily: "'Inter', sans-serif",
          headerBg: "text-center mb-8 border-b pb-6",
          accentColor: "text-slate-900",
          sectionBorder: "border-slate-200",
          bulletColor: "marker:text-slate-400"
        };
    }
  };

  const styles = getTemplateStyles();
  const textSz = (activeTemplate === "compact" || styles.dense) ? "text-[11px]" : "text-[13px]";
  const headSz = (activeTemplate === "compact" || styles.dense) ? "text-2xl" : "text-3xl";

>>>>>>> b0ef6bf (Update project with latest local changes)
  const shouldShowSection = (section: any) => {
    if (cleanupMode === "keep-all") return true;
    if (!section) return false;
    if (Array.isArray(section)) return section.filter(i => i !== "").length > 0;
    if (typeof section === "string") return section.trim().length > 0;
    return true;
  };

<<<<<<< HEAD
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
=======
  const renderSectionHeader = (title: string) => (
    <h2 className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-800 border-b border-slate-900 pb-1 mb-3">
      {title}
    </h2>
  );

  const renderSection = (sectionId: string) => {
    // Normalize section IDs from various possible extraction names
    const sid = sectionId.toLowerCase();
    
    if (sid.includes("summary") || sid.includes("objective")) {
      return shouldShowSection(dataToRender.summary) && (
        <section key="summary">
          {renderSectionHeader("Professional Summary")}
          <EditWrapper field="summary" className={`${textSz} leading-relaxed text-slate-700`}>
            {dataToRender.summary}
          </EditWrapper>
        </section>
      );
    }
    
    if (sid.includes("skill") || sid.includes("expertise") || sid.includes("competencies")) {
      return shouldShowSection(dataToRender.skills) && (
        <section key="skills">
          {renderSectionHeader("Technical Expertise")}
          <div className={`grid ${activeTemplate === 'compact' ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-x-8 gap-y-1.5`}>
            {(dataToRender.skills || []).map((group, idx) => (
              <div key={idx} className={`flex ${textSz}`}>
                <span className="font-bold text-slate-800 min-w-[100px] shrink-0 uppercase tracking-tighter text-[9px] self-center">
                  {group.category}:
                </span>
                <EditWrapper 
                  field="skills" 
                  nestedPath={`skills.${idx}.skills`}
                  className="text-slate-600 ml-2"
                >
                  {(group.skills || []).join(", ")}
                </EditWrapper>
>>>>>>> b0ef6bf (Update project with latest local changes)
              </div>
            ))}
          </div>
        </section>
<<<<<<< HEAD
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
=======
      );
    }
    
    if (sid.includes("experience") || sid.includes("employment") || sid.includes("history") || sid.includes("work")) {
      return shouldShowSection(dataToRender.experience) && (
        <section key="experience">
          {renderSectionHeader("Professional Experience")}
          <div className={`space-y-${activeTemplate === 'compact' ? '3' : '5'}`}>
            {(dataToRender.experience || []).map((exp, idx) => (
              <div key={idx} className="space-y-1.5 break-inside-avoid">
                <div className="flex justify-between items-baseline font-bold text-[14px] text-slate-900">
                  <EditWrapper field="company" nestedPath={`experience.${idx}.company`} className="tracking-tight">{exp.company}</EditWrapper>
                  <EditWrapper field="period" nestedPath={`experience.${idx}.period`} className="text-[11px] text-slate-500 font-medium">{exp.period}</EditWrapper>
                </div>
                <div className="flex justify-between items-baseline text-[12px] italic font-medium text-slate-600 mb-1">
                  <EditWrapper field="role" nestedPath={`experience.${idx}.role`}>{exp.role}</EditWrapper>
                  <EditWrapper field="location" nestedPath={`experience.${idx}.location`}>{exp.location}</EditWrapper>
                </div>
                <ul className={`list-disc ml-4 space-y-${activeTemplate === 'compact' ? '0.5' : '1'} ${styles.bulletColor}`}>
                  {(exp.bullets || []).map((bullet, bIdx) => (
                    <li key={bIdx} className={`${textSz} text-slate-700 leading-snug pl-1`}>
                      <EditWrapper 
                        field="bullets" 
                        nestedPath={`experience.${idx}.bullets.${bIdx}`}
                      >
                        {bullet}
                      </EditWrapper>
>>>>>>> b0ef6bf (Update project with latest local changes)
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
<<<<<<< HEAD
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
=======
      );
    }

    if (sid.includes("project")) {
        return shouldShowSection(dataToRender.projects) && (
        <section key="projects">
          {renderSectionHeader("Key Projects")}
          <div className="space-y-4">
            {(dataToRender.projects || []).map((project, idx) => (
              <div key={idx} className="space-y-1 break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <EditWrapper field="name" nestedPath={`projects.${idx}.name`} className="font-bold text-[14px] text-slate-900">{project.name}</EditWrapper>
                </div>
                <EditWrapper field="description" nestedPath={`projects.${idx}.description`} className={`${textSz} text-slate-700 leading-snug`}>
                  {project.description}
                </EditWrapper>
>>>>>>> b0ef6bf (Update project with latest local changes)
              </div>
            ))}
          </div>
        </section>
<<<<<<< HEAD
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
=======
      );
    }

    if (sid.includes("education")) {
      return shouldShowSection(dataToRender.education) && (
        <section key="education" className="break-inside-avoid">
          {renderSectionHeader("Education")}
          <div className="space-y-3">
            {(dataToRender.education || []).map((edu, idx) => (
              <div key={idx} className="space-y-0.5">
                <EditWrapper field="school" nestedPath={`education.${idx}.school`} className="font-bold text-[14px] text-slate-900">{edu.school}</EditWrapper>
                <div className="flex justify-between items-baseline text-[12px] font-medium text-slate-600">
                  <EditWrapper field="degree" nestedPath={`education.${idx}.degree`}>{edu.degree}</EditWrapper>
                  <EditWrapper field="period" nestedPath={`education.${idx}.period`}>{edu.period}</EditWrapper>
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (sid.includes("cert") || sid.includes("license") || sid.includes("award")) {
      return shouldShowSection(dataToRender.certifications) && (
        <section key="certifications" className="break-inside-avoid">
          {renderSectionHeader("Certifications")}
          <ul className={`list-disc ml-4 space-y-1 ${styles.bulletColor}`}>
            {(dataToRender.certifications || []).map((cert, idx) => (
              <li key={idx} className="text-[12px] text-slate-700 font-medium pl-1">
                <EditWrapper field="certifications" nestedPath={`certifications.${idx}`}>{cert}</EditWrapper>
              </li>
            ))}
          </ul>
        </section>
      );
    }

    return null;
  };

  const defaultOrder = ["summary", "skills", "experience", "projects", "education", "certifications"];
  
  // Create the final order, but strictly enforce a few "Prime" rules
  const getSanitizedOrder = () => {
    let order = dataToRender.meta?.originalSectionOrder && dataToRender.meta.originalSectionOrder.length > 0
      ? [...dataToRender.meta.originalSectionOrder]
      : [...defaultOrder];
    
    // Core structural safety: Deduplicate and ensure key sections are mapped correctly
    order = Array.from(new Set(order.map(s => s.toLowerCase())));
    
    // Rule: Education ALWAYS above Certifications if both exist
    const eduIdx = order.indexOf("education");
    const certIdx = order.indexOf("certifications");
    if (eduIdx !== -1 && certIdx !== -1 && eduIdx > certIdx) {
      // Swap them or move education up
      order.splice(eduIdx, 1);
      order.splice(certIdx, 0, "education");
    }
    
    return order;
  };

  const finalOrder = getSanitizedOrder();

  return (
    <div 
      ref={pdfRef}
      className={`relative w-[210mm] min-h-[297mm] bg-white p-[15mm] shadow-none mx-auto print:p-0 overflow-hidden ${activeTemplate === 'professional' ? 'font-serif' : 'font-sans'}`}
      style={{ color: "#1e293b", fontFamily: styles.fontFamily }}
    >
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet" />
      
      {/* Header */}
      <header className={styles.headerBg}>
        <EditWrapper field="name" className={`${headSz} font-extrabold uppercase tracking-tight mb-1 leading-none ${activeTemplate === 'modern' ? 'text-white' : 'text-slate-900'}`}>
          {dataToRender.name}
        </EditWrapper>
        <EditWrapper field="title" className={`text-lg font-semibold mb-2 ${activeTemplate === 'modern' ? 'text-indigo-400' : styles.accentColor}`}>
          {dataToRender.title}
        </EditWrapper>
        <div className={`flex flex-wrap ${activeTemplate === 'modern' || activeTemplate === 'preserved' ? 'justify-start' : 'justify-center'} text-slate-500 gap-x-4 gap-y-1 text-[11px] font-medium whitespace-nowrap`}>
          <EditWrapper field="location" nestedPath="contact.location">{dataToRender.contact.location}</EditWrapper>
          <span className="text-slate-300 opacity-50">•</span>
          <EditWrapper field="phone" nestedPath="contact.phone">{dataToRender.contact.phone}</EditWrapper>
          <span className="text-slate-300 opacity-50">•</span>
          <EditWrapper field="email" nestedPath="contact.email">{dataToRender.contact.email}</EditWrapper>
          {dataToRender.contact.linkedin && (
            <>
              <span className="text-slate-300 opacity-50">•</span>
              <EditWrapper field="linkedin" nestedPath="contact.linkedin">{dataToRender.contact.linkedin.replace(/https?:\/\//, '')}</EditWrapper>
            </>
          )}
        </div>
      </header>

      <div className={styles.dense ? "space-y-4" : "space-y-6"}>
        {finalOrder.map(sectionId => renderSection(sectionId))}
>>>>>>> b0ef6bf (Update project with latest local changes)
      </div>
    </div>
  );
};
