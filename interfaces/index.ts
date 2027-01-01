import type { IconSvgElement } from "@hugeicons/react";

export interface Icon {
  name: string;
  category: string;
  classes: string[];
  aliases?: string[];
  url?: string;
}

export interface Category {
  name: string;
  icon: IconSvgElement;
}
