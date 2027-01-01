import fs from "fs";
import path from "path";
import { execSync } from "child_process";
// Use relative imports for Node execution (alias @ isn't available outside Next/TS tooling)
import legacyClasses from "../constants/legacyClasses.js";
import logoAliases from "../constants/logoAliases.js";
import logoMeta from "../constants/logoMeta.js";

const root = path.join(import.meta.dirname, "..");
const logosPath = path.join(root, "public", "logos");
const cssPath = path.join(root, "app", "logos.css");
const iconsPath = path.join(root, "constants", "icons.ts");

const listFolders = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

/** Map each base name in a logo folder to its dark and light files. */
const readVariants = (category, folder) => {
  const variants = {};
  for (const file of fs.readdirSync(path.join(logosPath, category, folder))) {
    if (file === ".DS_Store") continue;
    const name = path
      .parse(file)
      .name.replace("-stacked", "-vertical")
      .replace("-inline", "-horizontal");
    const base = name.replace(/-light$/, "");
    const prefixed = base.startsWith(folder) ? base : `${folder}-${base}`;
    (variants[prefixed] ??= {})[base === name ? "dark" : "light"] = file;
  }
  return variants;
};

/** Every class name for a base: layout synonyms, then aliases of each. */
const expandNames = (base, folder, hasBaseLogo) => {
  const names = [
    base,
    base.replace("-vertical", "-stacked"),
    base.replace("-horizontal", "-inline"),
  ];
  // Logos that only have a wordmark use it as the default icon too.
  if (!hasBaseLogo && base === `${folder}-wordmark`) names.push(folder);
  const aliases = logoAliases[folder] ?? [];
  return [
    ...names,
    ...aliases.flatMap((alias) => names.map((name) => alias + name.slice(folder.length))),
  ];
};

const rules = [];
const icons = [];
const folders = new Set();

for (const category of listFolders(logosPath)) {
  for (const folder of listFolders(path.join(logosPath, category))) {
    folders.add(folder);
    const variants = readVariants(category, folder);
    const classes = [];

    for (const [base, { dark, light }] of Object.entries(variants)) {
      const names = expandNames(base, folder, folder in variants);
      const addRule = (file, mainClass, suffixes) => {
        const selectors = names.flatMap((name) => suffixes.map((suffix) => `.ci-${name}${suffix}`));
        for (const name of legacyClasses[mainClass] ?? []) {
          selectors.push(`.ci-${name}`, `.ci-${name}-dark`, `.ci-${name}-light`);
        }
        rules.push({
          url: `../public/logos/${category}/${folder}/${file}`,
          selectors: [...new Set(selectors)].sort(),
        });
      };

      if (dark) {
        // Without a light file, the -light class falls back to the dark one.
        addRule(dark, base, light ? ["", "-dark"] : ["", "-dark", "-light"]);
        classes.push(base);
      }
      if (light) {
        addRule(light, `${base}-light`, ["-light"]);
        classes.push(`${base}-light`);
      }
    }

    const meta = logoMeta[folder];
    const words = folder.replaceAll("-", " ").toLowerCase();
    icons.push({
      name: meta?.displayName ?? words.charAt(0).toUpperCase() + words.slice(1),
      category,
      classes: classes.sort(),
      aliases: logoAliases[folder],
      url: meta?.url,
    });
  }
}

const unknown = Object.keys({ ...logoAliases, ...logoMeta }).filter((key) => !folders.has(key));
if (unknown.length > 0) {
  throw new Error(`logoAliases/logoMeta keys without a logo folder: ${unknown.join(", ")}`);
}

// Sorted by URL so regenerating produces stable diffs.
rules.sort((a, b) => (a.url < b.url ? -1 : 1));
const css = rules.map(
  ({ url, selectors }) => `${selectors.join(",\n")} {\n  content: url("${url}");\n}\n`,
);

fs.writeFileSync(cssPath, css.join("\n"));
fs.writeFileSync(
  iconsPath,
  `import type { Icon } from "@/interfaces";\n\nconst icons: Icon[] = ${JSON.stringify(icons, null, 2)};\nexport default icons;\n`,
);

try {
  execSync(`npx oxfmt "${cssPath}" "${iconsPath}"`, { stdio: "ignore" });
} catch (error) {
  console.warn("Could not format generated files with oxfmt:", error);
}
