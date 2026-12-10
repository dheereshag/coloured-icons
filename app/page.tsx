import type { Metadata } from "next";
import { IconBrowser } from "@/components/filter/IconBrowser";
import { Hero } from "@/components/home/Hero";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: SITE.name,
  description: SITE.description,
};

export default function Home() {
  return (
    <div className="relative isolate mb-10">
      <Hero />
      <IconBrowser />
    </div>
  );
}
