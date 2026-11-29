"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "motion/react";

interface ScrollVideoHeroProps {
  videoSrc?: string;
  /** Total scroll runway height in viewport units (e.g. "350vh") */
  scrollHeight?: string;
}

export function ScrollVideoHero({
  // Sample 60fps-friendly MP4 for immediate sandbox testing; swap with "/videos/hero-scrub.mp4"
  videoSrc = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  scrollHeight = "350vh",
}: ScrollVideoHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef<number>(0);

  const [duration, setDuration] = useState<number>(0);
  const [hudProgress, setHudProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

 // Track scroll progress across the runway + exact pixel scroll for the 75vh fade
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [vignetteOpacity, setVignetteOpacity] = useState<number>(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // How many pixels we have scrolled past the top of this section
      const scrolledIntoSection = Math.max(0, -rect.top);
      const fadeDistance = window.innerHeight * 0.75;
      const nextOpacity = Math.max(0, Math.min(1, 1 - scrolledIntoSection / fadeDistance));
      setVignetteOpacity(nextOpacity);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Spring-smooth the raw scroll value so trackpad flicks feel silky
 const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,  // Lower = slower, more luxurious catch-up (was 140)
    damping: 28,    // Higher = smooth glide with zero bounce (was 28)
    restDelta: 0.0005,
  });

  // Map scroll progress to StoryBrand overlay text beats
  const beat1Opacity = useTransform(smoothProgress, [0, 0.22, 0.32], [1, 1, 0]);
  const beat1Y = useTransform(smoothProgress, [0, 0.32], [0, -40]);

  const beat2Opacity = useTransform(
    smoothProgress,
    [0.34, 0.44, 0.62, 0.72],
    [0, 1, 1, 0]
  );
  const beat2Y = useTransform(smoothProgress, [0.34, 0.44, 0.72], [30, 0, -30]);

  const beat3Opacity = useTransform(smoothProgress, [0.74, 0.84, 1], [0, 1, 1]);
  const beat3Y = useTransform(smoothProgress, [0.74, 0.84], [30, 0]);

  // Update target timestamp whenever smoothed scroll changes
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setHudProgress(Math.round(latest * 100));
    if (duration > 0) {
      // Clamp slightly below full duration to prevent black end-frame flash
      targetTimeRef.current = Math.min(latest * duration, duration - 0.05);
    }
  });

  // 60fps requestAnimationFrame scrub loop
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      const video = videoRef.current;
      if (video && video.readyState >= 2 && !video.seeking) {
        const diff = Math.abs(video.currentTime - targetTimeRef.current);
        // Only seek when delta exceeds ~1/120th of a second to avoid decoder thrashing
        if (diff > 0.008) {
          video.currentTime = targetTimeRef.current;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    setDuration(video.duration);
    setIsReady(true);

    // Force mobile Safari/Chrome to decode and paint the initial frame
    video
      .play()
      .then(() => {
        video.pause();
        video.currentTime = 0.01;
      })
      .catch(() => {
        // Fallback if Low Power Mode blocks programmatic play()
        video.currentTime = 0.01;
      });
  };
const unlockMobileVideo = () => {
    const video = videoRef.current;
    if (!video || video.readyState >= 2) return;
    video.load();
    video
      .play()
      .then(() => {
        video.pause();
      })
      .catch(() => {});
  };
  return (
    <section
      ref={containerRef}
      style={{ height: scrollHeight }}
      onTouchStart={unlockMobileVideo}
      className="relative w-full rounded-2xl border border-zinc-800 bg-zinc-950"
    >
      {/* Sticky 100vh Viewport Stage */}
      <div className="sticky top-0 h-[82vh] w-full overflow-hidden rounded-2xl bg-black">
        {/* Scrubbed Video Layer — 100% crisp full brightness */}
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          className="pointer-events-none h-full w-full object-cover"
        />

        {/* Readability Vignette — fades out completely by 75vh */}
        <motion.div
          style={{ opacity: vignetteOpacity }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-zinc-950/70"
        />
        {/* Live Sandbox Telemetry Pill */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3 py-1 font-mono text-xs text-zinc-300 backdrop-blur-md">
          <span
            className={`h-2 w-2 rounded-full ${
              isReady ? "bg-emerald-400" : "bg-amber-400 animate-pulse"
            }`}
          />
          <span>Scrub: {hudProgress}%</span>
          <span className="text-zinc-600">|</span>
          <span>{targetTimeRef.current.toFixed(2)}s</span>
        </div>

        {/* Scroll Beat 1: Hero Hook */}
        <motion.div
          style={{ opacity: beat1Opacity, y: beat1Y }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <span className="mb-3 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            60fps Scroll-Scrubbed Engine
          </span>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Scroll to Drive Every Frame
          </h2>
          <p className="mt-3 max-w-lg text-sm text-zinc-300 sm:text-base">
            Spring-interpolated playhead synced via requestAnimationFrame. Keep
            scrolling down to scrub the timeline.
          </p>
        </motion.div>

        {/* Scroll Beat 2: Mid-Scroll Value Prop */}
        <motion.div
          style={{ opacity: beat2Opacity, y: beat2Y }}
          className="pointer-events-none absolute inset-0 flex flex-col items-start justify-end p-8 sm:p-14"
        >
          <div className="max-w-md rounded-xl border border-white/10 bg-zinc-950/70 p-6 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Zero Decoder Lag
            </p>
            <h3 className="mt-1 text-2xl font-bold text-white">
              All-Keyframe MP4 Encoding
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              Every frame is an independent I-frame, letting visitors scrub
              forward and backward at a locked 60fps on desktop and mobile.
            </p>
          </div>
        </motion.div>

        {/* Scroll Beat 3: Final CTA */}
        <motion.div
          style={{ opacity: beat3Opacity, y: beat3Y }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <h3 className="max-w-xl text-3xl font-bold text-white sm:text-4xl">
            Ready for Client Hero Sections
          </h3>
          <p className="mt-2 max-w-md text-sm text-zinc-300">
            Drop any client product reveal, architectural walkthrough, or 3D
            render into <code className="text-amber-300">/public/videos/</code>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}