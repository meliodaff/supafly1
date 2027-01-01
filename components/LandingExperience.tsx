"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERO_VIDEOS = [
  "/videos/01.mp4",
  "/videos/2.mp4",
  "/videos/3.mp4",
] as const;

const GENGO_VIDEOS = [
  "/videos/gtfa/3.mp4",
  "/videos/gtfa/1.mp4",
  "/videos/gtfa/5.mp4",
] as const;

const REEL_FRAMES = [
  {
    src: "/supafly/image.png",
    alt: "Supafly looking skyward",
    note: "eyes skyward...",
    size: "w-[68vw] sm:w-[40vw] lg:w-[32vw] aspect-square",
    offset: "self-start mt-16 sm:mt-20",
  },
  {
    src: "/supafly/image copy.png",
    alt: "Supafly in black FIVERS jersey",
    note: "fivers",
    size: "w-[82vw] sm:w-[58vw] lg:w-[48vw] aspect-[16/9]",
    offset: "self-end mb-12 sm:mb-16",
  },
  {
    src: "/supafly/Screenshot 2027-01-01 at 12.17.26 PM.png",
    alt: "Supafly underground blue light session",
    note: "kahit di nakatattoo",
    size: "w-[76vw] sm:w-[52vw] lg:w-[42vw] aspect-[4/3]",
    offset: "self-center",
  },
  {
    src: "/groupPhoto/image copy 2.png",
    alt: "Greenhouse Records flag raised at night",
    note: "and then we bounce...",
    size: "w-[76vw] sm:w-[50vw] lg:w-[40vw] aspect-[4/3]",
    offset: "self-start mt-14 sm:mt-24",
  },
  {
    src: "/groupPhoto/image.png",
    alt: "Monochrome crew beside van",
    note: "manila",
    size: "w-[80vw] sm:w-[56vw] lg:w-[46vw] aspect-[16/9]",
    offset: "self-end mb-14 sm:mb-20",
  },
  {
    src: "/groupPhoto/image copy 3.png",
    alt: "Hooded GENGO formation",
    note: "no ceiling",
    size: "w-[72vw] sm:w-[46vw] lg:w-[36vw] aspect-[4/3]",
    offset: "self-center",
  },
  {
    src: "/supafly/image copy 2.png",
    alt: "Supafly in deep blue suit",
    note: "00 · 00 · 139",
    size: "w-[64vw] sm:w-[36vw] lg:w-[28vw] aspect-square",
    offset: "self-start mt-16 sm:mt-20",
  },
  {
    src: "/groupPhoto/image copy.png",
    alt: "Raw live crew energy",
    note: "stay fly",
    size: "w-[74vw] sm:w-[48vw] lg:w-[38vw] aspect-[4/3]",
    offset: "self-end mb-14",
  },
];

export default function LandingExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const maskSectionRef = useRef<HTMLElement>(null);
  const albumSectionRef = useRef<HTMLElement>(null);
  const reelSectionRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);
  const heroVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeHeroVideo, setActiveHeroVideo] = useState(0);
  const gengoVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const gengoVideoStartedRef = useRef(false);
  const [activeGengoVideo, setActiveGengoVideo] = useState(0);
  const [gengoVideoStarted, setGengoVideoStarted] = useState(false);

  // Seamless auto-advancing playback across 01.mp4 -> 2.mp4 -> 3.mp4
  useEffect(() => {
    heroVideoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeHeroVideo) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeHeroVideo]);

  // Seamless auto-advancing playback across gtfa/3.mp4 -> gtfa/1.mp4 -> gtfa/5.mp4
  // Starts once Section 02 reaches 25% scroll and continues playing afterwards
  useEffect(() => {
    gengoVideoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (!gengoVideoStarted) {
        video.pause();
        return;
      }
      if (idx === activeGengoVideo) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeGengoVideo, gengoVideoStarted]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      const target = maskSectionRef.current;
      if (!target) return;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting) && !gengoVideoStartedRef.current) {
            gengoVideoStartedRef.current = true;
            setGengoVideoStarted(true);
            observer.disconnect();
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(target);
      return () => observer.disconnect();
    }

    const ctx = gsap.context(() => {
      // Global scroll progress hairline
      gsap.to(".scroll-progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      /* ================================================================
         01. HERO — Entrance + Massive Split-Apart Scroll Exit
         (Inspo: image.png — stacked poster type + Lacquer slash + solid bar)
      ================================================================ */
      const heroIntro = gsap.timeline({ defaults: { ease: "power4.out" } });
      heroIntro
        .from(".hero-bg", { scale: 1.18, opacity: 0, duration: 1.35 })
        .from(".hero-word", { yPercent: 110, opacity: 0, duration: 1 }, "-=0.9");

      if (heroRef.current) {
        const heroExit = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });

        heroExit
          .to(".hero-bg", { scale: 1.28, yPercent: 16, ease: "none" }, 0)
          .to(
            ".hero-word",
            {
              scale: 1.22,
              letterSpacing: "0.06em",
              yPercent: -22,
              opacity: 0.12,
              transformOrigin: "left bottom",
              ease: "none",
            },
            0
          )
          .to(".hero-eyebrow", { yPercent: -120, opacity: 0, ease: "none" }, 0);
      }

      /* ================================================================
         02. MASKED STENCIL PORTAL — Massive Zoom-Through "FLY" Letters
         (Inspo: image copy 3.png — "TIME" full-bleed cutout stencil)
      ================================================================ */
      if (maskSectionRef.current) {
        const maskTl = gsap.timeline({
          scrollTrigger: {
            trigger: maskSectionRef.current,
            start: "top top",
            end: "+=230%",
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!gengoVideoStartedRef.current && self.progress >= 0.25) {
                gengoVideoStartedRef.current = true;
                setGengoVideoStarted(true);
              }
            },
          },
        });

        maskTl
          // Video frame rises subtly behind the giant GENGO mask
          .fromTo(
            ".mask-photo-primary",
            { scale: 1.26, yPercent: 6 },
            { scale: 1.02, yPercent: -4, duration: 1.4, ease: "none" },
            0
          )
          // Massive scale-through on the SVG stencil plate (centered on the diagonal stroke of "N" in "GENGO")
          .to(
            ".mask-svg-plate",
            {
              scale: 18,
              transformOrigin: "50% 45%",
              duration: 1.25,
              ease: "power2.in",
            },
            0.25
          )
          .to(".mask-svg-plate", { opacity: 0, duration: 0.25 }, 1.25)
          // Reveal Supafly biography cleanly over the playing monochrome video
          .fromTo(
            ".mask-reveal-quote",
            { yPercent: 28, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
            1.15
          )
          // Cross-fade into the GENGO / FIVERS street shot near the end of the section
          .fromTo(
            ".mask-photo-secondary",
            { opacity: 0, scale: 1.15 },
            { opacity: 1, scale: 1.0, duration: 0.65, ease: "none" },
            1.85
          )
          .to(".mask-reveal-quote", { yPercent: -24, opacity: 0, duration: 0.4 }, 2.15);
      }

      /* ================================================================
         03. LAYERED ALBUM POSTER — "BAKASAKALI" Behind Raw Cover Art
         (Inspo: image copy.png — "AFTER THE QUIET" giant type + centered object)
      ================================================================ */
      if (albumSectionRef.current) {
        const albumTl = gsap.timeline({
          scrollTrigger: {
            trigger: albumSectionRef.current,
            start: "top top",
            end: "+=175%",
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        albumTl
          .fromTo(
            ".album-bg-title",
            { scale: 0.72, letterSpacing: "-0.08em", opacity: 0.25, yPercent: 18 },
            {
              scale: 1.28,
              letterSpacing: "0.02em",
              opacity: 1,
              yPercent: -6,
              duration: 1.4,
              ease: "none",
            },
            0
          )
          .fromTo(
            ".album-cover-wrap",
            { yPercent: 65, scale: 0.72, rotate: -4 },
            { yPercent: 0, scale: 1.06, rotate: 0, duration: 1.1, ease: "power2.out" },
            0.05
          )
          .fromTo(
            ".album-aura",
            { scale: 0.6, opacity: 0 },
            { scale: 1.35, opacity: 0.85, duration: 1.2, ease: "none" },
            0.1
          )
          .fromTo(
            ".album-meta",
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, duration: 0.55 },
            0.65
          )
          .to(
            ".album-cover-wrap",
            { scale: 1.16, yPercent: -6, duration: 0.6, ease: "none" },
            1.25
          );
      }

      /* ================================================================
         04. HORIZONTAL CINEMA REEL + FINALE
         (Inspo: image copy 2.png — colossal top headline + floating script + raw visuals)
      ================================================================ */
      if (reelSectionRef.current && reelTrackRef.current) {
        const track = reelTrackRef.current;

        const getScrollDistance = () =>
          Math.max(track.scrollWidth - window.innerWidth, 0);

        const reelTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: reelSectionRef.current,
            start: "top top",
            end: () => `+=${getScrollDistance() + window.innerHeight * 0.6}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Counter-drifting massive background title
        gsap.fromTo(
          ".reel-bg-headline",
          { xPercent: 8 },
          {
            xPercent: -32,
            ease: "none",
            scrollTrigger: {
              trigger: reelSectionRef.current,
              start: "top top",
              end: () => `+=${getScrollDistance() + window.innerHeight * 0.6}`,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );

        // Individual photo parallax & subtle scale breathe inside horizontal scroll
        const frames = track.querySelectorAll<HTMLElement>(".reel-photo-inner");
        frames.forEach((frame, idx) => {
          gsap.fromTo(
            frame,
            { scale: 1.14, yPercent: idx % 2 === 0 ? 6 : -6 },
            {
              scale: 1.0,
              yPercent: idx % 2 === 0 ? -6 : 6,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                containerAnimation: reelTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative bg-black text-[#F2EFE9]">
      {/* Top 2px Monochrome Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 left-0 right-0 z-50 h-[2px] origin-left scale-x-0 bg-[#F2EFE9]"
      />

      {/* Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="poster-grain pointer-events-none fixed inset-0 z-30"
      />

      <main>
        {/* ================================================================
            SECTION 01 — HERO POSTER (inspo/image.png)
            Full-bleed photo · Giant stacked type · Lacquer slash · Solid #00008B bar
        ================================================================ */}
        <section
          id="hero"
          ref={heroRef}
          className="relative flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-black"
        >
          {/* Full-bleed monochrome video sequence (01.mp4 -> 2.mp4 -> 3.mp4) */}
          <div className="hero-bg pointer-events-none absolute inset-0">
            {HERO_VIDEOS.map((src, idx) => (
              <video
                key={src}
                ref={(el) => {
                  heroVideoRefs.current[idx] = el;
                }}
                src={src}
                muted
                playsInline
                autoPlay={idx === 0}
                preload="auto"
                onEnded={() => {
                  if (idx === activeHeroVideo) {
                    setActiveHeroVideo((prev) => (prev + 1) % HERO_VIDEOS.length);
                  }
                }}
                className={`absolute inset-0 h-full w-full object-cover grayscale contrast-[1.12] transition-opacity duration-500 ${
                  idx === activeHeroVideo ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(65% 60% at 50% 45%, rgba(255, 255, 255, 0.06) 0%, rgba(0, 0, 0, 0.72) 100%)",
              }}
            />
          </div>

          {/* Bottom-Left Poster Typography Lockup */}
          <div className="relative z-10 flex flex-1 flex-col items-start justify-end px-6 pb-8 text-left sm:px-10 sm:pb-10">
            <p className="hero-eyebrow mb-2 text-xs font-bold uppercase tracking-[0.38em] text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-sm">
              GREENHOUSE RECORDS · MANILA
            </p>

            <div className="relative select-none">
              <h1 className="hero-word font-sans whitespace-nowrap text-[clamp(4.2rem,13.5vw,12.5rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-white [-webkit-text-stroke:0.032em_#FFFFFF] [paint-order:stroke_fill] drop-shadow-[0_14px_40px_rgba(0,0,0,0.92)]">
                SUPA<span className="mr-[0.035em] inline-block">F</span>LY
              </h1>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 02 — MASKED STENCIL ZOOM (inspo/image copy 3.png "TIME")
            Solid #00008B plate with giant "GENGO" knockout zooming into full-bleed photos
        ================================================================ */}
        <section
          id="gengo"
          ref={maskSectionRef}
          className="relative h-[100svh] w-full overflow-hidden bg-black"
        >
          {/* Underlying Full-Bleed Video Sequence behind GENGO stencil (gtfa/3.mp4 -> 1.mp4 -> 5.mp4) */}
          <div className="mask-photo-primary absolute inset-0">
            {GENGO_VIDEOS.map((src, idx) => (
              <video
                key={src}
                ref={(el) => {
                  gengoVideoRefs.current[idx] = el;
                }}
                src={src}
                muted
                playsInline
                preload="auto"
                onEnded={() => {
                  if (gengoVideoStarted && idx === activeGengoVideo) {
                    setActiveGengoVideo((prev) => (prev + 1) % GENGO_VIDEOS.length);
                  }
                }}
                className={`absolute inset-0 h-full w-full object-cover grayscale contrast-[1.1] transition-opacity duration-500 ${
                  idx === activeGengoVideo ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-black/25" />
          </div>

          {/* Underlying Full-Bleed Portrait 2 (GENGO / FIVERS street formation) */}
          <div className="mask-photo-secondary absolute inset-0 opacity-0">
            <Image
              src="/groupPhoto/image copy 4.png"
              alt="FIVERS and GENGO street formation"
              fill
              sizes="100vw"
              className="object-cover object-[50%_38%] grayscale contrast-[1.1]"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>

          {/* Supafly Biography Reveal over the Playing Video */}
          <div className="mask-reveal-quote pointer-events-none absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 pb-12 opacity-0 sm:px-12 sm:pb-16 lg:px-16">
            <div className="max-w-3xl text-left">
              <h2 className="text-[clamp(2rem,5.2vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
                BRIX JAMES ADO-AN — SUPAFLY
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F2EFE9]/90 drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)] sm:text-base lg:text-lg">
                Filipino hip-hop artist, singer, and songwriter representing{" "}
                <span className="font-bold text-white">Greenhouse Records</span>{" "}
                and the{" "}
                <span className="font-bold text-white">FIVERS / GENGO</span>{" "}
                collective. Known for fusing raw street lyricism with smooth
                melodic cadence, he cemented his mark with the 2022 album{" "}
                <span className="italic text-white">Bakasakali</span> and
                standout releases across the contemporary Pinoy rap scene.
              </p>
              <span className="font-lacquer mt-4 inline-block -rotate-1 text-base text-[#F2EFE9]/80 sm:text-xl">
                greenhouse records · bakasakali · gengo
              </span>
            </div>
          </div>

          {/* Solid rgb(0, 0, 139) Stencil Mask Plate with Giant "GENGO" Cutout */}
          <div className="mask-svg-plate pointer-events-none absolute inset-0 z-20 will-change-transform">
            <svg
              className="h-full w-full"
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <mask id="gengo-cutout-mask">
                  <rect width="1600" height="900" fill="white" />
                  <text
                    x="50%"
                    y="68%"
                    textAnchor="middle"
                    fill="black"
                    fontWeight="900"
                    fontSize="600"
                    letterSpacing="-18"
                    style={{
                      fontFamily:
                        '"Prachason Neue SemiCondensed", var(--font-prachason-fallback), sans-serif',
                    }}
                  >
                    GENGO
                  </text>
                </mask>
              </defs>
              <rect
                width="1600"
                height="900"
                fill="#F2EFE9"
                mask="url(#gengo-cutout-mask)"
              />
            </svg>
          </div>
        </section>

        {/* ================================================================
            SECTION 03 — LAYERED ALBUM POSTER (inspo/image copy.png "AFTER THE QUIET")
            Pitch black · Colossal "BAKASAKALI" behind raw frameless album cover
        ================================================================ */}
        <section
          id="bakasakali"
          ref={albumSectionRef}
          className="relative flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-black px-6"
        >
          {/* Ambient monochrome radial mist */}
          <div
            aria-hidden="true"
            className="album-aura pointer-events-none absolute h-[58vw] max-h-[680px] w-[58vw] max-w-[680px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(242,239,233,0.18) 0%, rgba(242,239,233,0.05) 55%, rgba(0,0,0,0) 75%)",
            }}
          />

          {/* Top tiny credit (exact inspo/image copy.png rhythm) */}
          <p className="album-meta relative z-20 mb-3 text-xs font-semibold uppercase tracking-[0.34em] text-[#F2EFE9]/75 sm:text-sm">
            Greenhouse Records Presents
          </p>

          {/* Colossal condensed title layered BEHIND the album cover */}
          <div className="relative flex w-full items-center justify-center">
            <h2 className="album-bg-title pointer-events-none select-none whitespace-nowrap text-center text-[clamp(4.4rem,18vw,17rem)] font-black uppercase leading-[0.82] tracking-[-0.04em] text-[#F2EFE9]">
              BAKASAKALI
            </h2>

            {/* Raw frameless Album Cover overlapping the lower half of the giant letters */}
            <div className="absolute top-1/2 left-1/2 z-20 w-[62vw] max-w-[380px] -translate-x-1/2 -translate-y-[32%] sm:w-[40vw]">
              <div className="album-cover-wrap relative aspect-square w-full overflow-hidden shadow-[0_35px_100px_rgba(0,0,0,0.95)]">
                <Image
                  src="/albumCover/bakasakali.png"
                  alt="Bakasakali album cover"
                  fill
                  sizes="(max-width: 768px) 70vw, 400px"
                  className="object-cover grayscale contrast-[1.1]"
                />
              </div>
            </div>
          </div>

          {/* Minimal bottom credit + simple text links */}
          <div className="album-meta relative z-20 mt-44 flex flex-col items-center gap-4 text-center sm:mt-52">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#F2EFE9]/80 sm:text-sm">
              2022 · Official Album
            </p>
            <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-[0.26em] text-[#F2EFE9]">
              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#F2EFE9]/60 pb-1 transition-opacity hover:opacity-60"
              >
                Spotify ↗
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#F2EFE9]/60 pb-1 transition-opacity hover:opacity-60"
              >
                YouTube ↗
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 04 — HORIZONTAL CINEMA REEL + FINALE (inspo/image copy 2.png)
            Colossal scrolling headline · Raw frameless photos · Handwritten Lacquer notes
        ================================================================ */}
        <section
          id="collective"
          ref={reelSectionRef}
          className="relative h-[100svh] w-full overflow-hidden bg-[#000000]"
        >
          {/* Colossal drifting top display title (inspo/image copy 2.png "PODCAST" scale) */}
          <div
            aria-hidden="true"
            className="reel-bg-headline pointer-events-none absolute top-4 left-0 z-0 select-none whitespace-nowrap text-[clamp(6.5rem,24vw,22rem)] font-black uppercase leading-[0.8] tracking-[-0.045em] text-[#F2EFE9]/15"
          >
            GENGO · FIVERS · SUPAFLY
          </div>

          {/* Horizontal Scroll Track */}
          <div
            ref={reelTrackRef}
            className="relative z-10 flex h-full w-max items-center gap-16 pl-[8vw] pr-0 sm:gap-24"
          >
            {/* Opening Poster Lead-In */}
            <div className="flex w-[70vw] shrink-0 flex-col justify-end self-end pb-14 sm:w-[34vw] sm:pb-20">
              <span className="font-lacquer -rotate-3 text-3xl text-[#F2EFE9] sm:text-5xl">
                This part hit different...
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.28em] text-[#F2EFE9]/60">
                04 / 04 · THE COLLECTIVE
              </p>
            </div>

            {/* Raw Frameless Photographs — Zero Cards, Zero Borders */}
            {REEL_FRAMES.map((item) => (
              <figure
                key={item.src}
                className={`relative shrink-0 ${item.offset}`}
              >
                <div className={`relative overflow-hidden ${item.size}`}>
                  <div className="reel-photo-inner relative h-full w-full">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 82vw, 48vw"
                      className="object-cover grayscale contrast-[1.08]"
                    />
                  </div>
                </div>
                <figcaption className="font-lacquer mt-3 -rotate-2 text-lg text-[#F2EFE9]/90 sm:text-2xl">
                  {item.note}
                </figcaption>
              </figure>
            ))}

            {/* Stark Full-Screen Monochrome Finale Frame */}
            <div className="flex h-full w-[100vw] shrink-0 flex-col justify-between bg-[#F2EFE9] px-6 py-16 text-black sm:px-12 sm:py-20">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.28em] text-black/65">
                <span>GREENHOUSE RECORDS</span>
                <span>MANILA, PH</span>
              </div>

              <div className="my-auto text-center">
                <span className="font-lacquer inline-block -rotate-3 text-2xl text-black sm:text-4xl">
                  stay fly.
                </span>
                <h2 className="mt-2 text-[clamp(4.5rem,19vw,17rem)] font-black uppercase leading-[0.82] tracking-[-0.045em] text-black">
                  SUPAFLY
                </h2>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-black/20 pt-5 text-xs font-bold uppercase tracking-[0.24em] sm:flex-row sm:items-center">
                <span>© 2027 SUPAFLY · FIVERS / GENGO</span>
                <div className="flex flex-wrap items-center gap-7">
                  <a
                    href="mailto:booking@supafly.ph"
                    className="transition-opacity hover:opacity-55"
                  >
                    Booking
                  </a>
                  <a
                    href="https://open.spotify.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-opacity hover:opacity-55"
                  >
                    Spotify
                  </a>
                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-opacity hover:opacity-55"
                  >
                    YouTube
                  </a>
                  <a
                    href="#hero"
                    className="transition-opacity hover:opacity-55"
                  >
                    Top ↑
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
