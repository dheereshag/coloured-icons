import Link from "next/link";
import { StarIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { heroSubheading } from "@/constants/home";
import { SITE } from "@/constants/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl py-10 text-center sm:py-16 lg:py-24">
      <h1 className="mt-4 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-6xl sm:tracking-tighter">
        Zero downloads. Zero build steps.
        <br />
        <span className="bg-linear-to-r from-primary to-gradient-end bg-clip-text text-transparent">
          Just pure CDN magic.
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
        {heroSubheading}
      </p>
      <Button asChild variant="outline" className="mt-6 rounded-full">
        <Link href={SITE.repoUrl} target="_blank" rel="noopener noreferrer">
          <HugeiconsIcon icon={StarIcon} strokeWidth={2} data-icon="inline-start" />
          Star us on GitHub
        </Link>
      </Button>
    </section>
  );
}
