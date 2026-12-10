"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { menuItems } from "@/constants/nav";

// Same look as shadcn's SidebarMenuButton, without needing a SidebarProvider.
const menuButtonClass =
  "flex h-11 w-full items-center gap-3 rounded-md px-3 text-sm font-medium outline-none transition-[color,background-color,scale] hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100 data-[active=true]:bg-accent data-[active=true]:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="size-11 md:hidden">
          <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 gap-0">
        <SheetHeader className="h-14 justify-center border-b">
          <SheetTitle asChild>
            <Logo className="w-fit" onClick={close} />
          </SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Main navigation" className="p-2">
          <ul className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className={menuButtonClass}
                  >
                    <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                    {item.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      strokeWidth={2}
                      className="ml-auto text-muted-foreground"
                    />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    onClick={close}
                    data-active={pathname === item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={menuButtonClass}
                  >
                    <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
