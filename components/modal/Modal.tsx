"use client";

import Link from "next/link";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { CopyButton } from "@/components/CopyButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Item, ItemActions, ItemContent, ItemMedia } from "@/components/ui/item";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { Icon } from "@/interfaces";
import { cn, computeIconSize, ensureProtocol } from "@/lib/utils";

function UsageRow({ iconClass, category }: { iconClass: string; category: string }) {
  const snippet = `<i class="ci ci-${iconClass}"></i>`;
  const size = computeIconSize(iconClass, category);
  // Light variants are made for dark backgrounds; many are white and invisible on a light one.
  const previewClass = iconClass.endsWith("-light") && "bg-neutral-900";

  return (
    <Item variant="muted" size="sm" className="flex-nowrap">
      <ItemMedia className="w-24">
        <HoverCard openDelay={150} closeDelay={0}>
          <HoverCardTrigger asChild>
            <span className={cn("cursor-zoom-in rounded-md p-2", previewClass)}>
              <i className={`ci ci-${iconClass} ci-${size}x`} aria-hidden />
            </span>
          </HoverCardTrigger>
          <HoverCardContent
            side="top"
            className={cn("flex w-auto items-center justify-center p-8", previewClass)}
          >
            <i className={`ci ci-${iconClass} ci-6x`} aria-hidden />
          </HoverCardContent>
        </HoverCard>
      </ItemMedia>
      <ItemContent className="min-w-0">
        <code className="font-mono text-xs break-all sm:text-sm">{snippet}</code>
      </ItemContent>
      <ItemActions>
        <CopyButton value={snippet} label={`Copy ${iconClass} snippet`} />
      </ItemActions>
    </Item>
  );
}

interface IconModalProps extends Pick<
  React.ComponentProps<typeof DialogContent>,
  "onCloseAutoFocus"
> {
  icon: Icon;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function IconModal({ icon, open, onOpenChange, onCloseAutoFocus }: IconModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onCloseAutoFocus={onCloseAutoFocus}
        className="flex max-h-[90dvh] flex-col gap-0 p-0 sm:max-w-2xl"
      >
        <DialogHeader className="flex-row items-center gap-6 p-6 pb-0 text-left sm:gap-8 sm:p-8 sm:pb-0">
          <div className="flex shrink-0 items-center justify-center rounded-2xl border bg-muted/50 p-6 sm:p-8">
            <i className={`ci ci-${icon.classes[0]} ci-4x`} aria-hidden />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <DialogTitle className="text-2xl tracking-tight">{icon.name}</DialogTitle>
            {icon.url ? (
              <DialogDescription asChild>
                <Link
                  href={ensureProtocol(icon.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <span className="truncate">{icon.url}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    strokeWidth={2}
                    className="size-3.5 shrink-0"
                  />
                </Link>
              </DialogDescription>
            ) : (
              <DialogDescription className="sr-only">Icon variants and usage</DialogDescription>
            )}
          </div>
        </DialogHeader>

        <div className="flex shrink-0 flex-col gap-1 px-6 pt-8 sm:px-8">
          <h3 className="text-base font-semibold">Usage</h3>
          <p className="text-sm text-muted-foreground">
            Paste one of these into your HTML (in JSX, use <code>className</code>). It needs the
            stylesheet from{" "}
            <Link href="/about#quick-start" className="text-primary underline underline-offset-4">
              Quick Start
            </Link>
            .
          </p>
        </div>

        <Separator className="mx-6 my-4 w-auto! sm:mx-8" />

        <ScrollArea className="flex min-h-0 flex-1 flex-col px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="flex flex-col gap-3">
            {icon.classes.map((iconClass) => (
              <UsageRow key={iconClass} iconClass={iconClass} category={icon.category} />
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
