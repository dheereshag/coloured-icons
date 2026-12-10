import Link from "next/link";
import { pacifico } from "@/lib/fonts";
import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: Omit<React.ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      href="/"
      className={cn(
        pacifico.className,
        "rounded-sm text-2xl whitespace-nowrap transition-colors outline-none select-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    >
      Coloured Icons
    </Link>
  );
}
