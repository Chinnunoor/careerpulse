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
}

export interface IAIProvider {
  id: ProviderId;
  name: string;
  validateKey(key: string): Promise<boolean>;
  analyzeJD(jd: string, apiKey: string): Promise<AnalysisResult>;
  refinePoints(sets: string[], verbs: string[], verbMode: JDVerbMode, apiKey: string): Promise<RefinementResult>;
  tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData>;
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
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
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
        }
      }
    });
    return JSON.parse(response.text || "{}");
  }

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
      config: {
        responseMimeType: "application/json",
        responseSchema: {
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
            certifications: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["name", "title", "contact", "summary", "skills", "experience"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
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
}

export class OpenAIProvider implements IAIProvider {
  id: ProviderId = "openai";
  name = "OpenAI";

  async validateKey(key: string): Promise<boolean> {
    const openai = new OpenAI({ apiKey: key, dangerouslyAllowBrowser: true });
    await openai.models.list();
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
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content || "{}");
  }

  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
    const maxMatchPrompt = isMaxMatch ? "MAX MATCH MODE: Aggressively optimize for 95%+ ATS score using ONLY real content. Use exact JD keywords, mirror JD terminology, and prioritize highly relevant experiences." : "";
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: `Tailor resume for JD. ${maxMatchPrompt} Return JSON: {name, title, contact: {email, phone, location, linkedin, website}, summary, skills: [{category, skills: []}], experience: [{company, role, location, period, bullets: []}], education: [{school, degree, location, period}], projects: [{name, description, techStack: []}], certifications: []}. Use refined bullets: ${refined}. Skills: ${skills}. Resume: ${resume}. JD: ${jd}` }],
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content || "{}");
  }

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
    });
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return JSON.parse(extractJson(text));
  }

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
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

  async tailorResume(resume: string, jd: string, skills: string, refined: string, apiKey: string, isMaxMatch?: boolean): Promise<ResumeData> {
    const mistral = new Mistral({ apiKey });
    const maxMatchPrompt = isMaxMatch ? "MAX MATCH MODE: Aggressively optimize for 95%+ ATS score using ONLY real content. Use exact JD keywords, mirror JD terminology, and prioritize highly relevant experiences." : "";
    const response = await mistral.chat.complete({
      model: "mistral-large-latest",
      messages: [{ role: "user", content: `Tailor resume for JD. ${maxMatchPrompt} Return JSON: {name, title, contact: {email, phone, location, linkedin, website}, summary, skills: [{category, skills: []}], experience: [{company, role, location, period, bullets: []}], education: [{school, degree, location, period}], projects: [{name, description, techStack: []}], certifications: []}. Refined bullets: ${refined}. Skills: ${skills}. Resume: ${resume}. JD: ${jd}` }],
      responseFormat: { type: "json_object" }
    });
    return JSON.parse(response.choices?.[0]?.message.content as string || "{}");
  }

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
