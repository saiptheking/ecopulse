import { ExamplesCarousel } from "./components/ExamplesCarousel";
import { FAQ } from "./components/FAQ";
import { FeaturesGrid } from "./components/FeaturesGrid";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { SchemaMarkup } from "./components/SchemaMarkup";
import { Testimonials } from "./components/Testimonials";
import { AuroraBackground } from "../components/velora/aurora-background";
import { DottedGlowBackground } from "../components/velora/dotted-glow-background";
import { DotPattern } from "../components/velora/grid-pattern";
import {
  examples, // data, from contentSections.tsx ↓
  faqs,
  features,
  footerNavigation,
  testimonials,
} from "./contentSections";
import { AIReady } from "./ExampleHighlightedFeature";

export function LandingPage() {
  return (
    <div className="text-foreground">
      
      {/* invisible SEO block (JSON-LD) — bots love it, users don't see it */}
      <SchemaMarkup />
      <main className="isolate">
        
        <Hero />
      </main>
      <Footer footerNavigation={footerNavigation} />
    </div>
  );
}