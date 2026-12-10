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
import { computeIconSize, ensureProtocol } from "@/lib/utils";

function UsageRow({ iconClass, size }: { iconClass: string; size: number }) {
  const snippet = `<i class="ci ci-${iconClass}"></i>`;

  return (
    <Item variant="muted" size="sm" className="flex-nowrap">
      <ItemMedia className="w-20">
        <HoverCard openDelay={150} closeDelay={0}>
          <HoverCardTrigger asChild>
            <span className="cursor-zoom-in">
              <i className={`ci ci-${iconClass} ci-${size}x`} aria-hidden />
            </span>
          </HoverCardTrigger>
          <HoverCardContent side="top" className="flex w-auto items-center justify-center p-8">
            <i className={`ci ci-${iconClass} ci-6x`} aria-hidden />
          </HoverCardContent>
        </HoverCard>
      </ItemMedia>
      <ItemContent className="min-w-0">
        <code className="font-mono text-xs break-all sm:text-sm">{snippet}</code>
      </ItemContent>
      <ItemActions>
        <CopyButton value={snippet} />
      </ItemActions>
    </Item>
  );
}

interface IconModalProps {
  icon: Icon;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function IconModal({ icon, open, onOpenChange }: IconModalProps) {
  const size = computeIconSize(icon);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90dvh] flex-col gap-0 p-0 sm:max-w-2xl">
        <DialogHeader className="flex-row items-center gap-6 p-6 pb-0 text-left sm:gap-8 sm:p-8 sm:pb-0">
          <div className="flex shrink-0 items-center justify-center rounded-2xl border bg-muted/50 p-6 sm:p-8">
            <i className={`ci ci-${icon.classes[0]} ci-4x`} aria-hidden />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <DialogTitle className="text-2xl tracking-tight">{icon.name}</DialogTitle>
            <DialogDescription asChild>
              <Link
                href={ensureProtocol(icon.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 truncate text-primary underline-offset-4 hover:underline"
              >
                {icon.url}
                <HugeiconsIcon icon={ArrowUpRight01Icon} strokeWidth={2} className="size-3.5" />
              </Link>
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="flex min-h-0 flex-col gap-1 px-6 pt-8 sm:px-8">
          <h3 className="text-base font-semibold">Usage</h3>
          <p className="text-sm text-muted-foreground">
            Paste one of these into your HTML or JSX to use this icon.
          </p>
        </div>

        <Separator className="mx-6 my-4 w-auto! sm:mx-8" />

        <ScrollArea className="min-h-0 flex-1 px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="flex flex-col gap-3">
            {icon.classes.map((iconClass) => (
              <UsageRow key={iconClass} iconClass={iconClass} size={size} />
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
