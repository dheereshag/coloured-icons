import type { Icon } from "@/interfaces";

/** Keep the first `limit` icons of each category, to speed up local development. */
const limitIconsInDev = (icons: Icon[], limit = 10): Icon[] => {
  const iconsByCategory = icons.reduce<Record<string, Icon[]>>((acc, icon) => {
    const category = icon.category.toLowerCase();
    (acc[category] ??= []).push(icon);
    return acc;
  }, {});

  const limitedIcons = Object.entries(iconsByCategory).flatMap(([category, categoryIcons]) => {
    const limited = categoryIcons.slice(0, limit);
    // helpful debug when developing locally
    console.debug(`${category}: ${limited.length}/${categoryIcons.length} icons`);
    return limited;
  });

  console.debug(`Total icons: ${limitedIcons.length}/${icons.length}`);
  return limitedIcons;
};

const isDevelopmentMode = (): boolean => process.env.NODE_ENV === "development";

export { isDevelopmentMode, limitIconsInDev };
