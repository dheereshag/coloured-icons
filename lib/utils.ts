export { cn } from "cn";

/**
 * Ensure a URL string has a protocol. Defaults to https.
 * Examples:
 *  - example.com -> https://example.com
 *  - http://example.com -> http://example.com
 */
export function ensureProtocol(url: string, protocol: "https" | "http" = "https"): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${protocol}://${trimmed}`;
}

// Compute a good display size for an icon class based on its layout and category
export const computeIconSize = (iconClass: string, category: string): number => {
  if (iconClass.includes("horizontal") || iconClass.includes("wordmark")) return 5;
  if (iconClass.includes("vertical")) return 4;
  if (category.toLowerCase() === "animals") return 3;
  return 2;
};
