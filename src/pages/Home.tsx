
import { memo } from "react";
import { Ticker } from "@/components/Ticker";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Separator } from "@/components/ui/separator";

// Updated ticker items with robotic style text - memoized for performance
const tickerItems = [
  "SYSTEM.INIT: PORTFOLIO.LAUNCH",
  "ROLE: FRONTEND_DEVELOPER && UI_DESIGNER",
  "STATUS: AVAILABLE_FOR_COLLABORATION",
  "COMMAND: BUILD_AMAZING_PROJECTS",
  "PROCESSING: LATEST_TECH_STACK",
];

const Home = memo(function Home() {
  return (
    <>
      {/* Background gradient overlay - only for home page with reduced opacity */}
      <div className="fixed top-0 left-0 w-full h-full z-[-1] bg-gradient-to-br from-background via-background/95 to-background/90"></div>
      
      <Ticker items={tickerItems} />
      <main className="relative content-wrapper">
        <Hero />
        <div className="container mx-auto px-4 py-10 md:py-16">
          <Separator className="bg-border/50 dark:bg-border/30 h-[2px]" />
        </div>
        <AboutPreview />
        <div className="container mx-auto px-4 py-10 md:py-16">
          <Separator className="bg-border/50 dark:bg-border/30 h-[2px]" />
        </div>
        <BlogPreview />
      </main>
      <ScrollReveal />
    </>
  );
});

export default Home;
