import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import categories from "@/constants/categories";
import icons from "@/constants/icons";
import { filterIcons } from "@/lib/filter-icons";

const appDir = path.resolve(import.meta.dirname, "../../app");
const css = fs.readFileSync(path.join(appDir, "logos.css"), "utf8");

const fileByClass = new Map<string, string>();
const duplicates: string[] = [];
for (const [, selectors, url] of css.matchAll(/([^{}]+)\{\s*content: url\("([^"]+)"\);\s*\}/g)) {
  for (const selector of selectors.split(",").map((s) => s.trim())) {
    if (fileByClass.has(selector)) duplicates.push(selector);
    fileByClass.set(selector, url);
  }
}

describe("generated icon data", () => {
  it("defines every class once, pointing at a file that exists", () => {
    expect(duplicates).toEqual([]);
    const missing = [...new Set(fileByClass.values())].filter(
      (url) => !fs.existsSync(path.join(appDir, url)),
    );
    expect(missing).toEqual([]);
  });

  it("has a CSS rule for every class and alias in the catalogue", () => {
    const names = icons.flatMap((icon) => [...icon.classes, ...(icon.aliases ?? [])]);
    expect(names.filter((name) => !fileByClass.has(`.ci-${name}`))).toEqual([]);
  });

  it("keeps misspelled class names that were already published", () => {
    for (const name of ["clerk--darkhorizontal", "erlang-2vertical", "mongo-mongodb2"]) {
      expect(fileByClass.has(`.ci-${name}`)).toBe(true);
    }
  });

  it("only uses categories the site can filter by, and unique names", () => {
    const known = categories.map((category) => category.name.toLowerCase());
    expect(icons.filter((icon) => !known.includes(icon.category))).toEqual([]);
    expect(new Set(icons.map((icon) => icon.name)).size).toBe(icons.length);
  });

  it.each([
    ["next.js", "nextjs"],
    ["visual studio code", "vscode"],
    ["polar bear", "polar-bear"],
    ["openai", "chatgpt"],
  ])("finds %s", (search, iconClass) => {
    expect(filterIcons(icons, search, "All").map((icon) => icon.classes[0])).toContain(iconClass);
  });
});
