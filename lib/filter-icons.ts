import type { Icon } from "@/interfaces";

export const ALL_CATEGORY = "All";

export function sortIconsByName(icons: Icon[]): Icon[] {
  return icons.toSorted((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
}

/** Lowercase and drop spaces, dots and hyphens, so "Next.js" matches "nextjs". */
const normalize = (text: string) => text.toLowerCase().replace(/[\s.-]/g, "");

/**
 * Filter icons by a free-text search (name, url, category, class names and aliases) and a
 * category name, in a single pass.
 */
export function filterIcons(icons: Icon[], search: string, category: string): Icon[] {
  const query = normalize(search);
  const categoryName = category.toLowerCase();
  const allCategories = category === ALL_CATEGORY;

  if (!query && allCategories) return icons;

  return icons.filter((icon) => {
    if (!allCategories && icon.category.toLowerCase() !== categoryName) return false;
    if (!query) return true;
    return [
      icon.name,
      icon.url ?? "",
      icon.category,
      ...icon.classes,
      ...(icon.aliases ?? []),
    ].some((text) => normalize(text).includes(query));
  });
}
