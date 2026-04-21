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
 * Simple formatted date helper
 */
export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric'
  }).format(date);
};
