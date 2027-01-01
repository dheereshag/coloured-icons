import type { Metadata } from "next";
import { Suspense } from "react";
import { IconBrowser, IconBrowserFallback } from "@/components/filter/IconBrowser";
import { Hero } from "@/components/home/Hero";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="relative isolate mb-10">
      <Hero />
      {/* Reading the URL opts out of prerendering, so prerender the unfiltered list instead. */}
      <Suspense fallback={<IconBrowserFallback />}>
        <IconBrowser />
      </Suspense>
    </main>
  );
}
