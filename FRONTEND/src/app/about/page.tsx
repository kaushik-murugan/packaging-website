import type { Metadata } from "next";
import { PAGE_TITLES } from "@/lib/constants/content";
import { AboutStory } from "@/components/about/AboutStory";

export const metadata: Metadata = {
  title: PAGE_TITLES.about,
  description:
    "Discover UNIQ PRINTERS — precision offset printing, UV printing, and custom packaging & box manufacturing from ink to unboxing.",
};

export default function AboutPage() {
  return <AboutStory />;
}
