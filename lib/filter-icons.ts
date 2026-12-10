import type { Icon } from "@/interfaces";

export const ALL_CATEGORY = "All";

export function sortIconsByName(icons: Icon[]): Icon[] {
  return icons.toSorted((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
}

/**
 * Filter icons by a free-text search (name, url, category, class names) and a category name,
 * in a single pass.
 */
export function filterIcons(icons: Icon[], search: string, category: string): Icon[] {
  const query = search.trim().toLowerCase();
  const categoryName = category.toLowerCase();
  const allCategories = category === ALL_CATEGORY;

  if (!query && allCategories) return icons;

  return icons.filter((icon) => {
    if (!allCategories && icon.category.toLowerCase() !== categoryName) return false;
    if (!query) return true;
    return (
      icon.name.toLowerCase().includes(query) ||
      icon.url.toLowerCase().includes(query) ||
      icon.category.toLowerCase().includes(query) ||
      icon.classes.some((cls) => cls.toLowerCase().includes(query))
    );
  });
}
