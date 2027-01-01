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

interface AlbumTrack {
  num: string;
  title: string;
  feat?: string;
}

interface AlbumEntry {
  index: string;
  title: string;
  watermark: string;
  year: string;
  subtitle: string;
  cover: string;
  tracks: AlbumTrack[];
}

const ALBUMS: AlbumEntry[] = [
  {
    index: "01",
    title: "BAKASAKALI",
    watermark: "BAKASAKALI",
    year: "2022",
    subtitle: "Greenhouse Records · Official Album",
    cover: "/albumCover/bakasakali.png",
    tracks: [
      { num: "01", title: "Intro" },
      { num: "02", title: "Aking Pangarap" },
      { num: "03", title: "Wag Naman", feat: "feat. BRX" },
      { num: "04", title: "Bakasakali" },
      { num: "05", title: "Masokista", feat: "feat. Awie" },
      { num: "06", title: "Balanse" },
      { num: "07", title: "Sa totoo lang" },
      { num: "08", title: "Skit" },
      {
        num: "09",
        title: "Itinakda",
        feat: "feat. Gat Putch, Awie, Lexus, HELLMERRY, Yuridope, Cent Got Beats & Mike Kosa",
      },
      { num: "10", title: "Bugso", feat: "feat. Isaac G" },
      { num: "11", title: "Hangganan", feat: "feat. Hael" },
      { num: "12", title: "Outro" },
    ],
  },
  {
    index: "02",
    title: "8",
    watermark: "EIGHT",
    year: "2023",
    subtitle: "Because & Supafly · Official Album",
    cover: "/albumCover/8.png",
    tracks: [
      { num: "01", title: "Eight", feat: "feat. Because" },
      { num: "02", title: "Wassup!", feat: "feat. Because" },
      { num: "03", title: "D2", feat: "feat. Because" },
      { num: "04", title: "Cravings", feat: "feat. Because" },
      { num: "05", title: "Low Tide", feat: "feat. Because" },
      { num: "06", title: "Playah eya", feat: "feat. Because & Tommie King" },
      { num: "07", title: "Snow", feat: "feat. Because" },
      { num: "08", title: "SupaCause", feat: "feat. Because" },
    ],
  },
  {
    index: "03",
    title: "GRA GRA G10CSHEEP",
    watermark: "G10CSHEEP",
    year: "2025",
    subtitle: "Greenhouse Records · Official Album",
    cover: "/albumCover/G10C.png",
    tracks: [
      { num: "01", title: "PICKY", feat: "feat. Awie" },
      { num: "02", title: "LOOT", feat: "feat. Hellmerry & BRX" },
      {
        num: "03",
        title: "DGHR",
        feat: "feat. Gat Putch, Sica, Godd Patron & OG Cry",
      },
      {
        num: "04",
        title: "3 ULO",
        feat: "feat. Sica, Uncle Dags, Buddahbeads & EJAC Mula ETIVAC",
      },
      { num: "05", title: "STANDARD", feat: "feat. Sica, Niño Armani & Because" },
      { num: "06", title: "WEMBA", feat: "feat. Niño Armani, UPAY & Sica" },
      {
        num: "07",
        title: "GETLAK",
        feat: "feat. Gat Putch, Wing Goods, FRNC$ & Sica",
      },
      { num: "08", title: "BATISTA BOMB" },
      { num: "09", title: "AUTOFLY", feat: "feat. Gat Putch, Sica & Hellmerry" },
      {
        num: "10",
        title: "BALAGBAGAN",
        feat: "feat. Tommie King, Hael, Slick V & Niño Armani",
      },
      { num: "11", title: "SIZZURP", feat: "feat. Sica, Gaspari & Lexus" },
      {
        num: "12",
        title: "GENGOLAND",
        feat: "feat. Gaspari, Cozy Wrld, R.L Hustle & UPAY",
      },
      {
        num: "13",
        title: "PUFF ME UP",
        feat: "feat. Gat Putch, Gaspari, OG Cry, Ghoti Scale & Sica",
      },
    ],
  },
];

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
  const albumTrackRef = useRef<HTMLDivElement>(null);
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
         03. ZERO-CUT PINNED ALBUM SHOWCASE
         ONE single set of the 3 real album covers animates seamlessly:
         1) Bakasakali rises into center poster stance
         2) Horizontal scroll: Bakasakali -> 8 -> GRA GRA G10CSHEEP
         3) Zero cut: G10CSHEEP glides straight to the right column while
            8 and Bakasakali catch up smoothly from the left to stand side by side
         4) Hairlines draw and every song cascades directly below each cover
      ================================================================ */
      if (albumSectionRef.current && albumTrackRef.current) {
        const section = albumSectionRef.current;
        const albumTrack = albumTrackRef.current;
        const covers = [0, 1, 2].map((i) =>
          section.querySelector<HTMLElement>(`.live-album-cover-${i}`)
        );

        const getRestCenter = (el: HTMLElement | null) => {
          if (!el) return { x: 0, y: 0, w: 220 };
          let x = el.offsetWidth / 2;
          let y = el.offsetHeight / 2;
          let node: HTMLElement | null = el;
          while (node && node !== section) {
            x += node.offsetLeft;
            y += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
          }
          return { x, y, w: el.offsetWidth || 220 };
        };

        const centerX = (idx: number) =>
          section.clientWidth / 2 - getRestCenter(covers[idx]).x;
        const centerY = (idx: number) =>
          section.clientHeight * 0.46 - getRestCenter(covers[idx]).y;
        const heroScale = (idx: number) =>
          Math.min(section.clientWidth * 0.56, 370) / getRestCenter(covers[idx]).w;

        const albumTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=620%",
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Stage 1 (0.0 -> 1.0): Bakasakali locks into its iconic center poster stance
        albumTl
          .fromTo(
            ".album-slide-0-title",
            { scale: 0.72, letterSpacing: "-0.08em", opacity: 0.25, yPercent: 18 },
            {
              scale: 1.18,
              letterSpacing: "0.02em",
              opacity: 1,
              yPercent: -4,
              duration: 1.0,
              ease: "none",
            },
            0
          )
          .fromTo(
            covers[0],
            {
              x: () => centerX(0),
              y: () => centerY(0) + section.clientHeight * 0.36,
              scale: () => heroScale(0) * 0.76,
              rotate: -4,
            },
            {
              x: () => centerX(0),
              y: () => centerY(0),
              scale: () => heroScale(0),
              rotate: 0,
              duration: 0.95,
              ease: "power2.out",
            },
            0.05
          )
          .fromTo(
            ".album-slide-0-aura",
            { scale: 0.6, opacity: 0 },
            { scale: 1.3, opacity: 0.85, duration: 0.9, ease: "none" },
            0.1
          )
          .fromTo(
            ".album-slide-0-meta",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.45 },
            0.5
          )
          // Stage 2A (1.2 -> 2.45): Horizontal scroll Bakasakali -> 8
          .to(
            albumTrack,
            {
              x: () => -section.clientWidth,
              duration: 1.25,
              ease: "power1.inOut",
            },
            1.2
          )
          .to(
            covers[0],
            {
              x: () => centerX(0) - section.clientWidth,
              y: () => centerY(0),
              scale: () => heroScale(0) * 0.9,
              duration: 1.25,
              ease: "power1.inOut",
            },
            1.2
          )
          .fromTo(
            covers[1],
            {
              x: () => centerX(1) + section.clientWidth,
              y: () => centerY(1),
              scale: () => heroScale(1) * 0.84,
              rotate: 4,
            },
            {
              x: () => centerX(1),
              y: () => centerY(1),
              scale: () => heroScale(1),
              rotate: 0,
              duration: 1.25,
              ease: "power1.inOut",
            },
            1.2
          )
          .fromTo(
            covers[2],
            {
              x: () => centerX(2) + section.clientWidth * 2,
              y: () => centerY(2),
              scale: () => heroScale(2) * 0.84,
              rotate: -4,
            },
            {
              x: () => centerX(2) + section.clientWidth,
              y: () => centerY(2),
              scale: () => heroScale(2) * 0.84,
              rotate: -4,
              duration: 1.25,
              ease: "power1.inOut",
            },
            1.2
          )
          .fromTo(
            ".album-slide-1-title",
            { scale: 0.82, letterSpacing: "-0.04em", opacity: 0.35 },
            { scale: 1.16, letterSpacing: "0.14em", opacity: 1, duration: 1.1, ease: "none" },
            1.35
          )
          // Stage 2B (2.7 -> 3.95): Horizontal scroll 8 -> GRA GRA G10CSHEEP
          .to(
            albumTrack,
            {
              x: () => -section.clientWidth * 2,
              duration: 1.25,
              ease: "power1.inOut",
            },
            2.7
          )
          .to(
            covers[0],
            {
              x: () => centerX(0) - section.clientWidth * 1.45,
              y: () => centerY(0),
              scale: () => heroScale(0) * 0.9,
              duration: 1.25,
              ease: "power1.inOut",
            },
            2.7
          )
          .to(
            covers[1],
            {
              x: () => centerX(1) - section.clientWidth,
              y: () => centerY(1),
              scale: () => heroScale(1) * 0.9,
              duration: 1.25,
              ease: "power1.inOut",
            },
            2.7
          )
          .to(
            covers[2],
            {
              x: () => centerX(2),
              y: () => centerY(2),
              scale: () => heroScale(2),
              rotate: 0,
              duration: 1.25,
              ease: "power1.inOut",
            },
            2.7
          )
          .fromTo(
            ".album-slide-2-title",
            { scale: 0.82, letterSpacing: "-0.06em", opacity: 0.35 },
            { scale: 1.15, letterSpacing: "0.02em", opacity: 1, duration: 1.1, ease: "none" },
            2.85
          )
          // Stage 3 (4.2 -> 5.45): ZERO CUT!
          // Backdrop fades smoothly while the exact G10CSHEEP cover glides to the right column
          // and the exact 8 & Bakasakali covers catch up smoothly from the left!
          .to(
            ".album-backdrop-stage",
            {
              opacity: 0,
              duration: 0.65,
              ease: "power2.out",
            },
            4.2
          )
          .to(
            covers[2],
            {
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              duration: 1.15,
              ease: "power3.inOut",
            },
            4.2
          )
          .to(
            covers[1],
            {
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              duration: 1.2,
              ease: "power3.out",
            },
            4.32
          )
          .to(
            covers[0],
            {
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              duration: 1.25,
              ease: "power3.out",
            },
            4.44
          )
          // Stage 4 (5.45 -> 6.85): Hairlines draw, album titles rise, and songs cascade below each cover
          .fromTo(
            ".trio-divider",
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "left center",
              stagger: 0.08,
              duration: 0.45,
              ease: "power2.out",
            },
            5.45
          )
          .fromTo(
            ".trio-heading",
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              duration: 0.45,
              ease: "power3.out",
            },
            5.5
          );

        // Stagger every song down each column directly below its album cover
        [0, 1, 2].forEach((colIdx) => {
          albumTl.fromTo(
            `.trio-col-${colIdx}-track`,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.05,
              duration: 0.35,
              ease: "power2.out",
            },
            5.68 + colIdx * 0.08
          );
        });

        // Smooth hold plateau so all 3 side-by-side albums & songs stay readable
        albumTl.to({}, { duration: 0.75 }, 6.85);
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
            SECTION 03 — ZERO-CUT HORIZONTAL ALBUMS -> CATCH-UP SIDE-BY-SIDE + TRACKS
            The exact same 3 album covers move continuously with zero cuts:
            Bakasakali -> 8 -> G10CSHEEP -> G10CSHEEP slides right while 8 & Bakasakali
            catch up smoothly from the left, then songs reveal directly below each cover
        ================================================================ */}
        <section
          id="bakasakali"
          ref={albumSectionRef}
          className="relative h-[100svh] w-full overflow-hidden bg-black"
        >
          {/* Layer 1 (z-10): Full-Screen Poster Backdrops (giant titles, auras & credits only) */}
          <div className="album-backdrop-stage pointer-events-none absolute inset-0 z-10 motion-reduce:hidden">
            <div ref={albumTrackRef} className="flex h-full w-[300vw]">
              {ALBUMS.map((album, idx) => (
                <div
                  key={album.title}
                  className="relative flex h-full w-[100vw] shrink-0 flex-col items-center justify-center overflow-hidden px-6"
                >
                  {/* Ambient monochrome radial mist */}
                  <div
                    aria-hidden="true"
                    className={`album-slide-${idx}-aura pointer-events-none absolute h-[58vw] max-h-[680px] w-[58vw] max-w-[680px] rounded-full blur-3xl`}
                    style={{
                      background:
                        "radial-gradient(circle, rgba(242,239,233,0.18) 0%, rgba(242,239,233,0.05) 55%, rgba(0,0,0,0) 75%)",
                    }}
                  />

                  {/* Top credit */}
                  <p
                    className={`album-slide-${idx}-meta relative z-10 mb-3 text-xs font-semibold uppercase tracking-[0.34em] text-[#F2EFE9]/75 sm:text-sm`}
                  >
                    {idx === 1
                      ? "Because & Supafly Present"
                      : "Greenhouse Records Presents"}
                  </p>

                  {/* Colossal condensed title layered BEHIND the live album cover */}
                  <h2
                    className={`album-slide-${idx}-title pointer-events-none select-none whitespace-nowrap text-center text-[clamp(4.4rem,18vw,17rem)] font-black uppercase leading-[0.82] tracking-[-0.04em] text-[#F2EFE9]`}
                  >
                    {album.watermark}
                  </h2>

                  {/* Minimal bottom credit + links */}
                  <div
                    className={`album-slide-${idx}-meta pointer-events-auto relative z-10 mt-44 flex flex-col items-center gap-4 text-center sm:mt-52`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#F2EFE9]/80 sm:text-sm">
                      {album.year} · Official Album · {album.index} / 03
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
                </div>
              ))}
            </div>
          </div>

          {/* Layer 2 (z-20): The ONE Real 3-Album Grid (covers move smoothly here with ZERO cuts) */}
          <div className="pointer-events-none relative z-20 flex h-full w-full items-center px-4 py-6 sm:px-8 lg:px-14">
            <div className="mx-auto grid w-full max-w-[1400px] grid-cols-3 gap-4 sm:gap-7 lg:gap-12">
              {ALBUMS.map((album, colIdx) => (
                <article key={album.title} className="flex min-w-0 flex-col">
                  {/* Single live album cover — glides from full-screen poster stance straight into this slot */}
                  <div
                    className={`live-album-cover-${colIdx} pointer-events-auto relative aspect-square w-full max-w-[230px] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)] will-change-transform`}
                  >
                    <Image
                      src={album.cover}
                      alt={`${album.title} album cover`}
                      fill
                      sizes="(max-width: 768px) 60vw, 380px"
                      className="object-cover grayscale contrast-[1.1]"
                    />
                  </div>

                  {/* Album Title & Year (appears once all 3 covers stand side by side) */}
                  <div className="trio-heading mt-3 flex items-baseline justify-between gap-2 opacity-0 motion-reduce:opacity-100">
                    <h3 className="truncate text-sm font-black uppercase leading-none tracking-[-0.02em] text-white sm:text-xl lg:text-2xl">
                      {album.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-[#F2EFE9]/55 sm:text-xs">
                      {album.year}
                    </span>
                  </div>

                  {/* Sweeping hairline divider */}
                  <div className="trio-divider mt-2 mb-2 h-px w-full origin-left scale-x-0 bg-white/25 motion-reduce:scale-x-100" />

                  {/* Animated Song List Below Each Album Cover */}
                  <ol className="pointer-events-auto divide-y divide-white/10">
                    {album.tracks.map((track) => (
                      <li
                        key={`${album.index}-${track.num}`}
                        title={
                          track.feat
                            ? `${track.title} (${track.feat})`
                            : track.title
                        }
                        className={`trio-col-${colIdx}-track group flex items-baseline gap-2 py-[3px] opacity-0 motion-reduce:opacity-100 sm:gap-3 sm:py-[4px] lg:py-[5px]`}
                      >
                        <span className="w-4 shrink-0 font-mono text-[9px] tracking-[0.12em] text-[#F2EFE9]/40 transition-colors group-hover:text-white sm:text-[10px]">
                          {track.num}
                        </span>
                        <div className="flex min-w-0 flex-1 items-baseline gap-2">
                          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.01em] text-[#F2EFE9] transition-colors group-hover:text-white sm:text-xs lg:text-[13px]">
                            {track.title}
                          </span>
                          {track.feat && (
                            <span className="hidden truncate text-[10px] tracking-[0.04em] text-[#F2EFE9]/45 md:inline">
                              {track.feat}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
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
