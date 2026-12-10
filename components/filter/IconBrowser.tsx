"use client";

import { useDeferredValue, useState } from "react";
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

export function IconBrowser() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORY);
  // Keeps typing responsive: the grid re-renders with the deferred value at lower priority.
  const deferredSearch = useDeferredValue(search);
  const visibleIcons = filterIcons(browsableIcons, deferredSearch, category);

  return (
    <section className="mx-auto mt-4 max-w-7xl">
      <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center lg:gap-0">
        <h2
          id="popular-icons"
          className="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl"
        >
          Most Popular
        </h2>
        <div id={SEARCH_SECTION_ID} className="scroll-mt-24 lg:w-5/12">
          <SearchBox value={search} onValueChange={setSearch} />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <DevModeBanner />
        <div className="flex flex-col gap-6 lg:flex-row">
          <CategoryList categories={categories} value={category} onValueChange={setCategory} />
          <CategorySelect categories={categories} value={category} onValueChange={setCategory} />
          <div className="flex-1">
            <IconList icons={visibleIcons} />
          </div>
        </div>
      </div>
    </section>
  );
}
