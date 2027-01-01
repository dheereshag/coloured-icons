"use client";

import { Cancel01Icon, Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import useCopy from "@/hooks/useCopy";
import { cn } from "@/lib/utils";

interface CopyButtonProps extends Omit<
  React.ComponentProps<typeof Button>,
  "value" | "onClick" | "asChild" | "children"
> {
  value: string;
  /** Accessible name, so several copy buttons on a page can be told apart. */
  label: string;
}

const statusIcon = { idle: Copy01Icon, copied: Tick02Icon, failed: Cancel01Icon };
const statusMessage = { idle: "", copied: "Copied to clipboard", failed: "Copy failed" };

export function CopyButton({
  value,
  label,
  variant = "ghost",
  size = "icon-sm",
  className,
  ...props
}: CopyButtonProps) {
  const { status, handleCopy } = useCopy();

  return (
    <>
      <Button
        variant={variant}
        size={size}
        aria-label={label}
        onClick={() => handleCopy(value)}
        className={cn(
          "active:scale-95 motion-reduce:active:scale-100",
          status === "failed" && "text-destructive",
          className,
        )}
        {...props}
      >
        <HugeiconsIcon icon={statusIcon[status]} strokeWidth={2} />
      </Button>
      <span role="status" className="sr-only">
        {statusMessage[status]}
      </span>
    </>
  );
}
