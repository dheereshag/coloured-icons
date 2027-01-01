"use client";

import { useDeferredValue } from "react";
import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { SearchBox } from "@/components/search/SearchBox";
import categories from "@/constants/categories";
import icons from "@/constants/icons";
import { isDevelopmentMode, limitIconsInDev } from "@/lib/dev-utils";
import { ALL_CATEGORY, filterIcons, sortIconsByName } from "@/lib/filter-icons";
import { SEARCH_SECTION_ID } from "@/lib/focus-search";
import { CategoryList } from "./CategoryList";
import { CategorySelect } from "./CategorySelect";
import { DevModeBanner } from "./DevModeBanner";
import { IconList } from "./IconList";

// Computed once per page load instead of on every render or keystroke.
const browsableIcons = sortIconsByName(isDevelopmentMode() ? limitIconsInDev(icons) : icons);

// Kept in the URL (?q=react&category=Technology) so a filtered list can be shared.
const filterParsers = {
  q: parseAsString.withDefault(""),
  category: parseAsStringLiteral(categories.map(({ name }) => name)).withDefault(ALL_CATEGORY),
};

export function IconBrowser() {
  const [{ q, category }, setFilters] = useQueryStates(filterParsers);

  return (
    <IconBrowserView
      search={q}
      onSearchChange={(q) => setFilters({ q })}
      category={category}
      onCategoryChange={(category) => setFilters({ category })}
    />
  );
}

export function IconBrowserFallback() {
  return (
    <IconBrowserView
      search=""
      onSearchChange={() => {}}
      category={ALL_CATEGORY}
      onCategoryChange={() => {}}
    />
  );
}

interface IconBrowserViewProps {
  search: string;
  onSearchChange: (search: string) => void;
  category: string;
  onCategoryChange: (category: string) => void;
}

function IconBrowserView({
  search,
  onSearchChange,
  category,
  onCategoryChange,
}: IconBrowserViewProps) {
  // Keeps typing and category switches responsive: the grid re-renders at lower priority.
  const deferredSearch = useDeferredValue(search);
  const deferredCategory = useDeferredValue(category);
  const visibleIcons = filterIcons(browsableIcons, deferredSearch, deferredCategory);

  return (
    <section className="mx-auto mt-4 max-w-7xl">
      <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center lg:gap-0">
        <h2 className="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
          All icons
        </h2>
        <div id={SEARCH_SECTION_ID} className="scroll-mt-4 lg:w-5/12">
          <SearchBox value={search} onValueChange={onSearchChange} />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <DevModeBanner />
        <div className="flex flex-col gap-6 lg:flex-row">
          <CategoryList categories={categories} value={category} onValueChange={onCategoryChange} />
          <CategorySelect
            categories={categories}
            value={category}
            onValueChange={onCategoryChange}
          />
          <div className="flex-1">
            <p role="status" className="sr-only">
              {visibleIcons.length === 1 ? "1 icon" : `${visibleIcons.length} icons`} found
            </p>
            <IconList icons={visibleIcons} />
          </div>
        </div>
      </div>
    </section>
  );
}
