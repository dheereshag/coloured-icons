"use client";

import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import useCopy from "@/hooks/useCopy";
import { cn } from "@/lib/utils";

interface CopyButtonProps extends Omit<React.ComponentProps<typeof Button>, "value" | "onClick"> {
  value: string;
}

export function CopyButton({
  value,
  variant = "ghost",
  size = "icon-sm",
  className,
  ...props
}: CopyButtonProps) {
  const { copied, handleCopy } = useCopy();

  return (
    <Button
      variant={variant}
      size={size}
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      onClick={() => handleCopy(value)}
      className={cn("active:scale-95 motion-reduce:active:scale-100", className)}
      {...props}
    >
      <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} strokeWidth={2} />
    </Button>
  );
}
