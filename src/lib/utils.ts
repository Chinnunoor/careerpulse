import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines tailwind classes safely
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Helper to clean text before sending to AI
 */
export const cleanInput = (text: string) => {
  return text
    .trim()
    .replace(/\n\s*\n/g, '\n') // Remove empty lines
    .replace(/[ \t]{2,}/g, ' '); // Remove multiple spaces
};

/**
<<<<<<< HEAD
 * Simple formatted date helper
 */
export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric'
  }).format(date);
=======
 * Robust sanitizer to strip prompt leakage, markdown, and internal AI artifacts.
 * Ensures output is clean, human-readable resume text only.
 */
export const sanitizeResumeContent = (text: string) => {
  if (!text) return "";
  
  let cleaned = text
    // 1. Strip Common AI conversational prefixes/suffixes
    .replace(/^(To optimize your summary|Here is a refined|Based on the JD|Optimized for|I have updated|Below is your|As an expert).*[\:\.]/gi, '')
    // 2. Remove Markdown markers
    .replace(/[\*\_~`#>\[\]\(\)\+]/g, '')
    // 3. Strip internal reasoning/instructions patterns (e.g. ###, **, 12.)
    .replace(/###/g, '')
    .replace(/\*\*/g, '')
    // 4. Clean up instruction phrases
    .replace(/(Click here to|Note:|Explanation:|Tip:).*$/im, '')
    // 5. Normalize Whitespace
    .replace(/\s+/g, ' ')
    .trim();

  // 6. Fix collapsed words (CamelCase merging)
  // Skip common technologies to avoid splitting them incorrectly
  const techExclusions = ['JavaScript', 'TypeScript', 'PostgreSQL', 'ReactJS', 'NodeJS', 'MongoDB', 'PowerBI', 'SharePoint'];
  
  // Create a placeholder map
  techExclusions.forEach((tech, i) => {
    const placeholder = `__TECH_EXCL_${i}__`;
    cleaned = cleaned.replace(new RegExp(tech, 'gi'), placeholder);
  });

  // Apply the split
  cleaned = cleaned.replace(/([a-z])([A-Z])/g, '$1 $2');

  // Restore exclusions
  techExclusions.forEach((tech, i) => {
    const placeholder = `__TECH_EXCL_${i}__`;
    cleaned = cleaned.replace(new RegExp(placeholder, 'g'), tech);
  });

  return cleaned;
};

/**
 * Deep sanitization for the entire ResumeData object
 */
export const sanitizeResumeData = (data: any): any => {
  if (!data) return data;
  
  // Create a deep copy to avoid mutating original
  const clean = JSON.parse(JSON.stringify(data));
  
  if (clean.name) clean.name = sanitizeResumeContent(clean.name);
  if (clean.title) clean.title = sanitizeResumeContent(clean.title);
  if (clean.summary) clean.summary = sanitizeResumeContent(clean.summary);
  
  if (clean.contact) {
    if (clean.contact.location) clean.contact.location = sanitizeResumeContent(clean.contact.location);
  }
  
  if (Array.isArray(clean.skills)) {
    clean.skills = clean.skills.map((s: any) => ({
      category: sanitizeResumeContent(s.category),
      skills: (s.skills || []).map((sk: string) => sanitizeResumeContent(sk))
    }));
  }
  
  if (Array.isArray(clean.experience)) {
    clean.experience = clean.experience.map((e: any) => ({
      ...e,
      company: sanitizeResumeContent(e.company),
      role: sanitizeResumeContent(e.role),
      location: sanitizeResumeContent(e.location),
      period: sanitizeResumeContent(e.period),
      bullets: (e.bullets || []).map((b: string) => sanitizeResumeContent(b))
    }));
  }
  
  if (Array.isArray(clean.education)) {
    clean.education = clean.education.map((e: any) => ({
      ...e,
      school: sanitizeResumeContent(e.school),
      degree: sanitizeResumeContent(e.degree),
      location: sanitizeResumeContent(e.location),
      period: sanitizeResumeContent(e.period)
    }));
  }

  if (Array.isArray(clean.certifications)) {
     clean.certifications = clean.certifications.map((c: string) => sanitizeResumeContent(c));
  }
  
  return clean;
>>>>>>> b0ef6bf (Update project with latest local changes)
};
