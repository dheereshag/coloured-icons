import { BookOpen01Icon, Home01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export interface MenuItem {
  href: string;
  label: string;
  icon: IconSvgElement;
  external?: boolean;
}

export const menuItems: MenuItem[] = [
  { href: "/", label: "Home", icon: Home01Icon },
  { href: "/about", label: "About", icon: InformationCircleIcon },
  {
    href: "https://github.com/dheereshag/coloured-icons/blob/master/README.md",
    label: "Docs",
    icon: BookOpen01Icon,
    external: true,
  },
];
