import { createFileRoute } from "@tanstack/react-router";
import { Hero, Stats } from "../features/home/hero";
import { PackageSection } from "../features/home/package-section";
import {
  Contact,
  Features,
  ForWhom,
  Guides,
  JobsAndTravel,
  KidsCourse,
  Levels,
  Questions,
  Voices,
} from "../features/home/sections";
import { Tour } from "../features/home/tour";
import { Welcome } from "../features/home/welcome";
import { usePageReady } from "../lib/page-ready";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  usePageReady();
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <Tour />
      <Levels />
      <KidsCourse />
      <ForWhom />
      <PackageSection />
      <JobsAndTravel />
      <Voices />
      <Questions />
      <Guides />
      <Contact />
      <Welcome />
    </>
  );
}
