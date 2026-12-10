"use client";

import Link from "next/link";
import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { focusSearch, requestSearchFocus } from "@/lib/focus-search";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const handleSearchClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // On the home page, jump to the search box; elsewhere, navigate home and focus it on arrival.
    if (focusSearch()) e.preventDefault();
    else requestSearchFocus();
  };

  return (
    <nav className="relative flex h-16 items-center justify-between gap-4" aria-label="Global">
      <div className="flex items-center gap-2 md:gap-4">
        <MobileMenu />
        <Logo className="lg:text-3xl" />
      </div>

      <DesktopMenu />

      <Button
        asChild
        variant="ghost"
        size="icon"
        className="size-11 active:scale-95 motion-reduce:active:scale-100 md:size-9"
      >
        <Link href="/" onClick={handleSearchClick}>
          <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
          <span className="sr-only">Search icons</span>
        </Link>
      </Button>
    </nav>
  );
}
