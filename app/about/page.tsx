import type { Metadata } from "next";
import Link from "next/link";
import { GithubIcon, Link01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { CopyButton } from "@/components/CopyButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { SITE } from "@/constants/site";
import {
  CI_CSS_URL_LATEST,
  CI_CSS_URL_VERSION,
  features,
  socialIcons,
  techIcons,
} from "@/constants/about";
import type { Icon } from "@/interfaces";

const title = "About";
const description =
  "Learn about Coloured Icons, a CDN-first icon library with simple <i> based usage and Font Awesome-like sizing.";

export const metadata: Metadata = {
  title,
  description,
  // Setting these replaces the layout's values, including the generated image.
  openGraph: {
    title: `${title} · ${SITE.name}`,
    description,
    url: "/about",
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
    images: "/opengraph-image",
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitter,
    creator: SITE.twitter,
    title: `${title} · ${SITE.name}`,
    description,
    images: "/opengraph-image",
  },
};

function CdnInclude({ id, label, url }: { id: string; label: string; url: string }) {
  const link = `<link rel="stylesheet" href="${url}" />`;

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <HugeiconsIcon icon={Link01Icon} strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupInput id={id} readOnly value={link} className="font-mono text-xs sm:text-sm" />
        <InputGroupAddon align="inline-end">
          <CopyButton value={link} label={`Copy ${label} tag`} size="icon-xs" />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

function IconCard({ icon }: { icon: Pick<Icon, "name" | "classes"> }) {
  return (
    <Card className="py-6">
      <CardContent className="flex flex-col items-center gap-3">
        <i className={`ci ci-${icon.classes[0]} ci-3x`} aria-hidden />
        <span className="text-sm font-medium text-muted-foreground">{icon.name}</span>
      </CardContent>
    </Card>
  );
}

function IconSection({
  title,
  icons,
}: {
  title: string;
  icons: Array<Pick<Icon, "name" | "classes">>;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-xl font-bold tracking-tight">{title}</h3>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {icons.map((icon) => (
          <IconCard key={icon.name} icon={icon} />
        ))}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-16 py-8 sm:py-14 lg:py-20">
      <div className="flex flex-col gap-8 text-center">
        <h1 className="mt-4 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-6xl sm:tracking-tighter">
          About Coloured Icons
        </h1>
        <p className="text-lg leading-8 text-pretty text-muted-foreground sm:text-xl/8">
          A carefully curated collection of beautiful, customizable icons for your next project
        </p>
      </div>

      <div className="flex flex-col gap-12">
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold tracking-tight">The Project</h2>
          <p className="text-muted-foreground">
            Coloured Icons is an open-source project designed to provide developers and designers
            with high-quality, customizable icons. Each icon is carefully crafted to maintain
            consistency while offering flexibility in color and style.
          </p>
        </section>

        <section className="flex flex-col gap-8">
          <h2 className="text-2xl font-semibold tracking-tight">Explore Our Icon Collection</h2>
          <div className="flex flex-col gap-6">
            <IconSection title="Tech Icons" icons={techIcons} />
            <IconSection title="Social Icons" icons={socialIcons} />
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold tracking-tight">Features</h2>
          <ul className="flex list-disc flex-col gap-4 pl-5 text-muted-foreground marker:text-primary">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section id="quick-start" className="flex scroll-mt-4 flex-col gap-6">
          <h2 className="text-2xl font-semibold tracking-tight">Quick Start</h2>
          <CdnInclude
            id="cdn-version"
            label="Include via CDN (pinned version)"
            url={CI_CSS_URL_VERSION}
          />
          <CdnInclude id="cdn-latest" label="Include via CDN (latest)" url={CI_CSS_URL_LATEST} />
        </section>

        <section className="flex flex-col items-start gap-6">
          <h2 className="text-2xl font-semibold tracking-tight">Join the Community</h2>
          <p className="text-muted-foreground">
            Coloured Icons is built with and for the developer community. We welcome contributions,
            suggestions, and feedback to make this project even better.
          </p>
          <Button asChild>
            <Link href={SITE.repoUrl} target="_blank" rel="noopener noreferrer">
              <HugeiconsIcon icon={GithubIcon} strokeWidth={2} data-icon="inline-start" />
              View on GitHub
            </Link>
          </Button>
        </section>
      </div>
    </main>
  );
}
