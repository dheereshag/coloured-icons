"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { SearchRemoveIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { IconModal } from "@/components/modal/Modal";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import type { Icon } from "@/interfaces";
import { IconCard } from "./IconCard";

export function IconList({ icons }: { icons: Icon[] }) {
  const [selectedIcon, setSelectedIcon] = useState<Icon | null>(null);
  // Separate from selectedIcon so the dialog stays mounted for its exit animation.
  const [open, setOpen] = useState(false);

  // The dialog has no trigger element, so remember the card to return focus to.
  const cardRef = useRef<HTMLButtonElement>(null);

  // Visited routes stay mounted but hidden (cacheComponents), so close the dialog when leaving.
  useLayoutEffect(() => () => setOpen(false), []);

  const handleSelect = (icon: Icon, card: HTMLButtonElement) => {
    cardRef.current = card;
    setSelectedIcon(icon);
    setOpen(true);
  };

  if (icons.length === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <HugeiconsIcon icon={SearchRemoveIcon} strokeWidth={2} />
          </EmptyMedia>
          <EmptyTitle>No icons found</EmptyTitle>
          <EmptyDescription>Try a different search term or category.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {icons.map((icon) => (
          // content-visibility skips layout/paint for off-screen cards in the 700+ icon grid
          <li
            key={icon.name}
            className="[contain-intrinsic-size:auto_5rem] [content-visibility:auto]"
          >
            <IconCard icon={icon} onSelect={handleSelect} />
          </li>
        ))}
      </ul>

      {selectedIcon ? (
        <IconModal
          icon={selectedIcon}
          open={open}
          onOpenChange={setOpen}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            cardRef.current?.focus({ preventScroll: true });
          }}
        />
      ) : null}
    </>
  );
}
