export const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
export const MAX_RESUME_CHARS = 30000;

export const DEFAULT_BULLET_SETS = [
  { id: "1", label: "Set 1", content: "", refined: [] },
  { id: "2", label: "Set 2", content: "", refined: [] },
  { id: "3", label: "Set 3", content: "", refined: [] }
];

export const RESUME_STORAGE_KEY = "resume_bullet_sets";
export const PROVIDER_KEYS_STORAGE_KEY = "provider_keys";
export const ACTIVE_PROVIDER_STORAGE_KEY = "active_provider";
export const PROVIDER_COOLDOWNS_STORAGE_KEY = "provider_cooldowns";
