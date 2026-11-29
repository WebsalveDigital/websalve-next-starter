"use client";

import React, { useState } from "react";
import { Smartphone, Monitor, Sparkles, Layers, Box, CheckCircle2, ArrowRight } from "lucide-react";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Magic UI (change path to @/components/ui/... if shadcn CLI placed them there)
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ShimmerButton } from "@/components/ui/shimmer-button";

// Aceternity UI
import { AuroraBackground } from "@/components/ui/aurora-background";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { ScrollVideoHero } from "@/components/sandbox/scroll-video-hero";

export default function WebsalveSandboxPage() {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Sticky Top Sandbox Control Bar */}
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 font-bold text-emerald-400">
              W
            </span>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-white">
                Websalve UI Component Sandbox
              </h1>
              <p className="text-xs text-zinc-400">
                Next.js • Tailwind • shadcn/ui • Magic UI • Aceternity UI
              </p>
            </div>
          </div>

          {/* Desktop / Mobile Viewport Toggle */}
          <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
            <button
              onClick={() => setViewport("desktop")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                viewport === "desktop"
                  ? "bg-zinc-800 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Desktop
            </button>
            <button
              onClick={() => setViewport("mobile")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                viewport === "mobile"
                  ? "bg-emerald-500/20 text-emerald-300 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile (390px)
            </button>
          </div>
        </div>
      </header>

      {/* Main Sandbox Preview Frame */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div
          className={`mx-auto transition-all duration-300 ${
            viewport === "mobile"
              ? "max-w-[390px] rounded-[2.5rem] border-[6px] border-zinc-800 bg-zinc-900 p-4 shadow-2xl"
              : "w-full"
          }`}
        >
          <Tabs defaultValue="magicui" className="w-full">
            <TabsList className="mb-6 grid w-full grid-cols-3 bg-zinc-900">
              <TabsTrigger value="magicui" className="gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                Magic UI
              </TabsTrigger>
              <TabsTrigger value="aceternity" className="gap-2">
                <Layers className="h-4 w-4 text-cyan-400" />
                Aceternity UI
              </TabsTrigger>
              <TabsTrigger value="shadcn" className="gap-2">
                <Box className="h-4 w-4 text-emerald-400" />
                shadcn/ui
              </TabsTrigger>
            </TabsList>

            {/* ================= TAB 1: MAGIC UI ================= */}
            <TabsContent value="magicui" className="space-y-6">
              <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-center">
                <AnimatedGridPattern
                  numSquares={28}
                  maxOpacity={0.2}
                  duration={3}
                  className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(450px_circle_at_center,white,transparent)]"
                />

                <Badge variant="outline" className="relative z-10 mb-4 border-amber-500/30 bg-amber-500/10 text-amber-300">
                  Magic UI • Hero & Guide Proof
                </Badge>

                <h2 className="relative z-10 max-w-xl text-2xl font-bold tracking-tight text-white md:text-4xl">
                  Your Complete Digital Department
                </h2>
                <p className="relative z-10 mt-3 max-w-md text-sm text-zinc-400">
                  Testing AnimatedGridPattern + NumberTicker + ShimmerButton in one StoryBrand block.
                </p>

                {/* Animated Stat Counters */}
                <div className="relative z-10 mt-6 grid grid-cols-3 gap-6 border-y border-zinc-800/80 py-4">
                  <div>
                    <div className="text-2xl font-bold text-white">
                      <NumberTicker value={20} className="text-white" />+
                    </div>
                    <p className="text-xs text-zinc-400">Years Scoping</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-emerald-400">
                      <NumberTicker value={50} className="text-emerald-400" />%
                    </div>
                    <p className="text-xs text-zinc-400">Pro Savings</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">
                      <NumberTicker value={100} className="text-white" />%
                    </div>
                    <p className="text-xs text-zinc-400">Green Hosting</p>
                  </div>
                </div>

                {/* Shimmer CTA */}
                <div className="relative z-10 mt-6">
                  <ShimmerButton className="shadow-2xl">
                    <span className="flex items-center gap-2 text-sm font-medium text-white">
                      Start Your Project <ArrowRight className="h-4 w-4" />
                    </span>
                  </ShimmerButton>
                </div>
              </div>
            </TabsContent>

            {/* ================= TAB 2: ACETERNITY UI ================= */}
            <TabsContent value="aceternity" className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-zinc-800">
                <AuroraBackground className="h-[300px] px-6 text-center">
                  <div className="relative z-10 max-w-lg space-y-3">
                    <Badge className="bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/20">
                      Aceternity UI • Aurora Background
                    </Badge>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white md:text-3xl">
                      Smooth Mobile-Safe Ambient Motion
                    </h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300">
                      GPU-composited gradient layers built for high-converting mobile hero sections.
                    </p>
                  </div>
                </AuroraBackground>
              </div>

              <BentoGrid className="mx-auto max-w-4xl">
                <BentoGridItem
                  title="1. Book Your Strategy Call"
                  description="Clarify your goals and scope in 20 minutes with zero jargon."
                  className="border-zinc-800 bg-zinc-900/70"
                />
                <BentoGridItem
                  title="2. Watch Live Progress"
                  description="Track minute-by-minute delivery on your transparent client dashboard."
                  className="border-zinc-800 bg-zinc-900/70"
                />
                <BentoGridItem
                  title="3. Scale Without Friction"
                  description="Web, social, ads, and video handled under one roof."
                  className="border-zinc-800 bg-zinc-900/70"
                />
              </BentoGrid>
            </TabsContent>

            {/* ================= TAB 3: SHADCN/UI ================= */}
            <TabsContent value="shadcn">
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-zinc-800 bg-zinc-900 text-zinc-100">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Fixed-Price Project</CardTitle>
                      <Badge variant="secondary">One-Off</Badge>
                    </div>
                    <CardDescription className="text-zinc-400">
                      Set fee for clearly defined deliverables.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-zinc-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      No recurring commitment
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      20+ years estimation accuracy
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full border-zinc-700">
                      Select Fixed Path
                    </Button>
                  </CardFooter>
                </Card>

                <Card className="border-emerald-500/40 bg-zinc-900 text-zinc-100">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Business Pro Membership</CardTitle>
                      <Badge className="bg-emerald-500 text-zinc-950">~50% Savings</Badge>
                    </div>
                    <CardDescription className="text-zinc-400">
                      $15/mo or $99/yr • Minute-by-minute billing
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-zinc-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Dedicated WhatsApp area-lead group
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Live timesheet & monthly strategy call
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-emerald-500 text-zinc-950 hover:bg-emerald-400">
                      Join Business Pro
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
          {/* 60fps Scroll-Scrubbed Video Section */}
      <div className="mt-16">
 <div className="mt-16">
  <ScrollVideoHero videoSrc="/videos/hero-scrub.mp4" scrollHeight="600vh" />
</div>
      </div>
    </div>
  </main>
</div>
  );
}