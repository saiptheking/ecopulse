import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { Button } from "../../client/components/ui/button";
import { BackgroundBoxes } from "../../components/velora/background-boxes";
import { AnimatedList } from "../../components/velora/animated-list";
import Logo from "../../client/static/logo.svg";
import { FeedPage } from "../../feed/FeedPage"
import { TextHoverEffect } from "../../components/velora/text-hover-effect";
import { MovingBorder } from "../../components/velora/moving-border";
import { AnimatedGradientText } from "../../components/velora/animated-gradient-text";
import { Typewriter } from "../../components/velora/typewriter";
import { RocketIcon } from "lucide-react";
import { AuroraBackground } from "../../components/velora/aurora-background";
import { DottedGlowBackground } from "../../components/velora/dotted-glow-background";
import { DotPattern } from "../../components/velora/grid-pattern";
import { ShimmerButton } from "../../components/velora/shimmer-button";
import openSaasBannerDark from "../../client/static/open-saas-banner-dark.svg"; // 🔥 swap: your screenshot
import openSaasBannerLight from "../../client/static/open-saas-banner-light.svg"; // 🔥 swap
import { BrowserMockup } from "../../components/velora/browser-mockup";
import { BorderBeam } from "../../components/velora/border-beam";
import { BlurFade } from "../../components/velora/blur-fade";
import { IphoneMockup } from "../../components/velora/iphone-mockup";
export function Hero() {
  return (
    <>
    
    <div className="isolate w-full pt-14 relative">
      <div className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 overflow-hidden border">
      <AuroraBackground intensity="subtle" />
                <DotPattern
                  aria-hidden
                  className="absolute inset-0 -z-10 size-full fill-foreground/10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
                />
        </div>
      {/* decorative gradient blobs (see functions at bottom of file) */}
      <TopGradient />
      <BottomGradient />
      
      <div className="relative md:p-24 z-10 pointer-events-none">
        <div className="grid lg:grid-cols-2 lg:gap-8 max-w-8xl mx-auto px-6 lg:px-8">
          <div className="lg:mb-18 mx-auto max-w-3xl text-left">
            <BlurFade delay={0.5}>
            <h1 className="text-foreground text-5xl font-bold sm:text-6xl">
              
              One Earth. 
              8 billion people.{" "}
              <AnimatedGradientText className="text-5xl font-bold sm:text-6xl">
                One goal.
              </AnimatedGradientText>
            </h1>
            </BlurFade>
            {/* SUBHEADLINE — swap for your one-sentence pitch */}
            <BlurFade delay={2}>
            <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg leading-8">
              EcoPulse gives you the power to change the world around you. Save the planet, one {" "}
              <AnimatedGradientText>
                <Typewriter words={["action at a time.", "challenge at a time.", "photo at a time.", "point at a time.", "badge at a time."]} />
              </AnimatedGradientText>
            </p>
            </BlurFade>
            <BlurFade delay={2.5}>
            <div className="mt-10 flex items-center gap-x-6">
              {/* PRIMARY CTA (filled) — the one you want clicked */}
          
                  <ShimmerButton className="pointer-events-auto">
                <WaspRouterLink to={routes.FeedRoute.to}>
                  Get Started <span aria-hidden="true">→</span>
                </WaspRouterLink>
              </ShimmerButton>
              
              <MovingBorder className="pointer-events-auto">
                <a href="https://saiprasadvalada.wixsite.com/ecopulse" target="_blank" rel="noopener noreferrer">
                  Learn More <span aria-hidden="true"></span>
                </a>
              </MovingBorder>
            </div>
            </BlurFade>
          </div>
          <BlurFade delay={3}>
          <div className="max-w-sm">
            <AnimatedList delay={1500}>
        {[
          "New challenge created",
          "New user added",
          "New submission sent",
          "Submission Approved",
          "5 kg CO2 Saved",
        ].map((title) => (
          <div
            key={title}
            className="flex items-center gap-3 rounded-xl border bg-card p-3 text-sm shadow-sm"
          >
            <span className="flex size-8 items-center justify-center rounded-lg text-primary">
            <img src={Logo}/>
            </span>
            {title}
          </div>
        ))}
      </AnimatedList>
          </div>
          </BlurFade>
        </div>
        <BlurFade delay={3.5}>
        <div className="relative border rounded-2xl lg:mb-30">
            <BrowserMockup url="ecopulse.dev" className="w-full">
            <FeedPage/> 
            </BrowserMockup>
            <BorderBeam size={200} duration={30}/>
            </div>
            </BlurFade>
        <div className="flex justify-between lg:gap-8 max-w-8xl mx-auto px-6 lg:px-8">
          <div>
          <BlurFade delay={1}>
          <h2 className="text-foreground text-3xl font-bold sm:text-5xl max-w-xl">
            Available on desktop and {" "}
            <AnimatedGradientText className="text-3xl font-bold sm:text-5xl">
                mobile.
              </AnimatedGradientText>

          </h2>
          </BlurFade>
          <BlurFade delay={1.25}>
          <p className="text-muted-foreground mx-auto mt-6 text-left text-lg leading-8">
            One interface. Thousands of users, all across different platforms.
          </p>
          </BlurFade>
          </div>
          <BlurFade delay={1.5}>
          <IphoneMockup className="max-w-xl pointer-events-auto">
            <iframe src="https://ecopulse-mobile.vercel.app/feed" className="w-full max-w-xl h-full"></iframe>
            </IphoneMockup>
          </BlurFade>
        </div>
      </div>
      
    </div>
    </>
  );
}

// ── DECORATION ONLY: blurred colorful shapes behind the hero ───────────────
// -z-10 pushes them behind the text; opacity-10 keeps them subtle;
// clipPath crops the div into a star/ellipse shape. No logic, just looks.
function TopGradient() {
  return (
    <div
      className="absolute right-0 top-0 -z-10 w-full transform-gpu overflow-hidden blur-3xl sm:top-0"
      aria-hidden="true" // screen readers: this is decoration, ignore me
    >
      <div
        className="aspect-1020/880 w-280 bg-linear-to-tr flex-none from-amber-400 to-purple-300 opacity-10 sm:right-1/4 sm:translate-x-1/2 dark:hidden"
        style={{
          clipPath:
            "polygon(80% 20%, 90% 55%, 50% 100%, 70% 30%, 20% 50%, 50% 0)",
        }}
      />
    </div>
  );
}

function BottomGradient() {
  return (
    <div
      className="absolute inset-x-0 top-[calc(100%-40rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-65rem)]"
      aria-hidden="true"
    >
      <div
        className="aspect-1020/880 w-360 bg-linear-to-br relative from-amber-400 to-purple-300 opacity-10 sm:-left-3/4 sm:translate-x-1/4 dark:hidden"
        style={{
          clipPath: "ellipse(80% 30% at 80% 50%)",
        }}
      />
    </div>
  );
}