import { GoogleGenAI, Type } from "@google/genai";
import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";
import { Mistral } from "@mistralai/mistralai";

export type ProviderId = "gemini" | "openai" | "anthropic" | "mistral";
export type JDVerbMode = "strict" | "prefer" | "flexible";

export interface AIProviderConfig {
  apiKey: string;
  model: string;
}

export interface AnalysisResult {
  keywords: string[];
  technicalSkillsGroups: { category: string; skills: string[] }[];
  actionVerbs: string[];
}

export interface RefinedPoint {
  original: string;
  refined: string;
  verb: string;
  hasMetric: boolean;
}

export interface RefinementResult {
  refinedSets: RefinedPoint[][];
}

export interface MatchScoreResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  matchedSkills: string[];
  missingSkills: string[];
  weakSections: { section: string; improvement: string }[];
}

export interface BulletStrength {
  score: number; // 1-10
  level: "Weak" | "Moderate" | "Strong" | "Excellent";
  feedback: string;
  suggestion: string;
}

export interface CoverLetterConfig {
  style: "Professional" | "Enthusiastic" | "Formal" | "Concise";
  length: "Short" | "Medium" | "Detailed";
  tone: "Formal" | "Professional" | "Warm";
  companyName: string;
  hiringManager?: string;
}

export interface ResumeExperience {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ResumeEducation {
  school: string;
  degree: string;
  location: string;
  period: string;
}

export interface ResumeProject {
  name: string;
  description: string;
  techStack: string[];
}

<<<<<<< HEAD
=======
export interface TailoringInsight {
  type: 'updated' | 'unchanged' | 'why' | 'preservation';
  label: string;
  reason?: string;
  tag?: string; // ATS, JD Match, etc.
}

export interface ChangeHighlight {
  section: string;
  before: string;
  after: string;
}

>>>>>>> b0ef6bf (Update project with latest local changes)
export interface ResumeData {
  name: string;
  title: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    website?: string;
  };
  summary: string;
  skills: { category: string; skills: string[] }[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
  projects?: ResumeProject[];
  certifications?: string[];
<<<<<<< HEAD
=======
  meta?: {
    originalSectionOrder?: string[];
    layoutType?: 'standard' | 'minimal' | 'modern';
  };
  insights?: {
    list: TailoringInsight[];
    highlights: ChangeHighlight[];
    stats: {
      updatedBullets: number;
      updatedSections: number;
      preservedSections: number;
    };
  };
}

// --- Verb Management Helpers ---
export const JDVerbHelper = {
  /**
   * Deduplicates and normalizes verbs from JD.
   * Keeps first occurrence, handles case, and basic root matching.
   */
  deduplicate(verbs: string[]): string[] {
    const seenRoots = new Set<string>();
    const result: string[] = [];
    
    const getRoot = (v: string) => {
      const lower = v.toLowerCase().trim();
      // Simple root matching (could be expanded, but keep it low-complexity for now)
      if (lower.endsWith('ed')) return lower.slice(0, -2);
      if (lower.endsWith('ing')) return lower.slice(0, -3);
      if (lower.endsWith('es')) return lower.slice(0, -2);
      if (lower.endsWith('s')) return lower.slice(0, -1);
      return lower;
    };

    for (const v of verbs) {
      if (!v) continue;
      const root = getRoot(v);
      if (!seenRoots.has(root)) {
        seenRoots.add(root);
        result.push(v.trim());
      }
    }
    return result;
  },

  /**
   * Checks if a bullet is likely already well-formed (starts with JD verb + has metric)
   */
  isWellFormed(text: string, jdVerbs: string[]): boolean {
    const lower = text.toLowerCase().trim();
    const words = lower.split(/\s+/);
    if (words.length < 5) return false;
    
    // Starts with JD verb?
    const firstWord = words[0].replace(/[^a-z]/g, '');
    const hasVerb = jdVerbs.some(v => {
      const vLower = v.toLowerCase();
      return firstWord === vLower || firstWord === vLower + 'ed' || firstWord === vLower + 'd';
    });

    // Has metric (quick regex)?
    const hasMetric = /[0-9]+%|[0-9]+\+|[0-9]+x|\$[0-9]+/.test(text);

    return hasVerb && hasMetric;
  }
};

export interface FormatProfile {
  sectionOrder: string[];
  headingStyle: string;
  bulletStyle: string;
  spacingDensity: 'compact' | 'normal' | 'relaxed';
  layoutType: 'standard' | 'modern' | 'minimal';
  headerLayout: string;
>>>>>>> b0ef6bf (Update project with latest local changes)
}

export interface IAIProvider {
  id: ProviderId;
  name: string;
  validateKey(key: string): Promise<boolean>;
  analyzeJD(jd: string, apiKey: string): Promise<AnalysisResult>;
<<<<<<< HEAD
  refinePoints(sets: string[], verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinementResult>;
  tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData>;
=======
  refineBulletSet(content: string, verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint[]>;
  refineSingleBullet(bullet: string, verb: string, verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint>;
  tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData>;
  
  // staged tailoring
  extractFormatProfile(text: string, apiKey: string): Promise<FormatProfile>;
  extractResumeStructure(text: string, template: string, apiKey: string): Promise<ResumeData>;
  patchTechnicalSkills(skills: { category: string; skills: string[] }[], jd: string, jdSkills: string, apiKey: string): Promise<{ category: string; skills: string[] }[]>;
  optimizeSummary(summary: string, jd: string, apiKey: string): Promise<string>;
  optimizeJobTitle(title: string, jd: string, apiKey: string): Promise<string>;
  applyMaxMatch(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData>;
  generateTailoringInsights(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData["insights"]>;

>>>>>>> b0ef6bf (Update project with latest local changes)
  getMatchScore(resume: string, jd: string, apiKey: string): Promise<MatchScoreResult>;
  evaluateBullets(bullets: string[], jd: string, apiKey: string): Promise<BulletStrength[]>;
  generateCoverLetter(resume: ResumeData, jd: string, config: CoverLetterConfig, apiKey: string): Promise<string>;
  extractText(base64Data: string, apiKey: string): Promise<string>;
}

// Helper to extract JSON from markdown if needed (common with generic providers)
const extractJson = (text: string) => {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  return jsonMatch ? jsonMatch[0] : text;
};

const openaiExtract = (response: any) => {
  return response.choices[0].message.content || "{}";
};

export class GeminiProvider implements IAIProvider {
  id: ProviderId = "gemini";
  name = "Google Gemini";

  async validateKey(key: string): Promise<boolean> {
    const ai = new GoogleGenAI({ apiKey: key });
    await ai.models.generateContent({ 
      model: "gemini-3-flash-preview", 
      contents: "ping",
      config: { maxOutputTokens: 1 }
    });
    return true;
  }

  async analyzeJD(jd: string, apiKey: string): Promise<AnalysisResult> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert job analyzer. Extract keywords, categorize technical skills, and pull responsibility action verbs.
      Categories: Languages, Frameworks, Cloud, Database, DevOps, Tools, Methodologies, DSA, Others.
      JD: ${jd.substring(0, 8000)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            technicalSkillsGroups: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  skills: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            actionVerbs: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["keywords", "technicalSkillsGroups", "actionVerbs"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  }

<<<<<<< HEAD
  async refinePoints(sets: string[], verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinementResult> {
    const ai = new GoogleGenAI({ apiKey });
    const setsDescription = sets.map((s, i) => `Set ${i+1}: ${s}`).join("\n");
    const modeInstructions = {
      strict: "STRICT MODE: Use ONLY the provided JD verbs. Preserve JD order as much as possible. Skip verbs that do not fit truthfully. Do NOT introduce any non-JD verbs.",
      prefer: "PREFER ORDER: Use ONLY the provided JD verbs. Prioritize the JD order as a priority sequence. Allow skipping for truthful fit.",
      flexible: "FLEXIBLE FIT: Use ONLY the provided JD verbs. Ignore JD order if another JD verb fits better. Do NOT use non-JD verbs."
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Expert ATS Resume Writer. Refine these bullet points for maximum ATS alignment using ONLY these JD action verbs: [${verbs.join(", ")}].
      
      VERB MODE: ${modeInstructions[verbMode]}
      
      MANDATORY RULES:
      1. Convert selected verbs into proper PAST TENSE (e.g., 'collaborate' -> 'collaborated').
      2. TRUTHFULNESS: Only use a JD verb if it naturally and truthfully fits the original meaning. Do NOT force a verb if it changes the meaning or sounds unnatural.
      3. FALLBACK: If a JD verb doesn't fit a specific bullet, skip it and move to the next. If NO remaining JD verb fits a bullet, leave that bullet point UNCHANGED.
      4. DO NOT invent fake metrics, tools, or responsibilities.
      5. Quantitative logic, unique across sets, preserve original meaning. Return strictly JSON.
      
      Bullets to Refine:
      ${setsDescription}`,
=======
  async refineSingleBullet(bullet: string, verb: string, verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert Resume Editor. Integrate the target verb into the bullet while preserving truthfulness.
      TARGET VERB: ${verb}
      MODE: ${verbMode}
      BULLET: ${bullet}
      
      RULES:
      1. Use ${verb} naturally in past tense.
      2. Keep technical metrics if present.
      3. If the verb cannot be integrated truthfully, return the original bullet and indicate verb as empty.
      4. Avoid fluff.`,
>>>>>>> b0ef6bf (Update project with latest local changes)
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
<<<<<<< HEAD
            refinedSets: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT, 
                  properties: { 
                    original: {type: Type.STRING}, 
                    refined: {type: Type.STRING}, 
                    verb: {type: Type.STRING}, 
                    hasMetric: {type: Type.BOOLEAN} 
                  } 
                } 
              } 
            }
          },
          required: ["refinedSets"]
=======
            original: { type: Type.STRING },
            refined: { type: Type.STRING },
            verb: { type: Type.STRING },
            hasMetric: { type: Type.BOOLEAN }
          },
          required: ["original", "refined", "verb", "hasMetric"]
>>>>>>> b0ef6bf (Update project with latest local changes)
        }
      }
    });
    return JSON.parse(response.text || "{}");
  }

<<<<<<< HEAD
  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const ai = new GoogleGenAI({ apiKey });
    const maxMatchPrompt = isMaxMatch ? `
      MAX MATCH MODE ACTIVE:
      - Aggressively optimize for 95-97%+ ATS match using ONLY real content.
      - Exact JD keywords wherever truthful.
      - Role-specific summary strengthening.
      - mirror JD terminology in bullets.
      - Prioritize most relevant content.
      - Remove weak/unrelated content.
    ` : "";

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Expert resume writer. Tailor this resume for the job description.
      Integrate these optimized bullets and skills. Ensure clean sectioning.
      ${maxMatchPrompt}
      
      Inputs:
      - Skills: ${skills}
      - Optimized Bullets: ${refined}
      - Original Resume: ${resume}
      - Job Description: ${jd}
      
      Rules:
      1. Use professional, concise language.
      2. No placeholders (e.g., [Your Name]).
      3. Strict JSON structure.`,
=======
  async refineBulletSet(content: string, verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint[]> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Refine bullets using ONLY these JD verbs in priority order: [${verbs.join(", ")}]. 
      MODE: ${verbMode}.
      RULES:
      1. Assign verbs sequentially. If used/skipped, move next.
      2. Deduplicate roots. Use PAST TENSE.
      3. If no verb fits, leave UNCHANGED.
      4. JSON: {refinedPoints: [{original, refined, verb, hasMetric}]}.
      POINTS:
      ${content}`,
>>>>>>> b0ef6bf (Update project with latest local changes)
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
<<<<<<< HEAD
            name: { type: Type.STRING },
            title: { type: Type.STRING },
            contact: {
              type: Type.OBJECT,
              properties: {
                email: { type: Type.STRING },
                phone: { type: Type.STRING },
                location: { type: Type.STRING },
                linkedin: { type: Type.STRING },
                website: { type: Type.STRING }
              },
              required: ["email", "phone", "location"]
            },
            summary: { type: Type.STRING },
            skills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  skills: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["category", "skills"]
              }
            },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  company: { type: Type.STRING },
                  role: { type: Type.STRING },
                  location: { type: Type.STRING },
                  period: { type: Type.STRING },
                  bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["company", "role", "bullets"]
              }
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  school: { type: Type.STRING },
                  degree: { type: Type.STRING },
                  location: { type: Type.STRING },
                  period: { type: Type.STRING }
                },
                required: ["school", "degree"]
              }
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  techStack: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["name", "description"]
              }
            },
            certifications: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["name", "title", "contact", "summary", "skills", "experience"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
=======
            refinedPoints: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT, 
                properties: { 
                  original: {type: Type.STRING}, 
                  refined: {type: Type.STRING}, 
                  verb: {type: Type.STRING}, 
                  hasMetric: {type: Type.BOOLEAN} 
                } 
              } 
            }
          },
          required: ["refinedPoints"]
        }
      }
    });
    const res = JSON.parse(response.text || "{}");
    return res.refinedPoints || [];
  }

  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    throw new Error("Deprecated: Use staged tailoring methods.");
>>>>>>> b0ef6bf (Update project with latest local changes)
  }

  async getMatchScore(resume: string, jd: string, apiKey: string): Promise<MatchScoreResult> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `ATS Score Analyzer. Compare the resume against the JD. Identify matched/missing keywords and skills. Max match score target is 95%+.
      JD: ${jd.substring(0, 4000)}
      Resume: ${resume.substring(0, 8000)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            matchedKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            weakSections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  improvement: { type: Type.STRING }
                }
              }
            }
          },
          required: ["score", "matchedKeywords", "missingKeywords", "matchedSkills", "missingSkills", "weakSections"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  }

  async evaluateBullets(bullets: string[], jd: string, apiKey: string): Promise<BulletStrength[]> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Evaluate these resume bullet points for strength, impact, and JD alignment.
      JD: ${jd.substring(0, 4000)}
      Bullets: ${bullets.join(" | ")}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              level: { type: Type.STRING, enum: ["Weak", "Moderate", "Strong", "Excellent"] },
              feedback: { type: Type.STRING },
              suggestion: { type: Type.STRING }
            },
            required: ["score", "level", "feedback", "suggestion"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  }

  async generateCoverLetter(resume: ResumeData, jd: string, config: CoverLetterConfig, apiKey: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Generate a highly professional and tailored cover letter.
      Rules:
      1. Human-sounding, natural, no AI clichés.
      2. Use ONLY real experience from the resume.
      3. Style: ${config.style}
      4. Length: ${config.length}
      5. Tone: ${config.tone}
      6. Company: ${config.companyName}
      7. Hiring Manager: ${config.hiringManager || "Hiring Manager"}
      
      JD Summary: ${jd.substring(0, 4000)}
      Resume Summary: ${resume.summary}
      Experience Highlight: ${resume.experience.map(e => `${e.role} at ${e.company}`).join(", ")}`,
    });
    return response.text || "";
  }

  async extractText(base64Data: string, apiKey: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [
          { text: "Extract all text from this resume file exactly as it appears. Maintain readability structure." },
          { inlineData: { mimeType: "application/pdf", data: base64Data } }
        ]}
      ]
    });
    return response.text || "";
  }
<<<<<<< HEAD
=======

  // staged tailoring
  async extractFormatProfile(text: string, apiKey: string): Promise<FormatProfile> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert Resume Architect. Analyze this resume text and extract its layout/format metadata.
      
      STRICT REQUIREMENTS:
      1. sectionOrder: Identify the EXACT order of sections as they appear in the text (e.g. ["summary", "skills", "experience", "education", "certifications"]).
      2. spacingDensity: Determine if it's 'compact', 'normal', or 'relaxed'.
      3. layoutType: Determine if it's 'standard', 'minimal', or 'modern'.
      
      Text: ${text.substring(0, 5000)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sectionOrder: { type: Type.ARRAY, items: { type: Type.STRING } },
            headingStyle: { type: Type.STRING },
            bulletStyle: { type: Type.STRING },
            spacingDensity: { type: Type.STRING, enum: ['compact', 'normal', 'relaxed'] },
            layoutType: { type: Type.STRING, enum: ['standard', 'modern', 'minimal'] },
            headerLayout: { type: Type.STRING }
          },
          required: ["sectionOrder", "headingStyle", "bulletStyle", "spacingDensity", "layoutType", "headerLayout"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  }

  async extractResumeStructure(text: string, template: string, apiKey: string): Promise<ResumeData> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert resume parser. Extract structured data from this raw resume text. 
      Important: 
      1. Preserve the EXACT wording for contact, education, and company names.
      2. Identify the ORIGINAL SECTION ORDER and include it in the 'meta' field.
      3. Do NOT change dates, locations, or school names.
      
      Text: ${text.substring(0, 15000)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: this.getResumeSchema()
      }
    });
    const structure = JSON.parse(response.text || "{}");
    if (structure && !structure.meta) structure.meta = {};
    return structure;
  }

  async patchTechnicalSkills(skills: { category: string; skills: string[] }[], jd: string, jdSkills: string, apiKey: string): Promise<{ category: string; skills: string[] }[]> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert ATS Keyword Optimizer. Update the technical skills grouped by category for maximum JD matching.
      
      RULES:
      1. TRUTHFULNESS: Only add skills if they likely exist based on the experience provided.
      2. RELEVANCE: Prioritize keywords found in this JD: ${jd.substring(0, 3000)}
      3. FORMAT: Preserve the original category structure. Only update the content of the skills arrays.
      
      Original Skills: ${JSON.stringify(skills)}
      Reference JD Skills: ${jdSkills}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            skills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  skills: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            }
          }
        }
      }
    });
    const res = JSON.parse(response.text || "{}");
    return res.skills || skills;
  }

  async optimizeSummary(summary: string, jd: string, apiKey: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert ATS Writer. Optimize this resume summary for the provided JD. 
      
      STRICT RULES:
      1. ONLY return the summary text.
      2. NO introductory phrases ("To optimize...", "Here is...").
      3. NO markdown (no **, no ##, no Lists).
      4. PRESERVE proper word spacing. Do not collapse words.
      5. Tone: professional, compact, high keyword density.
      
      Summary: ${summary}
      JD: ${jd.substring(0, 3000)}`
    });
    return response.text || summary;
  }

  async optimizeJobTitle(title: string, jd: string, apiKey: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert ATS Optimizer. Suggest a target job title that aligns the candidate's original title with the JD.
      
      STRICT RULES:
      1. ONLY return the plain text title string.
      2. NO quotes, NO markdown, NO commentary.
      3. PRESERVE spaces between words.
      
      Original Title: ${title}
      JD Content: ${jd.substring(0, 2000)}`
    });
    return (response.text || title).trim().replace(/^"|"$/g, '');
  }

  async applyMaxMatch(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `MAX MATCH OPTIMIZER. Aggressively mirror JD terminology in the summary and title. 
      Only update summary and title for maximum impact.
      JD: ${jd.substring(0, 4000)}
      Current Resume: ${JSON.stringify(resumeData)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: this.getResumeSchema()
      }
    });
    return JSON.parse(response.text || "{}");
  }

  async generateTailoringInsights(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData["insights"]> {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Explain the tailoring choices made for this resume. Provide 5-8 insights and 2-3 highlights.
      JD: ${jd.substring(0, 2000)}
      Tailored Resume: ${JSON.stringify(resumeData)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            list: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ["updated", "unchanged", "why", "preservation"] },
                  label: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  tag: { type: Type.STRING }
                },
                required: ["type", "label"]
              }
            },
            highlights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  before: { type: Type.STRING },
                  after: { type: Type.STRING }
                },
                required: ["section", "before", "after"]
              }
            },
            stats: {
              type: Type.OBJECT,
              properties: {
                updatedBullets: { type: Type.NUMBER },
                updatedSections: { type: Type.NUMBER },
                preservedSections: { type: Type.NUMBER }
              },
              required: ["updatedBullets", "updatedSections", "preservedSections"]
            }
          },
          required: ["list", "highlights", "stats"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  }

  private getResumeSchema(): any {
    return {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        title: { type: Type.STRING },
        contact: {
          type: Type.OBJECT,
          properties: {
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            location: { type: Type.STRING },
            linkedin: { type: Type.STRING },
            website: { type: Type.STRING }
          },
          required: ["email", "phone", "location"]
        },
        summary: { type: Type.STRING },
        skills: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              skills: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["category", "skills"]
          }
        },
        experience: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              company: { type: Type.STRING },
              role: { type: Type.STRING },
              location: { type: Type.STRING },
              period: { type: Type.STRING },
              bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["company", "role", "bullets"]
          }
        },
        education: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              school: { type: Type.STRING },
              degree: { type: Type.STRING },
              location: { type: Type.STRING },
              period: { type: Type.STRING }
            },
            required: ["school", "degree"]
          }
        },
        projects: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              techStack: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["name", "description"]
          }
        },
        certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
        meta: {
          type: Type.OBJECT,
          properties: {
            originalSectionOrder: { type: Type.ARRAY, items: { type: Type.STRING } },
            layoutType: { type: Type.STRING }
          }
        }
      },
      required: ["name", "title", "contact", "summary", "skills", "experience"]
    };
  }
>>>>>>> b0ef6bf (Update project with latest local changes)
}

export class OpenAIProvider implements IAIProvider {
  id: ProviderId = "openai";
  name = "OpenAI";

  async validateKey(key: string): Promise<boolean> {
    const openai = new OpenAI({ apiKey: key, dangerouslyAllowBrowser: true });
<<<<<<< HEAD
    await openai.models.list();
=======
    // Performance: more than just model list - try a tiny completion to ensure key has credit/access
    await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "ping" }],
      max_tokens: 1
    });
>>>>>>> b0ef6bf (Update project with latest local changes)
    return true;
  }

  async analyzeJD(jd: string, apiKey: string): Promise<AnalysisResult> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Analyze JD and return JSON: {keywords:[], technicalSkillsGroups:[{category:"", skills:[]}], actionVerbs:[]}. JD: ${jd}` }],
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content || "{}");
  }

<<<<<<< HEAD
  async refinePoints(sets: string[], verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinementResult> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const setsDescription = sets.map((s, i) => `Set ${i+1}: ${s}`).join("\n");
    const modeInstructions = {
      strict: "STRICT MODE: Use ONLY the provided JD verbs. Preserve JD order as much as possible. Skip verbs that do not fit truthfully. Do NOT introduce any non-JD verbs.",
      prefer: "PREFER ORDER: Use ONLY the provided JD verbs. Prioritize the JD order as a priority sequence. Allow skipping for truthful fit.",
      flexible: "FLEXIBLE FIT: Use ONLY the provided JD verbs. Ignore JD order if another JD verb fits better. Do NOT use non-JD verbs."
    };

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: `Refine resume points using JD verbs: ${verbs.join(",")}. 
      VERB MODE: ${modeInstructions[verbMode]}
      Rules: Use only JD verbs, past tense, preserve meaning, no fake info. Return JSON {refinedSets: [[{original, refined, verb, hasMetric}], ...]}. Each outer array element corresponds to one input set. 
      Points: 
      ${setsDescription}` }],
=======
  async refineSingleBullet(bullet: string, verb: string, verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Expert Resume Editor. Integrate the target verb into the bullet while preserving truthfulness.
      TARGET VERB: ${verb}
      MODE: ${verbMode}
      BULLET: ${bullet}
      
      RULES:
      1. Use ${verb} naturally in past tense.
      2. Keep technical metrics if present.
      3. If integration impossible, return original but with verb as empty string.` }],
>>>>>>> b0ef6bf (Update project with latest local changes)
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content || "{}");
  }

<<<<<<< HEAD
  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const maxMatchPrompt = isMaxMatch ? "MAX MATCH MODE: Aggressively optimize for 95%+ ATS score using ONLY real content. Use exact JD keywords, mirror JD terminology, and prioritize highly relevant experiences." : "";
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: `Tailor resume for JD. ${maxMatchPrompt} Return JSON: {name, title, contact: {email, phone, location, linkedin, website}, summary, skills: [{category, skills: []}], experience: [{company, role, location, period, bullets: []}], education: [{school, degree, location, period}], projects: [{name, description, techStack: []}], certifications: []}. Use refined bullets: ${refined}. Skills: ${skills}. Resume: ${resume}. JD: ${jd}` }],
=======
  async refineBulletSet(content: string, verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint[]> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Refine bullets using ONLY: [${verbs.join(", ")}]. MODE: ${verbMode}. RULES: 1. Sequential assignment. 2. Deduplicate roots. 3. PAST TENSE. 4. JSON {refinedPoints:[{original,refined,verb,hasMetric}]}. POINTS: ${content}` }],
      response_format: { type: "json_object" }
    });
    const res = JSON.parse(response.choices[0].message.content || "{}");
    return res.refinedPoints || [];
  }

  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    throw new Error("Deprecated: Use staged tailoring methods.");
  }

  async extractFormatProfile(text: string, apiKey: string): Promise<FormatProfile> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Expert Resume Architect. Analyze layout metadata.
      STRICT: Identify EXACT section order.
      Text: ${text.substring(0, 5000)}` }],
>>>>>>> b0ef6bf (Update project with latest local changes)
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content || "{}");
  }

<<<<<<< HEAD
=======
  async extractResumeStructure(text: string, template: string, apiKey: string): Promise<ResumeData> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Expert parser. Extract structured resume data.
      1. Preserve EXACT wording for contact/edu/company.
      2. Identify ORIGINAL SECTION ORDER in 'meta'.
      3. No changes to dates/locations.
      Text: ${text.substring(0, 15000)}` }],
      response_format: { type: "json_object" }
    });
    const structure = JSON.parse(response.choices[0].message.content || "{}");
    if (structure && !structure.meta) structure.meta = {};
    return structure;
  }

  async patchTechnicalSkills(skills: { category: string; skills: string[] }[], jd: string, jdSkills: string, apiKey: string): Promise<{ category: string; skills: string[] }[]> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: `Optimize these technical skill groups for this JD. Preserve categories.
      Skills: ${JSON.stringify(skills)}. 
      JD requirement: ${jdSkills}.
      Return JSON: {skills: [{category, skills: []}]}` }],
      response_format: { type: "json_object" }
    });
    const res = JSON.parse(openaiExtract(response));
    return res.skills || skills;
  }

  async optimizeSummary(summary: string, jd: string, apiKey: string): Promise<string> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Optimize summary for JD. Summary: ${summary}. JD: ${jd.substring(0, 3000)}` }]
    });
    return response.choices[0].message.content || summary;
  }

  async optimizeJobTitle(title: string, jd: string, apiKey: string): Promise<string> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Expert ATS Optimizer. RETURN ONLY THE PLAIN TEXT TITLE. NO MARKDOWN. NO QUOTES. PRESERVE SPACES." },
        { role: "user", content: `Original Title: ${title}. JD: ${jd.substring(0, 2000)}` }
      ]
    });
    return (response.choices[0].message.content || title).trim().replace(/^"|"$/g, '');
  }

  async applyMaxMatch(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: `Aggressive ATS Match. Resume: ${JSON.stringify(resumeData)}. JD: ${jd}` }],
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content || "{}");
  }

  async generateTailoringInsights(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData["insights"]> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Generate insights JSON. Resume: ${JSON.stringify(resumeData)}. JD: ${jd}` }],
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content || "{}") as any;
  }

>>>>>>> b0ef6bf (Update project with latest local changes)
  async getMatchScore(resume: string, jd: string, apiKey: string): Promise<MatchScoreResult> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Score resume against JD for ATS. Return JSON {score: number, matchedKeywords: [], missingKeywords: [], matchedSkills: [], missingSkills: [], weakSections: [{section: "", improvement: ""}]}. Resume: ${resume}. JD: ${jd}` }],
      response_format: { type: "json_object" }
    });
    return JSON.parse(openaiExtract(response));
  }

  async evaluateBullets(bullets: string[], jd: string, apiKey: string): Promise<BulletStrength[]> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Evaluate resume bullets against JD. Return JSON array of {score: number (1-10), level: "Weak"|"Moderate"|"Strong"|"Excellent", feedback: string, suggestion: string}. JD: ${jd}. Bullets: ${bullets.join(" | ")}` }],
      response_format: { type: "json_object" }
    });
    const result = JSON.parse(openaiExtract(response));
    return Array.isArray(result) ? result : (result.bullets || []);
  }

  async generateCoverLetter(resume: ResumeData, jd: string, config: CoverLetterConfig, apiKey: string): Promise<string> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: `Generate tailored cover letter. Style: ${config.style}, Length: ${config.length}, Tone: ${config.tone}, Company: ${config.companyName}. Resume: ${resume.summary}. JD: ${jd}` }]
    });
    return response.choices[0].message.content || "";
  }

  async extractText(base64Data: string, apiKey: string): Promise<string> {
    // OpenAI usually parses via vision or separate file tools; for now return placeholder/not-implemented error handle
    throw new Error("Text extraction from base64 is only optimized for Gemini currently.");
  }
}

export class AnthropicProvider implements IAIProvider {
  id: ProviderId = "anthropic";
  name = "Anthropic";

  async validateKey(key: string): Promise<boolean> {
    const anthropic = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
    await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 1,
      messages: [{ role: "user", content: "ping" }]
    });
    return true;
  }

  async analyzeJD(jd: string, apiKey: string): Promise<AnalysisResult> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Analyze JD and return STRICT JSON: {keywords:[], technicalSkillsGroups:[{category:"", skills:[]}], actionVerbs:[]}. JD: ${jd}` }]
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(text));
  }

<<<<<<< HEAD
  async refinePoints(sets: string[], verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinementResult> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const setsDescription = sets.map((s, i) => `Set ${i+1}: ${s}`).join("\n");
    const modeInstructions = {
      strict: "STRICT MODE: Use ONLY the provided JD verbs. Preserve JD order as much as possible. Skip verbs that do not fit truthfully. Do NOT introduce any non-JD verbs.",
      prefer: "PREFER ORDER: Use ONLY the provided JD verbs. Prioritize the JD order as a priority sequence. Allow skipping for truthful fit.",
      flexible: "FLEXIBLE FIT: Use ONLY the provided JD verbs. Ignore JD order if another JD verb fits better. Do NOT use non-JD verbs."
    };

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Refine resume points using JD verbs: ${verbs.join(",")}. 
      VERB MODE: ${modeInstructions[verbMode]}
      Rules: Only JD verbs, past tense, preserve truthfulness. Return STRICT JSON {refinedSets: [[{original, refined, verb, hasMetric}], ...]}.
      Points: 
      ${setsDescription}` }]
=======
  async refineSingleBullet(bullet: string, verb: string, verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 1000,
      messages: [{ role: "user", content: `Refine this bullet using the verb "${verb}" in past tense. 
      MODE: ${verbMode}.
      BULLET: ${bullet}
      RETURN STRICT JSON: {original, refined, verb, hasMetric}` }]
>>>>>>> b0ef6bf (Update project with latest local changes)
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(text));
  }

<<<<<<< HEAD
  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const maxMatchPrompt = isMaxMatch ? "MAX MATCH MODE: Aggressively optimize for 95%+ ATS score using ONLY real content. Use exact JD keywords, mirror JD terminology, and prioritize highly relevant experiences." : "";
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Tailor resume for JD. ${maxMatchPrompt} Return STRICT JSON: {name, title, contact: {email, phone, location, linkedin, website}, summary, skills: [{category, skills: []}], experience: [{company, role, location, period, bullets: []}], education: [{school, degree, location, period}], projects: [{name, description, techStack: []}], certifications: []}. Refined bullets: ${refined}. Skills: ${skills}. Resume: ${resume}. JD: ${jd}` }]
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(text));
=======
  async refineBulletSet(content: string, verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint[]> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Refine bullets using ONLY: [${verbs.join(", ")}]. MODE: ${verbMode}. RULES: 1. Sequential assignment. 2. Deduplicate roots. 3. PAST TENSE. 4. JSON {refinedPoints:[{original,refined,verb,hasMetric}]}. POINTS: ${content}` }]
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(text)).refinedPoints || [];
  }

  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    throw new Error("Deprecated: Use staged tailoring methods.");
  }

  async extractFormatProfile(text: string, apiKey: string): Promise<FormatProfile> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 1000,
      messages: [{ role: "user", content: `Analyze resume layout and return JSON {sectionOrder:[], headingStyle:"", bulletStyle:"", spacingDensity:"compact"|"normal"|"relaxed", layoutType:"standard"|"modern"|"minimal", headerLayout:""}. Text: ${text.substring(0, 4000)}` }]
    });
    const textRes = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(textRes));
  }

  async extractResumeStructure(text: string, template: string, apiKey: string): Promise<ResumeData> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Extract JSON from resume: ${text}` }]
    });
    const textRes = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(textRes));
  }

  async patchTechnicalSkills(skills: { category: string; skills: string[] }[], jd: string, jdSkills: string, apiKey: string): Promise<{ category: string; skills: string[] }[]> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Optimize these technical skill groups for this JD. Preserve categories.
      Skills: ${JSON.stringify(skills)}. 
      JD requirement: ${jdSkills}.
      Return STRICT JSON: {skills: [{category, skills: []}]}` }]
    });
    const textRes = response.content[0].type === 'text' ? response.content[0].text : '';
    const res = JSON.parse(extractJson(textRes) || "{}");
    return res.skills || skills;
  }

  async optimizeSummary(summary: string, jd: string, apiKey: string): Promise<string> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 1000,
      system: "Expert ATS Writer. RETURN ONLY THE OPTIMIZED SUMMARY TEXT. NO MARKDOWN. NO PREFACES. NO REASONING. PRESERVE SPACES.",
      messages: [{ role: "user", content: `Optimize summary for JD. Summary: ${summary}. JD: ${jd.substring(0, 3000)}` }]
    });
    const textRes = response.content[0].type === 'text' ? response.content[0].text : '';
    return textRes || summary;
  }

  async optimizeJobTitle(title: string, jd: string, apiKey: string): Promise<string> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 100,
      system: "Expert ATS Optimizer. RETURN ONLY THE PLAIN TEXT TITLE. NO QUOTES. NO MARKDOWN. PRESERVE SPACES.",
      messages: [{ role: "user", content: `Suggest aligned job title. Original: ${title}. JD: ${jd.substring(0, 2000)}` }]
    });
    const textRes = response.content[0].type === 'text' ? response.content[0].text : '';
    return (textRes || title).trim().replace(/^"|"$/g, '');
  }

  async applyMaxMatch(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Max ATS Match JSON. JD: ${jd}. Data: ${JSON.stringify(resumeData)}` }]
    });
    const textRes = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(textRes));
  }

  async generateTailoringInsights(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData["insights"]> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Insights JSON for tailoring. JD: ${jd}. Data: ${JSON.stringify(resumeData)}` }]
    });
    const textRes = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(textRes)) as any;
>>>>>>> b0ef6bf (Update project with latest local changes)
  }

  async getMatchScore(resume: string, jd: string, apiKey: string): Promise<MatchScoreResult> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 2000,
      messages: [{ role: "user", content: `Score resume against JD for ATS. Return STRICT JSON {score: number, matchedKeywords: [], missingKeywords: [], matchedSkills: [], missingSkills: [], weakSections: [{section: "", improvement: ""}]}. Resume: ${resume}. JD: ${jd}` }]
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(text));
  }

  async evaluateBullets(bullets: string[], jd: string, apiKey: string): Promise<BulletStrength[]> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 2000,
      messages: [{ role: "user", content: `Evaluate resume bullets against JD. Return STRICT JSON array of {score: number (1-10), level: "Weak"|"Moderate"|"Strong"|"Excellent", feedback: string, suggestion: string}. JD: ${jd}. Bullets: ${bullets.join(" | ")}` }]
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    const result = JSON.parse(extractJson(text));
    return Array.isArray(result) ? result : (result.bullets || []);
  }

  async generateCoverLetter(resume: ResumeData, jd: string, config: CoverLetterConfig, apiKey: string): Promise<string> {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      messages: [{ role: "user", content: `Generate tailored cover letter. Style: ${config.style}, Length: ${config.length}, Tone: ${config.tone}, Company: ${config.companyName}. Resume: ${resume.summary}. JD: ${jd}` }]
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return text;
  }

  async extractText(base64Data: string, apiKey: string): Promise<string> {
    throw new Error("Text extraction from base64 is only optimized for Gemini currently.");
  }
}

export class MistralProvider implements IAIProvider {
  id: ProviderId = "mistral";
  name = "Mistral AI";

  async validateKey(key: string): Promise<boolean> {
    const mistral = new Mistral({ apiKey: key });
    await mistral.models.list();
    return true;
  }

  async analyzeJD(jd: string, apiKey: string): Promise<AnalysisResult> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-small-latest",
      messages: [{ role: "user", content: `Analyze JD and return JSON: {keywords:[], technicalSkillsGroups:[{category:"", skills:[]}], actionVerbs:[]}. JD: ${jd}` }],
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

<<<<<<< HEAD
  async refinePoints(sets: string[], verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinementResult> {
    const mistral = new Mistral({ apiKey });
    const setsDescription = sets.map((s, i) => `Set ${i+1}: ${s}`).join("\n");
    const modeInstructions = {
      strict: "STRICT MODE: Use ONLY the provided JD verbs. Preserve JD order as much as possible. Skip verbs that do not fit truthfully. Do NOT introduce any non-JD verbs.",
      prefer: "PREFER ORDER: Use ONLY the provided JD verbs. Prioritize the JD order as a priority sequence. Allow skipping for truthful fit.",
      flexible: "FLEXIBLE FIT: Use ONLY the provided JD verbs. Ignore JD order if another JD verb fits better. Do NOT use non-JD verbs."
    };

    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Refine resume points using JD verbs: ${verbs.join(",")}. 
      VERB MODE: ${modeInstructions[verbMode]}
      Rules: Use only JD verbs, past tense, truthfulness. Return JSON {refinedSets: [[{original, refined, verb, hasMetric}], ...]}.
      Points: 
      ${setsDescription}` }],
=======
  async refineSingleBullet(bullet: string, verb: string, verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-small-latest",
      messages: [{ role: "user", content: `Refine this bullet using the verb "${verb}" in past tense. 
      MODE: ${verbMode}.
      BULLET: ${bullet}
      RETURN JSON: {original, refined, verb, hasMetric}` }],
>>>>>>> b0ef6bf (Update project with latest local changes)
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

<<<<<<< HEAD
  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const mistral = new Mistral({ apiKey });
    const maxMatchPrompt = isMaxMatch ? "MAX MATCH MODE: Aggressively optimize for 95%+ ATS score using ONLY real content. Use exact JD keywords, mirror JD terminology, and prioritize highly relevant experiences." : "";
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Tailor resume for JD. ${maxMatchPrompt} Return JSON: {name, title, contact: {email, phone, location, linkedin, website}, summary, skills: [{category, skills: []}], experience: [{company, role, location, period, bullets: []}], education: [{school, degree, location, period}], projects: [{name, description, techStack: []}], certifications: []}. Refined bullets: ${refined}. Skills: ${skills}. Resume: ${resume}. JD: ${jd}` }],
=======
  async refineBulletSet(content: string, verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinedPoint[]> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-small-latest",
      messages: [{ role: "user", content: `Refine bullets using ONLY: [${verbs.join(", ")}]. MODE: ${verbMode}. RULES: 1. Sequential assignment. 2. Deduplicate roots. 3. PAST TENSE. 4. JSON {refinedPoints:[{original,refined,verb,hasMetric}]}. POINTS: ${content}` }],
      responseFormat: { type: "json_object" }
    });
    const res = JSON.parse(response.choices?.[0]?.message.content as string || "{}");
    return res.refinedPoints || [];
  }

  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const mistral = new Mistral({ apiKey });
    throw new Error("Deprecated: Use staged tailoring methods.");
  }

  async extractFormatProfile(text: string, apiKey: string): Promise<FormatProfile> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-small-latest",
      messages: [{ role: "user", content: `Analyze resume layout and return JSON {sectionOrder:[], headingStyle:"", bulletStyle:"", spacingDensity:"compact"|"normal"|"relaxed", layoutType:"standard"|"modern"|"minimal", headerLayout:""}. Text: ${text.substring(0, 4000)}` }],
>>>>>>> b0ef6bf (Update project with latest local changes)
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

<<<<<<< HEAD
=======
  async extractResumeStructure(text: string, template: string, apiKey: string): Promise<ResumeData> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Parse resume JSON. ${text}` }],
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

  async patchTechnicalSkills(skills: { category: string; skills: string[] }[], jd: string, jdSkills: string, apiKey: string): Promise<{ category: string; skills: string[] }[]> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Optimize these technical skill groups for this JD. Preserve categories.
      Skills: ${JSON.stringify(skills)}. 
      JD requirement: ${jdSkills}.
      Return JSON: {skills: [{category, skills: []}]}` }],
      responseFormat: { type: "json_object" }
    });
    const res = JSON.parse(response.choices?.[0]?.message.content as string || "{}");
    return res.skills || skills;
  }

  async optimizeSummary(summary: string, jd: string, apiKey: string): Promise<string> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-small-latest",
      messages: [
        { role: "system", content: "Expert ATS Writer. RETURN ONLY THE PLAIN TEXT SUMMARY. NO MARKDOWN. NO PREAMBLE. PRESERVE SPACES." },
        { role: "user", content: `Summary: ${summary}. JD: ${jd.substring(0, 3000)}` }
      ]
    });
    return response.choices?.[0]?.message.content as string || summary;
  }

  async optimizeJobTitle(title: string, jd: string, apiKey: string): Promise<string> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-small-latest",
      messages: [
        { role: "system", content: "Expert ATS Optimizer. RETURN ONLY THE PLAIN TEXT TITLE. NO QUOTES. NO MARKDOWN. PRESERVE SPACES." },
        { role: "user", content: `Original: ${title}. JD: ${jd.substring(0, 2000)}` }
      ]
    });
    return (response.choices?.[0]?.message.content as string || title).trim().replace(/^"|"$/g, '');
  }

  async applyMaxMatch(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Aggressive ATS Match. Resume: ${JSON.stringify(resumeData)}. JD: ${jd}` }],
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

  async generateTailoringInsights(resumeData: ResumeData, jd: string, apiKey: string): Promise<ResumeData["insights"]> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Generate insights JSON. Resume: ${JSON.stringify(resumeData)}. JD: ${jd}` }],
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}") as any;
  }

>>>>>>> b0ef6bf (Update project with latest local changes)
  async getMatchScore(resume: string, jd: string, apiKey: string): Promise<MatchScoreResult> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Score resume against JD for ATS. Return JSON {score: number, matchedKeywords: [], missingKeywords: [], matchedSkills: [], missingSkills: [], weakSections: [{section: "", improvement: ""}]}. Resume: ${resume}. JD: ${jd}` }],
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

  async evaluateBullets(bullets: string[], jd: string, apiKey: string): Promise<BulletStrength[]> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Evaluate resume bullets against JD. Return JSON array of {score: number (1-10), level: "Weak"|"Moderate"|"Strong"|"Excellent", feedback: string, suggestion: string}. JD: ${jd}. Bullets: ${bullets.join(" | ")}` }],
      responseFormat: { type: "json_object" }
    });
    const result = JSON.parse(response.choices?.[0]?.message.content as string || "[]");
    return Array.isArray(result) ? result : (result.bullets || []);
  }

  async generateCoverLetter(resume: ResumeData, jd: string, config: CoverLetterConfig, apiKey: string): Promise<string> {
    const mistral = new Mistral({ apiKey });
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Generate tailored cover letter. Style: ${config.style}, Length: ${config.length}, Tone: ${config.tone}, Company: ${config.companyName}. Resume: ${resume.summary}. JD: ${jd}` }]
    });
    return response.choices?.[0]?.message.content as string || "";
  }

  async extractText(base64Data: string, apiKey: string): Promise<string> {
    throw new Error("Text extraction from base64 is only optimized for Gemini currently.");
  }
}

export const providers: Record<ProviderId, IAIProvider> = {
  gemini: new GeminiProvider(),
  openai: new OpenAIProvider(),
  anthropic: new AnthropicProvider(),
  mistral: new MistralProvider(),
};
