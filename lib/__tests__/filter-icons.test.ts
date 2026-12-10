import { filterIcons, sortIconsByName } from "@/lib/filter-icons";
import type { Icon } from "@/interfaces";
import { describe, expect, it } from "vitest";

const icons: Icon[] = [
  { name: "React", category: "technology", classes: ["react", "react-wordmark"], url: "react.dev" },
  { name: "Bear", category: "animals", classes: ["bear"], url: "bear.com" },
  { name: "adidas", category: "clothing and apparel", classes: ["adidas"], url: "adidas.com" },
];

describe("sortIconsByName", () => {
  it("sorts case-insensitively without mutating the input", () => {
    const sorted = sortIconsByName(icons);
    expect(sorted.map((i) => i.name)).toEqual(["adidas", "Bear", "React"]);
    expect(icons[0].name).toBe("React");
  });
});

describe("filterIcons", () => {
  it("returns every icon for an empty search in the All category", () => {
    expect(filterIcons(icons, "", "All")).toEqual(icons);
  });

  it("matches name, url, category and class names case-insensitively", () => {
    expect(filterIcons(icons, "REACT", "All").map((i) => i.name)).toEqual(["React"]);
    expect(filterIcons(icons, "bear.com", "All").map((i) => i.name)).toEqual(["Bear"]);
    expect(filterIcons(icons, "apparel", "All").map((i) => i.name)).toEqual(["adidas"]);
    expect(filterIcons(icons, "wordmark", "All").map((i) => i.name)).toEqual(["React"]);
  });

  it("ignores surrounding whitespace in the search", () => {
    expect(filterIcons(icons, "  bear ", "All").map((i) => i.name)).toEqual(["Bear"]);
  });

  it("filters by category name case-insensitively", () => {
    expect(filterIcons(icons, "", "Animals").map((i) => i.name)).toEqual(["Bear"]);
  });

  it("combines search and category", () => {
    expect(filterIcons(icons, "react", "Animals")).toEqual([]);
  });
});
