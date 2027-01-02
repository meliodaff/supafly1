"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { assetUrl, mediaUrl } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger, Flip);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const HERO_VIDEOS = [
  mediaUrl("/videos/01.mp4"),
  mediaUrl("/videos/2.mp4"),
  mediaUrl("/videos/3.mp4"),
] as const;

const GENGO_VIDEOS = [
  mediaUrl("/videos/gtfa/3.mp4"),
  mediaUrl("/videos/gtfa/1.mp4"),
  mediaUrl("/videos/gtfa/5.mp4"),
] as const;

const GENGO_POSTER = mediaUrl("/videos/gtfa/3-poster.webp");

const BRX_YOUTUBE_URL =
  "https://www.youtube.com/watch?v=5C5Wsvyhius&list=RD5C5Wsvyhius&start_radio=1";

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
  spotifyUrl: string;
  youtubeUrl: string;
  tracks: AlbumTrack[];
}

const ALBUMS: AlbumEntry[] = [
  {
    index: "01",
    title: "BAKASAKALI",
    watermark: "BAKASAKALI",
    year: "2022",
    subtitle: "Greenhouse Records · Official Album",
    cover: assetUrl("/albumCover/bakasakali.webp"),
    spotifyUrl: "https://open.spotify.com/album/4F0xWQp1daB1Og4n2fJz7R",
    youtubeUrl:
      "https://www.youtube.com/watch?v=YCvfbtMHgXU&list=PL6R3M5Za_IvCszVSjWc7xD8QVgxT1VEx-",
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
    cover: assetUrl("/albumCover/8.webp"),
    spotifyUrl: "https://open.spotify.com/album/3OzNqMUUafmNqDViXL5srP",
    youtubeUrl:
      "https://www.youtube.com/watch?v=AUFjN6e-aX4&list=RDAUFjN6e-aX4&start_radio=1",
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
    cover: assetUrl("/albumCover/G10C.webp"),
    spotifyUrl: "https://open.spotify.com/album/30KVpUXf99iepc3rzphB3Q",
    youtubeUrl:
      "https://www.youtube.com/watch?v=ARjQBQVFFT4&list=PLRrrUQQ2QAewModY-x3KIKIWETObovl3S",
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

const ANSWER_THE_G_VIDEOS = [
  mediaUrl("/videos/answer the G/1.mp4"),
  mediaUrl("/videos/answer the G/2.mp4"),
  mediaUrl("/videos/answer the G/3.mp4"),
  mediaUrl("/videos/answer the G/4.mp4"),
  mediaUrl("/videos/answer the G/5.mp4"),
  mediaUrl("/videos/answer the G/6.mp4"),
  mediaUrl("/videos/answer the G/7.mp4"),
] as const;

const SAKIN_KA_VIDEOS = [
  mediaUrl("/videos/sakin ka/1.mp4"),
  mediaUrl("/videos/sakin ka/2.mp4"),
  mediaUrl("/videos/sakin ka/3.mp4"),
  mediaUrl("/videos/sakin ka/4.mp4"),
  mediaUrl("/videos/sakin ka/5.mp4"),
  mediaUrl("/videos/sakin ka/6.mp4"),
] as const;

interface HitSong {
  index: string;
  title: string;
  streams: string;
  subtitle?: string;
  year: string;
  video?: string;
  spotifyUrl: string;
  youtubeUrl: string;
}

const HIT_SONGS: HitSong[] = [
  {
    index: "01",
    title: "ANSWER THE G",
    streams: "~92.4M streams",
    year: "2024",
    spotifyUrl: "https://open.spotify.com/track/3NWDg62FEwwuQbTAiTIbjb",
    youtubeUrl:
      "https://www.youtube.com/watch?v=i1eKXGmfT4U&list=RDi1eKXGmfT4U&start_radio=1",
  },
  {
    index: "02",
    title: "SAKIN KA",
    streams: "~74.5M streams",
    subtitle: "Among the fastest-climbing daily tracks",
    year: "2024",
    spotifyUrl: "https://open.spotify.com/track/0G7VcKiUxvZwira1TvYOh4",
    youtubeUrl:
      "https://www.youtube.com/watch?v=xi06DWAxxlY&list=RDxi06DWAxxlY&start_radio=1",
  },
  {
    index: "03",
    title: "PUFF ME UP",
    streams: "~69.8M streams",
    subtitle: "feat. Gat Putch, Gaspari, OG CRY, Ghoti Scale & Sica",
    year: "2025",
    video: mediaUrl("/videos/puff me up/1.mp4"),
    spotifyUrl: "https://open.spotify.com/track/372jphfYYH5hrMPGhxiqfB",
    youtubeUrl:
      "https://www.youtube.com/watch?v=yJrDzsZ3oMw&list=RDyJrDzsZ3oMw&start_radio=1",
  },
  {
    index: "04",
    title: "U LOST?",
    streams: "~58.7M streams",
    year: "2024",
    video: mediaUrl("/videos/u lostt/1.mp4"),
    spotifyUrl: "https://open.spotify.com/track/6NPgygcG44TWXxBPts8y5M",
    youtubeUrl:
      "https://www.youtube.com/watch?v=AQyiJAaq18Y&list=RDAQyiJAaq18Y&start_radio=1",
  },
];

const HIT_SLOTS = [
  { kicker: "selected cuts", heading: "HIT SONGS" },
  ...HIT_SONGS.map((song) => ({ kicker: song.streams, heading: song.title })),
];

const SHUFFLE_CHARS_UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789?";
const SHUFFLE_CHARS_LOWER = "abcdefghijklmnopqrstuvwxyz0123456789~.+";

function shuffleInterpolate(
  from: string,
  to: string,
  progress: number,
  alphabet: string
): string {
  const p = Math.min(Math.max(progress, 0), 1);
  if (p <= 0.005) return from;
  if (p >= 0.99) return to;

  const targetLen = Math.round(from.length + (to.length - from.length) * p);
  const lockedCount = Math.floor(p * targetLen);
  const waveEnd = Math.min(targetLen, lockedCount + Math.max(3, Math.ceil(targetLen * 0.4)));
  const tick = Math.floor(p * 14);

  let out = "";
  for (let i = 0; i < targetLen; i++) {
    const destChar = to[i] ?? "";
    const srcChar = from[i] ?? "";

    if (i < lockedCount) {
      out += destChar || " ";
    } else if (i < waveEnd) {
      if (destChar === " " && p > 0.5) {
        out += " ";
      } else {
        const idx = (tick * 13 + i * 7 + from.length * 3) % alphabet.length;
        out += alphabet[idx];
      }
    } else {
      out += srcChar || alphabet[(tick * 11 + i * 5) % alphabet.length];
    }
  }
  return out;
}

const REEL_FRAMES = [
  {
    src: assetUrl("/groupPhoto/image copy 4.webp"),
    alt: "FIVERS and GENGO street formation",
    note: "fivers / gengo",
    size: "w-[80vw] sm:w-[58vw] lg:w-[48vw] aspect-[4/3]",
    offset: "self-center sm:self-start sm:mt-20",
  },
  {
    src: assetUrl("/groupPhoto/image copy 2.webp"),
    alt: "Greenhouse Records flag raised at night",
    note: "and then we bounce...",
    size: "w-[78vw] sm:w-[52vw] lg:w-[42vw] aspect-[4/3]",
    offset: "self-center sm:self-end sm:mb-16",
  },
  {
    src: assetUrl("/groupPhoto/image.webp"),
    alt: "Monochrome crew beside van",
    note: "manila",
    size: "w-[82vw] sm:w-[58vw] lg:w-[48vw] aspect-[16/9]",
    offset: "self-center",
  },
  {
    src: assetUrl("/groupPhoto/image copy 3.webp"),
    alt: "Hooded GENGO formation",
    note: "no ceiling",
    size: "w-[76vw] sm:w-[48vw] lg:w-[38vw] aspect-[4/3]",
    offset: "self-center sm:self-start sm:mt-24",
  },
  {
    src: assetUrl("/groupPhoto/image copy.webp"),
    alt: "Raw live crew energy",
    note: "stay high",
    size: "w-[78vw] sm:w-[50vw] lg:w-[40vw] aspect-[4/3]",
    offset: "self-center sm:self-end sm:mb-20",
  },
];

type GengolandCategory =
  | "all"
  | "apparel"
  | "caps"
  | "cafe"
  | "barbers"
  | "studio";

interface GengolandOffer {
  id: string;
  name: string;
  meta: string;
  category: Exclude<GengolandCategory, "all">;
  image: string;
  featured?: boolean;
  objectPosition?: string;
}

const GENGOLAND_OFFERS: GengolandOffer[] = [
  // Featured 12 (curated 3x4 across Apparel, Caps, Café, Barbers & Studio)
  {
    id: "jacket1",
    name: "Gengo Hoodie V2",
    meta: "Main Store Exclusive",
    category: "apparel",
    image: "/offers/jacket1.webp",
    featured: true,
  },
  {
    id: "shirt1",
    name: "Everyday Gengo Tees",
    meta: "Black / Navy / White",
    category: "apparel",
    image: "/offers/shirt1.webp",
    featured: true,
  },
  {
    id: "jacket6",
    name: "Gengo Classic Hoodie",
    meta: "Black / Navy",
    category: "apparel",
    image: "/offers/jacket6.webp",
    featured: true,
  },
  {
    id: "cap5",
    name: 'Supafly Cap "OG Logo"',
    meta: "PHP 2,300",
    category: "caps",
    image: "/offers/cap5.webp",
    featured: true,
  },
  {
    id: "cap1",
    name: "Gengo Cap · Royal & Black",
    meta: "Embroidered",
    category: "caps",
    image: "/offers/cap1.webp",
    featured: true,
  },
  {
    id: "coffee1",
    name: "Gengo Café · Iced Coffee",
    meta: "Open till 5 AM",
    category: "cafe",
    image: "/offers/coffee1.webp",
    featured: true,
  },
  {
    id: "coffee2",
    name: "Iced Matcha Latte",
    meta: "Gengo Café",
    category: "cafe",
    image: "/offers/coffee2.webp",
    featured: true,
  },
  {
    id: "food1",
    name: "Stacked For Your Cravings",
    meta: "Café Bites",
    category: "cafe",
    image: "/offers/food1.webp",
    featured: true,
  },
  {
    id: "barber1",
    name: "Gengo Barbers",
    meta: "Open till 11 PM",
    category: "barbers",
    image: "/offers/barber1.webp",
    featured: true,
  },
  {
    id: "barber2",
    name: "Freestyle Cut & Design",
    meta: "Gengo Barbers",
    category: "barbers",
    image: "/offers/barber2.webp",
    featured: true,
  },
  {
    id: "barber4",
    name: "In-Store Barber Chair",
    meta: "West Fairview, QC",
    category: "barbers",
    image: "/offers/barber4.webp",
    featured: true,
    objectPosition: "object-center",
  },
  {
    id: "recording1",
    name: "Gengo Recording Studio",
    meta: "Booth & Sessions",
    category: "studio",
    image: "/offers/recording1.webp",
    featured: true,
    objectPosition: "object-center",
  },
  // Additional archive offers (shown in View All or inside their category tab)
  {
    id: "jacket4",
    name: "Gengo Hoodie V2 · Rack",
    meta: "Heavyweight Fleece",
    category: "apparel",
    image: "/offers/jacket4.webp",
  },
  {
    id: "jacket2",
    name: "Gengo V2 · Front Look",
    meta: "Lookbook",
    category: "apparel",
    image: "/offers/jacket2.webp",
    objectPosition: "object-top",
  },
  {
    id: "jacket3",
    name: "Gengo V2 · Back Print",
    meta: "Expressing Greatness",
    category: "apparel",
    image: "/offers/jacket3.webp",
    objectPosition: "object-top",
  },
  {
    id: "jacket5",
    name: "Wear Your Own Style",
    meta: "Hoodie & Cap Fit",
    category: "apparel",
    image: "/offers/jacket5.webp",
    objectPosition: "object-top",
  },
  {
    id: "cap6",
    name: "Supafly OG Cap · Detail",
    meta: "Raised Embroidery",
    category: "caps",
    image: "/offers/cap6.webp",
  },
  {
    id: "cap2",
    name: "Gengo Cap · Stack",
    meta: "Limited Drop",
    category: "caps",
    image: "/offers/cap2.webp",
  },
  {
    id: "cap3",
    name: "Gengo Cap · Lineup",
    meta: "Blue / Black",
    category: "caps",
    image: "/offers/cap3.webp",
  },
  {
    id: "cap4",
    name: "Gengo Cap · Trio",
    meta: "Main Store",
    category: "caps",
    image: "/offers/cap4.webp",
  },
  {
    id: "coffee3",
    name: "Warm Sips · Late Nights",
    meta: "Open till 5 AM",
    category: "cafe",
    image: "/offers/coffee3.webp",
  },
  {
    id: "food2",
    name: "Baked Pasta & Brew Pair",
    meta: "Open till 5 AM",
    category: "cafe",
    image: "/offers/food2.webp",
  },
  {
    id: "barber3",
    name: "Precision In Every Detail",
    meta: "Open till 11 PM",
    category: "barbers",
    image: "/offers/barber3.webp",
    objectPosition: "object-top",
  },
];

const GENGOLAND_TABS: { id: GengolandCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "apparel", label: "Apparel" },
  { id: "caps", label: "Caps" },
  { id: "cafe", label: "Café" },
  { id: "barbers", label: "Barbers" },
  { id: "studio", label: "Studio" },
];

const GENGOLAND_LEFT_LIST: { label: string; category: GengolandCategory }[] = [
  { label: "Hoodies", category: "apparel" },
  { label: "Everyday Tees", category: "apparel" },
  { label: "Gengo Caps", category: "caps" },
  { label: "Supafly OG Cap", category: "caps" },
  { label: "Outerwear", category: "apparel" },
  { label: "Main Store Drops", category: "all" },
];

const GENGOLAND_RIGHT_LIST: { label: string; category: GengolandCategory }[] = [
  { label: "Gengo Café", category: "cafe" },
  { label: "Iced Matcha & Coffee", category: "cafe" },
  { label: "Late-Night Cravings", category: "cafe" },
  { label: "Gengo Barbers", category: "barbers" },
  { label: "Freestyle Cuts", category: "barbers" },
  { label: "Recording Studio", category: "studio" },
];

export default function LandingExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const maskSectionRef = useRef<HTMLElement>(null);
  const brxSectionRef = useRef<HTMLElement>(null);
  const albumSectionRef = useRef<HTMLElement>(null);
  const albumTrackRef = useRef<HTMLDivElement>(null);
  const hitsSectionRef = useRef<HTMLElement>(null);
  const venturesSectionRef = useRef<HTMLElement>(null);
  const gengolandCollectionRef = useRef<HTMLDivElement>(null);
  const gengolandGridRef = useRef<HTMLDivElement>(null);
  const gengolandTabsRef = useRef<HTMLDivElement>(null);
  const gengolandTabIndicatorRef = useRef<HTMLSpanElement>(null);
  const gengolandFlipStateRef = useRef<Flip.FlipState | null>(null);
  const gengolandFlipAnimRef = useRef<gsap.core.Timeline | null>(null);
  const hasMountedCategoryRef = useRef(false);
  const reelSectionRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);
  const [gengolandCategory, setGengolandCategory] =
    useState<GengolandCategory>("all");
  const [showAllOffers, setShowAllOffers] = useState(false);
  const [lightboxOffer, setLightboxOffer] = useState<GengolandOffer | null>(
    null
  );
  const [gengoNear, setGengoNear] = useState(true);
  const gengoNearRef = useRef(true);
  const activeGengoVideoRef = useRef(0);
  const [hitsNear, setHitsNear] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof IntersectionObserver === "undefined"
  );
  const heroVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeHeroVideo, setActiveHeroVideo] = useState(0);
  const gengoVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const gengoVideoStartedRef = useRef(false);
  const [activeGengoVideo, setActiveGengoVideo] = useState(0);
  const [gengoVideoStarted, setGengoVideoStarted] = useState(false);

  // Lazy proximity observers so off-screen <video> decoders don't exhaust mobile RAM/bandwidth
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === maskSectionRef.current) {
            gengoNearRef.current = entry.isIntersecting;
            setGengoNear(entry.isIntersecting);
            if (entry.isIntersecting && !gengoVideoStartedRef.current) {
              gengoVideoStartedRef.current = true;
              setGengoVideoStarted(true);
            }
          } else if (entry.target === hitsSectionRef.current) {
            setHitsNear(entry.isIntersecting);
          }
        });
      },
      { rootMargin: "120% 0px 120% 0px" }
    );

    if (maskSectionRef.current) obs.observe(maskSectionRef.current);
    if (hitsSectionRef.current) obs.observe(hitsSectionRef.current);

    return () => obs.disconnect();
  }, []);

  // Warm-decode all lightweight Exclusive Collection WebPs once so tab switches never flash or lag
  useEffect(() => {
    if (typeof window === "undefined") return;
    const preloaded = GENGOLAND_OFFERS.map((offer) => {
      const img = new window.Image();
      img.src = assetUrl(offer.image);
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
      return img;
    });
    return () => {
      preloaded.length = 0;
    };
  }, []);

  // Close Gengoland lightbox on Escape
  useEffect(() => {
    if (!lightboxOffer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOffer(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOffer]);

  const changeGengolandFilter = (
    nextCategory: GengolandCategory,
    nextShowAll?: boolean
  ) => {
    const resolvedShowAll =
      nextShowAll !== undefined
        ? nextShowAll
        : nextCategory !== "all"
          ? true
          : showAllOffers;

    if (
      nextCategory === gengolandCategory &&
      resolvedShowAll === showAllOffers
    ) {
      return;
    }

    const grid = gengolandGridRef.current;
    if (grid) {
      gengolandFlipAnimRef.current?.progress(1).kill();
      gengolandFlipAnimRef.current = null;
      gengolandFlipStateRef.current = Flip.getState(
        grid.querySelectorAll(".gengoland-offer-item")
      );
    }

    setGengolandCategory(nextCategory);
    setShowAllOffers(resolvedShowAll);
  };

  // Smooth sliding tab underline + GSAP Flip grid rearrangement when Exclusive Collection category changes
  useIsomorphicLayoutEffect(() => {
    const tabsWrap = gengolandTabsRef.current;
    const indicator = gengolandTabIndicatorRef.current;
    if (tabsWrap && indicator) {
      const activeBtn = tabsWrap.querySelector<HTMLButtonElement>(
        `[data-tab-id="${gengolandCategory}"]`
      );
      if (activeBtn) {
        const x = activeBtn.offsetLeft;
        const y = activeBtn.offsetTop + activeBtn.offsetHeight - 1.5;
        const width = activeBtn.offsetWidth;
        if (hasMountedCategoryRef.current) {
          gsap.to(indicator, {
            x,
            y,
            width,
            opacity: 1,
            duration: 0.35,
            ease: "power3.out",
          });
        } else {
          gsap.set(indicator, { x, y, width, opacity: 1 });
        }
      }
    }

    if (!hasMountedCategoryRef.current) {
      hasMountedCategoryRef.current = true;
      return;
    }

    const flipState = gengolandFlipStateRef.current;
    gengolandFlipStateRef.current = null;
    const grid = gengolandGridRef.current;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (flipState && grid && !prefersReduced) {
      const visibleItems = grid.querySelectorAll(
        ".gengoland-offer-item:not(.hidden)"
      );
      gengolandFlipAnimRef.current = Flip.from(flipState, {
        targets: visibleItems,
        duration: 0.45,
        ease: "power3.out",
        stagger: 0.018,
        scale: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.94, y: 12 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.32,
              stagger: 0.018,
              ease: "power2.out",
              clearProps: "opacity,transform",
            }
          ),
        onComplete: () => {
          gengolandFlipAnimRef.current = null;
          ScrollTrigger.refresh();
        },
      });
      return;
    }

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [gengolandCategory, showAllOffers]);
  const brxAudioRef = useRef<HTMLAudioElement | null>(null);
  const brxInZoneRef = useRef(false);
  const brxUserMutedRef = useRef(false);
  const brxAudioMissingRef = useRef(false);
  const brxAudioUnlockedRef = useRef(false);
  const [brxPlaying, setBrxPlaying] = useState(false);
  const [brxNeedsClick, setBrxNeedsClick] = useState(false);
  const [brxAudioMissing, setBrxAudioMissing] = useState(false);
  const hitVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const atgVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const atgAudioRef = useRef<HTMLAudioElement | null>(null);
  const sakinKaVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const sakinKaAudioRef = useRef<HTMLAudioElement | null>(null);
  const puffMeUpAudioRef = useRef<HTMLAudioElement | null>(null);
  const uLostAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeHitRef = useRef(0);
  const atgAudioReadyRef = useRef(false);
  const hitsActiveRef = useRef(false);
  const hitsUserMutedRef = useRef(false);
  const atgAudioUnlockedRef = useRef(false);
  const sakinKaAudioUnlockedRef = useRef(false);
  const puffMeUpAudioUnlockedRef = useRef(false);
  const uLostAudioUnlockedRef = useRef(false);
  const [activeHit, setActiveHit] = useState(0);
  const [activeAtgClip, setActiveAtgClip] = useState(0);
  const [activeSakinKaClip, setActiveSakinKaClip] = useState(0);
  const [hitsActive, setHitsActive] = useState(false);
  const [atgAudioPlaying, setAtgAudioPlaying] = useState(false);
  const [atgNeedsClick, setAtgNeedsClick] = useState(false);
  const [sakinKaAudioPlaying, setSakinKaAudioPlaying] = useState(false);
  const [sakinKaNeedsClick, setSakinKaNeedsClick] = useState(false);
  const [puffMeUpAudioPlaying, setPuffMeUpAudioPlaying] = useState(false);
  const [puffMeUpNeedsClick, setPuffMeUpNeedsClick] = useState(false);
  const [uLostAudioPlaying, setULostAudioPlaying] = useState(false);
  const [uLostNeedsClick, setULostNeedsClick] = useState(false);
  const outroAudioRef = useRef<HTMLAudioElement | null>(null);
  const outroFadeTweenRef = useRef<gsap.core.Tween | null>(null);
  const outroAudioCtxRef = useRef<AudioContext | null>(null);
  const outroGainRef = useRef<GainNode | null>(null);
  const outroInZoneRef = useRef(false);
  const outroUserMutedRef = useRef(false);
  const outroAudioUnlockedRef = useRef(false);
  const [outroPlaying, setOutroPlaying] = useState(false);
  const [outroNeedsClick, setOutroNeedsClick] = useState(false);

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
  // Starts immediately once Section 02 is near/entering view so mobile never shows a black screen inside GENGO
  useEffect(() => {
    activeGengoVideoRef.current = activeGengoVideo;
    gengoVideoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (!gengoNear) {
        video.pause();
        return;
      }
      if (idx === activeGengoVideo) {
        if (video.paused) {
          const playPromise = video.play();
          if (playPromise) {
            playPromise.catch(() => {});
          }
        }
      } else {
        video.pause();
      }
    });
  }, [activeGengoVideo, gengoVideoStarted, gengoNear]);

  // Imperative audio sync for /videos/brx/audio.mp3 (zero race conditions with ScrollTrigger)
  const syncBrxAudio = useRef<() => void>(() => {});
  useEffect(() => {
    syncBrxAudio.current = () => {
      const audio = brxAudioRef.current;
      if (!audio) return;
      const shouldPlay =
        brxInZoneRef.current &&
        !brxUserMutedRef.current &&
        !brxAudioMissingRef.current;

      if (shouldPlay) {
        audio.muted = false;
        audio.volume = 1;
        if (audio.paused) {
          const playPromise = audio.play();
          if (playPromise) {
            playPromise
              .then(() => {
                brxAudioUnlockedRef.current = true;
                setBrxNeedsClick(false);
              })
              .catch(() => {
                setBrxNeedsClick(true);
              });
          }
        }
      } else if (!audio.paused) {
        audio.pause();
      }
    };
  }, []);

  const toggleBrxAudio = () => {
    const audio = brxAudioRef.current;
    if (!audio || brxAudioMissingRef.current) return;

    if (brxPlaying) {
      brxUserMutedRef.current = true;
      audio.pause();
    } else {
      brxUserMutedRef.current = false;
      setBrxNeedsClick(false);
      audio.muted = false;
      audio.volume = 1;
      audio
        .play()
        .then(() => {
          brxAudioUnlockedRef.current = true;
        })
        .catch(() => {
          setBrxNeedsClick(true);
        });
    }
  };

  // Play only the currently active Hit Song background video
  // (including the 7-clip Answer the G sequence and 6-clip Sakin Ka sequence)
  useEffect(() => {
    atgVideoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (hitsActive && hitsNear && activeHit === 0 && idx === activeAtgClip) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });

    sakinKaVideoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (hitsActive && hitsNear && activeHit === 1 && idx === activeSakinKaClip) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });

    hitVideoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (hitsActive && hitsNear && idx === activeHit && idx > 1) {
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeHit, activeAtgClip, activeSakinKaClip, hitsActive, hitsNear]);

  // Imperative audio sync so ScrollTrigger plays/pauses Answer the G & Sakin Ka with zero race conditions
  const syncHitAudio = useRef<() => void>(() => {});
  useEffect(() => {
    syncHitAudio.current = () => {
      const syncTrack = (
        audio: HTMLAudioElement | null,
        shouldPlay: boolean,
        unlockedRef: React.MutableRefObject<boolean>,
        setNeedsClick: React.Dispatch<React.SetStateAction<boolean>>
      ) => {
        if (!audio) return;
        if (shouldPlay) {
          audio.muted = false;
          audio.volume = 1;
          if (audio.paused) {
            const playPromise = audio.play();
            if (playPromise) {
              playPromise
                .then(() => {
                  unlockedRef.current = true;
                  setNeedsClick(false);
                })
                .catch(() => {
                  setNeedsClick(true);
                });
            }
          }
        } else if (!audio.paused) {
          audio.pause();
        }
      };

      const shouldPlayAtg =
        hitsActiveRef.current &&
        atgAudioReadyRef.current &&
        activeHitRef.current === 0 &&
        !hitsUserMutedRef.current;

      const shouldPlaySakinKa =
        hitsActiveRef.current &&
        activeHitRef.current === 1 &&
        !hitsUserMutedRef.current;

      const shouldPlayPuffMeUp =
        hitsActiveRef.current &&
        activeHitRef.current === 2 &&
        !hitsUserMutedRef.current;

      const shouldPlayULost =
        hitsActiveRef.current &&
        activeHitRef.current === 3 &&
        !hitsUserMutedRef.current;

      syncTrack(
        atgAudioRef.current,
        shouldPlayAtg,
        atgAudioUnlockedRef,
        setAtgNeedsClick
      );
      syncTrack(
        sakinKaAudioRef.current,
        shouldPlaySakinKa,
        sakinKaAudioUnlockedRef,
        setSakinKaNeedsClick
      );
      syncTrack(
        puffMeUpAudioRef.current,
        shouldPlayPuffMeUp,
        puffMeUpAudioUnlockedRef,
        setPuffMeUpNeedsClick
      );
      syncTrack(
        uLostAudioRef.current,
        shouldPlayULost,
        uLostAudioUnlockedRef,
        setULostNeedsClick
      );
    };
  }, []);

  // Imperative audio sync for /outro.mp3 (cinematic logarithmic fade-in once horizontal scrolling starts,
  // with Web Audio GainNode fallback for iOS Safari where HTMLAudioElement.volume is read-only)
  const syncOutroAudio = useRef<(forceFade?: boolean) => void>(() => {});
  useEffect(() => {
    const ensureIosGainNode = (audio: HTMLAudioElement): GainNode | null => {
      if (outroGainRef.current) {
        if (outroAudioCtxRef.current?.state === "suspended") {
          outroAudioCtxRef.current.resume().catch(() => {});
        }
        return outroGainRef.current;
      }
      // Only attach Web Audio GainNode when audio.volume is read-only (iOS Safari) AND same-origin
      // so cross-origin CloudFront audio without CORS headers is never silenced.
      audio.volume = 0;
      const volumeReadOnly = audio.volume > 0.01;
      if (!volumeReadOnly) return null;

      try {
        const srcUrl = new URL(
          audio.currentSrc || audio.src,
          window.location.href
        );
        if (srcUrl.origin !== window.location.origin) return null;

        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;

        const ctx = new AudioCtx();
        const source = ctx.createMediaElementSource(audio);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        source.connect(gain);
        gain.connect(ctx.destination);
        outroAudioCtxRef.current = ctx;
        outroGainRef.current = gain;
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        return gain;
      } catch {
        return null;
      }
    };

    const fadeInOutro = (audio: HTMLAudioElement, duration = 2.0) => {
      outroFadeTweenRef.current?.kill();
      outroFadeTweenRef.current = null;
      audio.muted = false;

      const gain = ensureIosGainNode(audio);
      if (gain && outroAudioCtxRef.current) {
        const now = outroAudioCtxRef.current.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(0.0001, now);
      } else {
        audio.volume = 0;
      }

      const startRamp = () => {
        outroAudioUnlockedRef.current = true;
        setOutroNeedsClick(false);
        if (!outroInZoneRef.current || outroUserMutedRef.current) {
          audio.pause();
          audio.volume = 0;
          return;
        }
        if (gain && outroAudioCtxRef.current) {
          const ctx = outroAudioCtxRef.current;
          if (ctx.state === "suspended") {
            ctx.resume().catch(() => {});
          }
          const now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(1, now + duration);
        } else {
          // power2.in produces a natural perceptual (logarithmic) swell from silence to full volume
          outroFadeTweenRef.current = gsap.to(audio, {
            volume: 1,
            duration,
            ease: "power2.in",
          });
        }
      };

      if (!audio.paused) {
        startRamp();
        return;
      }

      const playPromise = audio.play();
      if (playPromise) {
        playPromise.then(startRamp).catch(() => {
          setOutroNeedsClick(true);
        });
      }
    };

    const fadeOutOutro = (audio: HTMLAudioElement, duration = 0.6) => {
      outroFadeTweenRef.current?.kill();
      outroFadeTweenRef.current = null;
      if (audio.paused) {
        audio.volume = 0;
        return;
      }
      const gain = outroGainRef.current;
      const ctx = outroAudioCtxRef.current;
      if (gain && ctx) {
        const now = ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        outroFadeTweenRef.current = gsap.delayedCall(duration, () => {
          if (!outroInZoneRef.current || outroUserMutedRef.current) {
            audio.pause();
          }
        });
      } else {
        outroFadeTweenRef.current = gsap.to(audio, {
          volume: 0,
          duration,
          ease: "power2.out",
          onComplete: () => {
            if (!outroInZoneRef.current || outroUserMutedRef.current) {
              audio.pause();
            }
          },
        });
      }
    };

    syncOutroAudio.current = (forceFade = false) => {
      const audio = outroAudioRef.current;
      if (!audio) return;
      const shouldPlay = outroInZoneRef.current && !outroUserMutedRef.current;

      if (shouldPlay) {
        if (audio.paused || forceFade) {
          fadeInOutro(audio, 2.0);
        }
      } else {
        fadeOutOutro(audio, 0.6);
      }
    };

    return () => {
      outroFadeTweenRef.current?.kill();
      outroFadeTweenRef.current = null;
    };
  }, []);

  const toggleOutroAudio = () => {
    const audio = outroAudioRef.current;
    if (!audio) return;
    if (outroPlaying) {
      outroUserMutedRef.current = true;
      outroFadeTweenRef.current?.kill();
      outroFadeTweenRef.current = null;
      audio.pause();
      audio.volume = 0;
    } else {
      outroUserMutedRef.current = false;
      setOutroNeedsClick(false);
      outroInZoneRef.current = true;
      syncOutroAudio.current(true);
    }
  };

  // Unlock unmuted HTMLAudio (BRX, all 4 Hit Songs, and Outro) on the first click/tap/keypress
  // anywhere on the page using volume=0 unmuted priming so later scroll triggers auto-play with sound
  useEffect(() => {
    const primeAudio = (
      audio: HTMLAudioElement | null,
      unlockedRef: React.MutableRefObject<boolean>,
      shouldPlayNow: () => boolean,
      isMuted: () => boolean,
      onNeedsClickClear: () => void,
      onFadeIn?: (el: HTMLAudioElement) => void
    ) => {
      if (!audio || isMuted()) return;

      if (shouldPlayNow()) {
        if (!audio.paused) return;
        if (onFadeIn) {
          onFadeIn(audio);
          return;
        }
        audio.muted = false;
        audio.volume = 1;
        audio
          .play()
          .then(() => {
            unlockedRef.current = true;
            onNeedsClickClear();
          })
          .catch(() => {});
        return;
      }

      if (unlockedRef.current) return;

      // Use muted=true (not volume=0) so iOS Safari (where audio.volume is read-only)
      // unlocks silently without audible blips
      audio.muted = true;
      audio
        .play()
        .then(() => {
          unlockedRef.current = true;
          if (shouldPlayNow() && !isMuted()) {
            audio.muted = false;
            if (onFadeIn) {
              onFadeIn(audio);
            } else {
              audio.volume = 1;
            }
          } else {
            audio.pause();
            audio.currentTime = 0;
            audio.muted = false;
            audio.volume = onFadeIn ? 0 : 1;
          }
        })
        .catch(() => {
          audio.muted = false;
          audio.volume = onFadeIn ? 0 : 1;
        });
    };

    const unlockOnGesture = () => {
      // Nudge GENGO muted video on phones (e.g. iOS Low Power Mode) so letters never stay black
      if (gengoNearRef.current) {
        const gengoVid = gengoVideoRefs.current[activeGengoVideoRef.current];
        if (gengoVid && gengoVid.paused) {
          gengoVid.play().catch(() => {});
        }
      }
      primeAudio(
        brxAudioRef.current,
        brxAudioUnlockedRef,
        () => brxInZoneRef.current && !brxAudioMissingRef.current,
        () => brxUserMutedRef.current,
        () => setBrxNeedsClick(false)
      );
      primeAudio(
        atgAudioRef.current,
        atgAudioUnlockedRef,
        () =>
          hitsActiveRef.current &&
          atgAudioReadyRef.current &&
          activeHitRef.current === 0,
        () => hitsUserMutedRef.current,
        () => setAtgNeedsClick(false)
      );
      primeAudio(
        sakinKaAudioRef.current,
        sakinKaAudioUnlockedRef,
        () => hitsActiveRef.current && activeHitRef.current === 1,
        () => hitsUserMutedRef.current,
        () => setSakinKaNeedsClick(false)
      );
      primeAudio(
        puffMeUpAudioRef.current,
        puffMeUpAudioUnlockedRef,
        () => hitsActiveRef.current && activeHitRef.current === 2,
        () => hitsUserMutedRef.current,
        () => setPuffMeUpNeedsClick(false)
      );
      primeAudio(
        uLostAudioRef.current,
        uLostAudioUnlockedRef,
        () => hitsActiveRef.current && activeHitRef.current === 3,
        () => hitsUserMutedRef.current,
        () => setULostNeedsClick(false)
      );
      primeAudio(
        outroAudioRef.current,
        outroAudioUnlockedRef,
        () => outroInZoneRef.current,
        () => outroUserMutedRef.current,
        () => setOutroNeedsClick(false),
        () => syncOutroAudio.current(true)
      );
    };

    window.addEventListener("pointerdown", unlockOnGesture, { passive: true });
    window.addEventListener("click", unlockOnGesture, { passive: true });
    window.addEventListener("keydown", unlockOnGesture, { passive: true });
    window.addEventListener("touchstart", unlockOnGesture, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("click", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
      window.removeEventListener("touchstart", unlockOnGesture);
    };
  }, []);

  const activeHitAudioPlaying =
    activeHit === 0
      ? atgAudioPlaying
      : activeHit === 1
        ? sakinKaAudioPlaying
        : activeHit === 2
          ? puffMeUpAudioPlaying
          : activeHit === 3
            ? uLostAudioPlaying
            : false;
  const activeHitNeedsClick =
    activeHit === 0
      ? atgNeedsClick
      : activeHit === 1
        ? sakinKaNeedsClick
        : activeHit === 2
          ? puffMeUpNeedsClick
          : activeHit === 3
            ? uLostNeedsClick
            : false;

  const toggleHitAudio = () => {
    const audioTracks = [
      {
        audio: atgAudioRef.current,
        unlockedRef: atgAudioUnlockedRef,
        setNeedsClick: setAtgNeedsClick,
      },
      {
        audio: sakinKaAudioRef.current,
        unlockedRef: sakinKaAudioUnlockedRef,
        setNeedsClick: setSakinKaNeedsClick,
      },
      {
        audio: puffMeUpAudioRef.current,
        unlockedRef: puffMeUpAudioUnlockedRef,
        setNeedsClick: setPuffMeUpNeedsClick,
      },
      {
        audio: uLostAudioRef.current,
        unlockedRef: uLostAudioUnlockedRef,
        setNeedsClick: setULostNeedsClick,
      },
    ];
    const current = audioTracks[activeHit];
    if (!current?.audio) return;

    if (activeHitAudioPlaying) {
      hitsUserMutedRef.current = true;
      current.audio.pause();
    } else {
      hitsUserMutedRef.current = false;
      current.setNeedsClick(false);
      audioTracks.forEach((track, idx) => {
        if (idx !== activeHit && track.audio && !track.audio.paused) {
          track.audio.pause();
        }
      });
      current.audio.muted = false;
      current.audio.volume = 1;
      current.audio
        .play()
        .then(() => {
          current.unlockedRef.current = true;
        })
        .catch(() => {
          current.setNeedsClick(true);
        });
    }
  };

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

    // Prevent iOS Safari / mobile browser address-bar show/hide from jarring pinned timelines
    ScrollTrigger.config({ ignoreMobileResize: true });

    const cleanupLockFns: (() => void)[] = [];
    let sharedTransitioning = false;

    const attachStepScrollLock = ({
      st,
      labels,
      getStepDuration,
      arrivalTopDuration = 0.32,
      arrivalBottomDuration = 0.32,
      exitTopRollbackDuration = 0,
    }: {
      st: ScrollTrigger;
      labels: readonly string[];
      getStepDuration: (fromStep: number, toStep: number) => number;
      arrivalTopDuration?: number;
      arrivalBottomDuration?: number;
      exitTopRollbackDuration?: number;
    }) => {
      let isOwnTransitioning = false;
      let scrollTween: gsap.core.Tween | null = null;
      let currentStep = 0;
      let cooldownUntil = 0;
      let lastWheelTime = 0;
      let prevWheelAbsDelta = 0;
      let wheelAccum = 0;
      let wheelAccumTimer: number | null = null;
      let settleTimer: number | null = null;
      let touchStartY = 0;
      let touchHandled = false;
      let touchIgnore = false;

      const getStepScrollY = (stepIdx: number): number => {
        const clamped = Math.max(0, Math.min(labels.length - 1, stepIdx));
        const minScroll = Math.ceil(st.start) + 2;
        const maxScroll = Math.floor(st.end) - 2;
        const raw = st.labelToScroll(labels[clamped]);
        return Math.max(minScroll, Math.min(maxScroll, Math.round(raw)));
      };

      const getNearestStep = (scrollY: number): number => {
        let nearest = 0;
        let minDist = Infinity;
        for (let i = 0; i < labels.length; i++) {
          const dist = Math.abs(scrollY - getStepScrollY(i));
          if (dist < minDist) {
            minDist = dist;
            nearest = i;
          }
        }
        return nearest;
      };

      const cancelScrollTween = () => {
        if (scrollTween) {
          scrollTween.kill();
          scrollTween = null;
        }
        if (isOwnTransitioning) {
          isOwnTransitioning = false;
          sharedTransitioning = false;
        }
      };

      const tweenScrollTo = (
        targetY: number,
        duration: number,
        ease = "power2.inOut",
        postCooldownMs = 145
      ) => {
        if (settleTimer !== null) {
          window.clearTimeout(settleTimer);
          settleTimer = null;
        }
        cancelScrollTween();

        isOwnTransitioning = true;
        sharedTransitioning = true;
        wheelAccum = 0;

        const scrollProxy = { y: window.scrollY };
        if (Math.abs(targetY - scrollProxy.y) <= 2) {
          window.scrollTo({
            top: targetY,
            behavior: "instant" as ScrollBehavior,
          });
          ScrollTrigger.update();
          isOwnTransitioning = false;
          sharedTransitioning = false;
          cooldownUntil = performance.now() + postCooldownMs;
          return;
        }

        scrollTween = gsap.to(scrollProxy, {
          y: targetY,
          duration,
          ease,
          overwrite: "auto",
          onUpdate: () => {
            window.scrollTo({
              top: scrollProxy.y,
              behavior: "instant" as ScrollBehavior,
            });
          },
          onComplete: () => {
            window.scrollTo({
              top: targetY,
              behavior: "instant" as ScrollBehavior,
            });
            ScrollTrigger.update();
            scrollTween = null;
            isOwnTransitioning = false;
            sharedTransitioning = false;
            cooldownUntil = performance.now() + postCooldownMs;
          },
        });
      };

      const lockToStep = (
        targetStep: number,
        duration: number,
        ease = "power2.inOut",
        postCooldownMs = 145
      ) => {
        const clamped = Math.max(0, Math.min(labels.length - 1, targetStep));
        currentStep = clamped;
        tweenScrollTo(getStepScrollY(clamped), duration, ease, postCooldownMs);
      };

      const stepDirection = (direction: 1 | -1) => {
        const nextStep = currentStep + direction;
        lockToStep(
          nextStep,
          getStepDuration(currentStep, nextStep),
          "power2.inOut",
          145
        );
      };

      const getNormalizedDeltaY = (e: WheelEvent): number => {
        if (e.deltaMode === 1) return e.deltaY * 32;
        if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
        return e.deltaY;
      };

      const onWheel = (e: WheelEvent) => {
        if (e.ctrlKey) return;
        const dy = getNormalizedDeltaY(e);
        if (Math.abs(dy) < 0.5) return;

        const direction: 1 | -1 = dy > 0 ? 1 : -1;
        const now = performance.now();
        const timeSinceLast = now - lastWheelTime;
        const absDelta = Math.abs(dy);
        const isInertiaTail =
          timeSinceLast < 85 &&
          absDelta <= prevWheelAbsDelta + 4 &&
          absDelta < 45;
        lastWheelTime = now;
        prevWheelAbsDelta = absDelta;

        if (isOwnTransitioning) {
          e.preventDefault();
          return;
        }
        if (sharedTransitioning) return;

        const scrollY = window.scrollY;
        const vh = window.innerHeight || 800;
        const start = st.start;
        const end = st.end;

        // Immediate lock when entering section from above (scrolling down)
        if (
          direction === 1 &&
          scrollY > start - vh * 0.92 &&
          scrollY < start &&
          (scrollY >= start - vh * 0.52 || scrollY + dy >= start - vh * 0.42)
        ) {
          e.preventDefault();
          lockToStep(0, arrivalTopDuration, "power2.out", 130);
          return;
        }

        // Immediate lock when re-entering section from below (scrolling up)
        if (
          direction === -1 &&
          scrollY < end + vh * 0.92 &&
          scrollY > end &&
          (scrollY <= end + vh * 0.52 || scrollY + dy <= end + vh * 0.42)
        ) {
          e.preventDefault();
          lockToStep(labels.length - 1, arrivalBottomDuration, "power2.out", 130);
          return;
        }

        // Active section lock zone
        if (scrollY >= start - 4 && scrollY <= end + 4) {
          currentStep = getNearestStep(scrollY);

          if (
            now < cooldownUntil ||
            (now < cooldownUntil + 380 && isInertiaTail)
          ) {
            e.preventDefault();
            return;
          }

          // Release cleanly at the boundaries so user is never trapped
          if (currentStep === 0 && direction === -1) {
            if (exitTopRollbackDuration > 0 && scrollY > start + 12) {
              e.preventDefault();
              tweenScrollTo(
                Math.floor(start) - 4,
                exitTopRollbackDuration,
                "power2.inOut",
                110
              );
            }
            return;
          }
          if (currentStep === labels.length - 1 && direction === 1) {
            return;
          }

          e.preventDefault();

          if ((wheelAccum > 0 && dy < 0) || (wheelAccum < 0 && dy > 0)) {
            wheelAccum = 0;
          }
          wheelAccum += dy;
          if (wheelAccumTimer !== null) {
            window.clearTimeout(wheelAccumTimer);
          }
          wheelAccumTimer = window.setTimeout(() => {
            wheelAccum = 0;
            wheelAccumTimer = null;
          }, 120);

          if (Math.abs(wheelAccum) >= 12) {
            stepDirection(direction);
          }
        }
      };

      const onTouchStart = (e: TouchEvent) => {
        const target = e.target as HTMLElement | null;
        touchIgnore = Boolean(target?.closest("a, button"));
        touchHandled = false;
        if (e.touches.length > 0) {
          touchStartY = e.touches[0].clientY;
        }
      };

      const onTouchMove = (e: TouchEvent) => {
        if (touchIgnore || e.touches.length === 0) return;

        if (isOwnTransitioning) {
          e.preventDefault();
          return;
        }
        if (sharedTransitioning) return;

        const dy = touchStartY - e.touches[0].clientY;
        if (Math.abs(dy) < 6) return;
        const direction: 1 | -1 = dy > 0 ? 1 : -1;

        const scrollY = window.scrollY;
        const vh = window.innerHeight || 800;
        const start = st.start;
        const end = st.end;

        if (
          direction === 1 &&
          scrollY > start - vh * 0.92 &&
          scrollY < start &&
          scrollY >= start - vh * 0.52
        ) {
          e.preventDefault();
          if (!touchHandled && Math.abs(dy) >= 22) {
            touchHandled = true;
            lockToStep(0, arrivalTopDuration, "power2.out", 130);
          }
          return;
        }

        if (
          direction === -1 &&
          scrollY < end + vh * 0.92 &&
          scrollY > end &&
          scrollY <= end + vh * 0.52
        ) {
          e.preventDefault();
          if (!touchHandled && Math.abs(dy) >= 22) {
            touchHandled = true;
            lockToStep(labels.length - 1, arrivalBottomDuration, "power2.out", 130);
          }
          return;
        }

        if (scrollY >= start - 4 && scrollY <= end + 4) {
          currentStep = getNearestStep(scrollY);

          if (currentStep === 0 && direction === -1) {
            if (exitTopRollbackDuration > 0 && scrollY > start + 12) {
              e.preventDefault();
              if (
                !touchHandled &&
                performance.now() >= cooldownUntil &&
                Math.abs(dy) >= 24
              ) {
                touchHandled = true;
                tweenScrollTo(
                  Math.floor(start) - 4,
                  exitTopRollbackDuration,
                  "power2.inOut",
                  110
                );
              }
            }
            return;
          }
          if (currentStep === labels.length - 1 && direction === 1) {
            return;
          }

          e.preventDefault();
          if (
            !touchHandled &&
            performance.now() >= cooldownUntil &&
            Math.abs(dy) >= 24
          ) {
            touchHandled = true;
            stepDirection(direction);
          }
        }
      };

      const onTouchEnd = () => {
        touchHandled = false;
        touchIgnore = false;
      };

      const onKeyDown = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement | null;
        if (
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable)
        ) {
          return;
        }

        let direction: 1 | -1 | 0 = 0;
        if (
          e.key === "ArrowDown" ||
          e.key === "PageDown" ||
          (e.key === " " && !e.shiftKey)
        ) {
          direction = 1;
        } else if (
          e.key === "ArrowUp" ||
          e.key === "PageUp" ||
          (e.key === " " && e.shiftKey)
        ) {
          direction = -1;
        }
        if (direction === 0) return;

        const scrollY = window.scrollY;
        if (scrollY < st.start - 4 || scrollY > st.end + 4) return;

        if (isOwnTransitioning) {
          e.preventDefault();
          return;
        }
        if (sharedTransitioning) return;

        currentStep = getNearestStep(scrollY);
        if (currentStep === 0 && direction === -1) {
          if (exitTopRollbackDuration > 0 && scrollY > st.start + 12) {
            e.preventDefault();
            tweenScrollTo(
              Math.floor(st.start) - 4,
              exitTopRollbackDuration,
              "power2.inOut",
              110
            );
          }
          return;
        }
        if (currentStep === labels.length - 1 && direction === 1) {
          return;
        }

        e.preventDefault();
        stepDirection(direction);
      };

      // Fallback settle snap if user drags the scrollbar manually and releases mid-transition
      const onScrollSettle = () => {
        if (sharedTransitioning) return;
        if (settleTimer !== null) {
          window.clearTimeout(settleTimer);
          settleTimer = null;
        }
        const scrollY = window.scrollY;
        if (scrollY < st.start + 8 || scrollY > st.end - 8) return;
        settleTimer = window.setTimeout(() => {
          settleTimer = null;
          if (sharedTransitioning) return;
          const y = window.scrollY;
          if (y < st.start + 8 || y > st.end - 8) return;
          const nearest = getNearestStep(y);
          if (Math.abs(y - getStepScrollY(nearest)) > 10) {
            lockToStep(nearest, 0.36, "power2.out", 100);
          }
        }, 220);
      };

      const onHashChange = () => cancelScrollTween();

      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd, { passive: true });
      window.addEventListener("touchcancel", onTouchEnd, { passive: true });
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("scroll", onScrollSettle, { passive: true });
      window.addEventListener("hashchange", onHashChange);

      cleanupLockFns.push(() => {
        cancelScrollTween();
        if (wheelAccumTimer !== null) window.clearTimeout(wheelAccumTimer);
        if (settleTimer !== null) window.clearTimeout(settleTimer);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("touchcancel", onTouchEnd);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("scroll", onScrollSettle);
        window.removeEventListener("hashchange", onHashChange);
      });
    };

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
         01. HERO — Subtle background zoom (SUPAFLY title stays static)
      ================================================================ */
      gsap.from(".hero-bg", {
        scale: 1.18,
        opacity: 0,
        duration: 1.35,
        ease: "power4.out",
      });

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
          .to(".hero-eyebrow", { yPercent: -120, opacity: 0, ease: "none" }, 0);
      }

      /* ================================================================
         02. MASKED STENCIL PORTAL — Massive Zoom-Through "FLY" Letters
         (Inspo: image copy 3.png — "TIME" full-bleed cutout stencil)
      ================================================================ */
      if (maskSectionRef.current) {
        const isMobileViewport = () => window.innerWidth < 768;

        const maskTl = gsap.timeline({
          scrollTrigger: {
            trigger: maskSectionRef.current,
            start: "top top",
            end: () => (isMobileViewport() ? "+=165%" : "+=230%"),
            pin: true,
            scrub: isMobileViewport() ? 1.25 : 1.15,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!gengoVideoStartedRef.current && self.progress >= 0) {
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
          // Cap mobile scale to 11 so mobile Safari avoids giant mask rasterization stutter
          .fromTo(
            ".mask-svg-plate",
            { scale: 1, transformOrigin: "50% 45%" },
            {
              scale: () => (isMobileViewport() ? 11 : 18),
              transformOrigin: "50% 45%",
              duration: 1.25,
              ease: "power2.in",
            },
            0.25
          )
          .fromTo(
            ".mask-svg-plate",
            { autoAlpha: 1 },
            { autoAlpha: 0, duration: 0.25 },
            1.25
          )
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
         02B. ORIGIN CHAPTER — "BEFORE HE BECAME SUPAFLY, HE WAS BRX"
         Act 1: Origin statement
         Act 2A: Balaclava + headphones enters BIG & centered first
         Act 2B: Smoothly glides left & shrinks while right-side text ("This is one of the songs that BRX made") & BKB audio bar reveal
         Act 3: "AND THE REST IS HISTORY." bridge into the Albums section
      ================================================================ */
      if (brxSectionRef.current) {
        const brxEl = brxSectionRef.current;
        const brxArtEl = brxEl.querySelector<HTMLElement>(".brx-bkb-art");

        const getBrxArtMetrics = () => {
          if (!brxArtEl) return { dx: 0, dy: 0, bigScale: 1.35 };
          let rx = brxArtEl.offsetWidth / 2;
          let ry = brxArtEl.offsetHeight / 2;
          let node: HTMLElement | null = brxArtEl;
          while (node && node !== brxEl) {
            rx += node.offsetLeft;
            ry += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
          }
          const w = brxArtEl.offsetWidth || 300;
          const isMobile = brxEl.clientWidth < 768;
          const targetBig = isMobile
            ? Math.min(brxEl.clientWidth * 1.28, brxEl.clientHeight * 0.78, 640)
            : Math.min(brxEl.clientWidth * 0.94, brxEl.clientHeight * 0.95, 940);
          return {
            dx: brxEl.clientWidth / 2 - rx,
            dy: brxEl.clientHeight / 2 - ry,
            bigScale: Math.max(targetBig / w, isMobile ? 1.38 : 1.55),
          };
        };

        const brxTl = gsap.timeline({
          scrollTrigger: {
            trigger: brxEl,
            start: "top top",
            end: () => (window.innerWidth < 768 ? "+=310%" : "+=460%"),
            pin: true,
            scrub: window.innerWidth < 768 ? 1.25 : 1.2,
            invalidateOnRefresh: true,
            onEnter: () => {
              brxInZoneRef.current = true;
              syncBrxAudio.current();
            },
            onEnterBack: () => {
              brxInZoneRef.current = true;
              syncBrxAudio.current();
            },
            onUpdate: (self) => {
              const inZone = self.progress <= 0.78;
              if (brxInZoneRef.current !== inZone) {
                brxInZoneRef.current = inZone;
              }
              syncBrxAudio.current();
            },
            onLeave: () => {
              brxInZoneRef.current = false;
              syncBrxAudio.current();
            },
            onLeaveBack: () => {
              brxInZoneRef.current = false;
              syncBrxAudio.current();
            },
          },
        });

        // Act 1 (0.0 -> 1.1): "but / BEFORE HE BECAME SUPAFLY, HE WAS BRX."
        brxTl
          .fromTo(
            ".brx-statement-line",
            { yPercent: 60, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.14,
              duration: 0.65,
              ease: "power3.out",
            },
            0
          )
          .fromTo(
            ".brx-act-1",
            { yPercent: 0, opacity: 1 },
            { yPercent: -24, opacity: 0, duration: 0.45, ease: "power2.in" },
            1.0
          )
          // Act 2A (1.2 -> 2.1): Balaclava + headphones appears FIRST, big & dead-center
          .fromTo(
            ".brx-act-2",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.15 },
            1.2
          )
          .fromTo(
            brxArtEl,
            {
              x: () => getBrxArtMetrics().dx,
              y: () => getBrxArtMetrics().dy + 48,
              scale: () => getBrxArtMetrics().bigScale * 0.88,
              opacity: 0,
            },
            {
              x: () => getBrxArtMetrics().dx,
              y: () => getBrxArtMetrics().dy,
              scale: () => getBrxArtMetrics().bigScale,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
            },
            1.25
          )
          // Act 2B (2.3 -> 3.5): Smoothly glides to the left side while shrinking,
          // and reveals the right-side copy ("This is one of the songs that BRX made")
          .to(
            brxArtEl,
            {
              x: 0,
              y: 0,
              scale: 1,
              duration: 1.2,
              ease: "power2.inOut",
            },
            2.3
          )
          .fromTo(
            ".brx-era-copy",
            { x: 36, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.7,
              ease: "power3.out",
            },
            2.7
          )
          // Hold on the left artwork + right story, then fade out cleanly
          .to(
            ".brx-act-2",
            { yPercent: -16, autoAlpha: 0, duration: 0.5, ease: "power2.in" },
            4.1
          )
          // Act 3 (4.4 -> 5.45): "AND THE REST IS HISTORY." bridge into Albums
          .fromTo(
            ".brx-act-3",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.15 },
            4.4
          )
          .fromTo(
            ".brx-history-title",
            { scale: 0.88, opacity: 0, yPercent: 22 },
            {
              scale: 1.04,
              opacity: 1,
              yPercent: 0,
              duration: 0.85,
              ease: "power3.out",
            },
            4.45
          )
          .fromTo(
            ".brx-history-meta",
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.45 },
            4.7
          )
          .to({}, { duration: 0.45 }, 5.1);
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
          section.clientHeight * (section.clientWidth < 640 ? 0.53 : 0.46) -
          getRestCenter(covers[idx]).y;
        const heroScale = (idx: number) => {
          const isMobile = section.clientWidth < 640;
          const targetSize = isMobile
            ? Math.min(section.clientWidth * 0.64, section.clientHeight * 0.36, 260)
            : Math.min(section.clientWidth * 0.56, 370);
          return targetSize / getRestCenter(covers[idx]).w;
        };

        const albumTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => (window.innerWidth < 768 ? "+=470%" : "+=680%"),
            pin: true,
            scrub: window.innerWidth < 768 ? 1.0 : 1.4,
            invalidateOnRefresh: true,
            snap: {
              snapTo: "labelsDirectional",
              duration: { min: 0.85, max: 1.9 },
              delay: 0.14,
              ease: "sine.inOut",
            },
          },
        });

        albumTl.addLabel("album-start", 0);

        // Stage 1 (0.0 -> 1.0): Bakasakali launches massively from far bottom-left off-screen
        // (100% hidden before scrolling starts) and slams into its center poster stance
        albumTl
          .fromTo(
            ".album-slide-0-title",
            { scale: 0.84, letterSpacing: "-0.06em", xPercent: 0, yPercent: 10, opacity: 0 },
            {
              scale: 1.14,
              letterSpacing: "0.02em",
              xPercent: 0,
              yPercent: 0,
              opacity: 1,
              duration: 1.0,
              ease: "power2.out",
            },
            0
          )
          .fromTo(
            ".album-slide-0-char",
            { yPercent: 115, rotateZ: -6, opacity: 0 },
            {
              yPercent: 0,
              rotateZ: 0,
              opacity: 1,
              stagger: 0.035,
              duration: 0.6,
              ease: "power3.out",
            },
            0.08
          )
          .fromTo(
            covers[0],
            {
              x: () => centerX(0) - section.clientWidth * 0.9,
              y: () => centerY(0) + section.clientHeight * 1.15,
              scale: () => heroScale(0) * 2.35,
              rotate: -22,
            },
            {
              x: () => centerX(0),
              y: () => centerY(0),
              scale: () => heroScale(0),
              rotate: 0,
              duration: 0.98,
              ease: "power3.out",
            },
            0.02
          )
          .fromTo(
            covers[0],
            { opacity: 0 },
            { opacity: 1, duration: 0.26, ease: "power2.out" },
            0.02
          )
          .fromTo(
            ".album-slide-0-aura",
            { scale: 0.6, opacity: 0 },
            { scale: 1.3, opacity: 0.85, duration: 0.9, ease: "none" },
            0.12
          )
          .fromTo(
            ".album-slide-0-meta",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.45 },
            0.5
          )
          // Lock point 1: Bakasakali centered poster stance
          .addLabel("album-0", 1.05)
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
            ".album-slide-0-title",
            {
              xPercent: -18,
              scale: 0.92,
              opacity: 0.15,
              duration: 0.9,
              ease: "power2.in",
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
            { scale: 0.84, letterSpacing: "0.26em", xPercent: 22, opacity: 0.25 },
            {
              scale: 1.14,
              letterSpacing: "0.12em",
              xPercent: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power2.out",
            },
            1.35
          )
          .fromTo(
            ".album-slide-1-char",
            { yPercent: 115, rotateZ: 6, opacity: 0 },
            {
              yPercent: 0,
              rotateZ: 0,
              opacity: 1,
              stagger: 0.055,
              duration: 0.65,
              ease: "power3.out",
            },
            1.45
          )
          .fromTo(
            ".album-slide-1-meta",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: "power2.out" },
            1.85
          )
          // Lock point 2: "8" centered poster stance
          .addLabel("album-1", 2.55)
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
            ".album-slide-1-title",
            {
              xPercent: -18,
              scale: 0.92,
              opacity: 0.15,
              duration: 0.9,
              ease: "power2.in",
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
            { scale: 0.84, letterSpacing: "0.14em", xPercent: 22, opacity: 0.25 },
            {
              scale: 1.12,
              letterSpacing: "0.02em",
              xPercent: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power2.out",
            },
            2.85
          )
          .fromTo(
            ".album-slide-2-char",
            { yPercent: 115, rotateZ: -6, opacity: 0 },
            {
              yPercent: 0,
              rotateZ: 0,
              opacity: 1,
              stagger: 0.038,
              duration: 0.65,
              ease: "power3.out",
            },
            2.95
          )
          .fromTo(
            ".album-slide-2-meta",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: "power2.out" },
            3.35
          )
          // Lock point 3: "GRA GRA G10CSHEEP" centered poster stance
          .addLabel("album-2", 4.05)
          // Stage 3 (4.2 -> 5.45): ZERO CUT!
          // Backdrop fades smoothly while the exact G10CSHEEP cover glides to the right column
          // and the exact 8 & Bakasakali covers catch up smoothly from the left!
          .to(
            ".album-slide-2-title",
            {
              yPercent: -24,
              scale: 1.22,
              opacity: 0,
              duration: 0.6,
              ease: "power2.in",
            },
            4.2
          )
          .fromTo(
            ".album-backdrop-stage",
            { opacity: 1 },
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
          // Stage 4 (5.35 -> 8.1): Hairlines draw, album titles rise, and songs cascade
          // immediately below each cover in one continuous lock directly after the last album cover
          .fromTo(
            ".trio-divider",
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "left center",
              stagger: 0.09,
              duration: 0.45,
              ease: "power2.out",
            },
            5.35
          )
          .fromTo(
            ".trio-heading",
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              stagger: 0.09,
              duration: 0.45,
              ease: "power3.out",
            },
            5.4
          );

        // Continuous waterfall reveal of every song in each album right after the covers settle
        [0, 1, 2].forEach((colIdx) => {
          albumTl.fromTo(
            `.trio-col-${colIdx}-track`,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.55,
              ease: "sine.out",
            },
            5.65 + colIdx * 0.17
          );
        });

        // Lock point 4: immediately locks straight from the last album cover to all songs revealed
        albumTl
          .addLabel("albums-songs", 8.1)
          .to({}, { duration: 0.6 }, 8.1)
          .addLabel("albums-end", 8.7);
      }

      /* ================================================================
         04. HIT SONGS — SCROLL-SCRUBBED TEXT SHUFFLE -> GLIDE TO LEFT & SHRINK
         1) "selected cuts" / "HIT SONGS" shuffles centered into "67M+ views" / "ANSWER THE G"
         2) Glides smoothly to the left side & shrinks to small letters to highlight the MV
         3) Shuffles smoothly through Sakin Ka -> Puff Me Up -> U Lost in the left lockup
      ================================================================ */
      if (hitsSectionRef.current) {
        const hitsEl = hitsSectionRef.current;
        const kickerSlot = hitsEl.querySelector<HTMLElement>(".hits-kicker-slot");
        const headingSlot = hitsEl.querySelector<HTMLElement>(".hits-heading-slot");
        const kickerText = hitsEl.querySelector<HTMLElement>(".hits-kicker-text");
        const headingText = hitsEl.querySelector<HTMLElement>(".hits-heading-text");

        const hitsState = {
          dock: 0, // 0 = centered, 1 = flush left
          kickerSeg: 0, // 0..4 (0=intro, 1..4=songs)
          headingSeg: 0,
        };

        const syncHitsText = () => {
          if (kickerText && kickerSlot) {
            const seg = Math.min(Math.max(hitsState.kickerSeg, 0), HIT_SLOTS.length - 1);
            const baseIdx = Math.min(Math.floor(seg), HIT_SLOTS.length - 2);
            const localP = seg - baseIdx;
            const nextStr = shuffleInterpolate(
              HIT_SLOTS[baseIdx].kicker,
              HIT_SLOTS[baseIdx + 1].kicker,
              localP,
              SHUFFLE_CHARS_LOWER
            );
            if (kickerText.textContent !== nextStr) {
              kickerText.textContent = nextStr;
            }
            const centerX = Math.max(
              (kickerSlot.clientWidth - kickerText.offsetWidth) / 2,
              0
            );
            gsap.set(kickerText, { x: centerX * (1 - hitsState.dock) });
          }

          if (headingText && headingSlot) {
            const seg = Math.min(Math.max(hitsState.headingSeg, 0), HIT_SLOTS.length - 1);
            const baseIdx = Math.min(Math.floor(seg), HIT_SLOTS.length - 2);
            const localP = seg - baseIdx;
            const nextStr = shuffleInterpolate(
              HIT_SLOTS[baseIdx].heading,
              HIT_SLOTS[baseIdx + 1].heading,
              localP,
              SHUFFLE_CHARS_UPPER
            );
            if (headingText.textContent !== nextStr) {
              headingText.textContent = nextStr;
            }
            const centerX = Math.max(
              (headingSlot.clientWidth - headingText.offsetWidth) / 2,
              0
            );
            gsap.set(headingText, { x: centerX * (1 - hitsState.dock) });
          }
        };

        // Initialize centered intro strings
        syncHitsText();

        const hitsTl = gsap.timeline({
          onUpdate: syncHitsText,
          scrollTrigger: {
            trigger: hitsEl,
            start: "top top",
            end: () => (window.innerWidth < 768 ? "+=320%" : "+=440%"),
            pin: true,
            scrub: 0.12,
            invalidateOnRefresh: true,
            onRefresh: syncHitsText,
            onEnter: () => {
              hitsActiveRef.current = true;
              atgAudioReadyRef.current = true;
              setHitsActive(true);
              syncHitAudio.current();
            },
            onEnterBack: () => {
              hitsActiveRef.current = true;
              setHitsActive(true);
              syncHitAudio.current();
            },
            onLeave: () => {
              hitsActiveRef.current = false;
              atgAudioReadyRef.current = false;
              setHitsActive(false);
              syncHitAudio.current();
            },
            onLeaveBack: () => {
              hitsActiveRef.current = false;
              atgAudioReadyRef.current = false;
              setHitsActive(false);
              syncHitAudio.current();
            },
            onUpdate: (self) => {
              const p = self.progress;
              const nextIdx =
                p < 0.37 ? 0 : p < 0.59 ? 1 : p < 0.8 ? 2 : 3;
              if (activeHitRef.current !== nextIdx) {
                activeHitRef.current = nextIdx;
                setActiveHit(nextIdx);
              }
              const inAtgAudio = p < 0.37;
              if (atgAudioReadyRef.current !== inAtgAudio) {
                atgAudioReadyRef.current = inAtgAudio;
              }
              syncHitAudio.current();
            },
          },
        });

        // Label 0: Intro lock ("selected cuts" / "HIT SONGS")
        hitsTl.addLabel("hits-intro", 0);

        // Transition 0 -> 1: Text shuffles into "67M+ views" / "ANSWER THE G" AT THE SAME TIME
        // as it glides from center to the left side & shrinks to spotlight the MV
        hitsTl
          .fromTo(
            ".hit-slide-0",
            { clipPath: "inset(50% 0% 50% 0%)", opacity: 0.45 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.9,
              ease: "sine.inOut",
            },
            0
          )
          .to(
            hitsState,
            {
              kickerSeg: 1,
              duration: 1.5,
              ease: "none",
            },
            0.05
          )
          .to(
            hitsState,
            {
              headingSeg: 1,
              duration: 1.55,
              ease: "none",
            },
            0.05
          )
          .to(
            hitsState,
            {
              dock: 1,
              duration: 1.6,
              ease: "sine.inOut",
            },
            0.05
          )
          .to(
            ".hits-stage-box",
            {
              y: () =>
                hitsEl.clientHeight * (hitsEl.clientWidth < 640 ? 0.22 : 0.27),
              duration: 1.6,
              ease: "sine.inOut",
            },
            0.05
          )
          .to(
            kickerSlot,
            {
              scale: () => (hitsEl.clientWidth < 640 ? 0.8 : 0.7),
              y: () => (hitsEl.clientWidth < 640 ? 6 : 12),
              transformOrigin: "left bottom",
              duration: 1.6,
              ease: "sine.inOut",
            },
            0.05
          )
          .to(
            headingSlot,
            {
              scale: () => (hitsEl.clientWidth < 640 ? 0.55 : 0.3),
              transformOrigin: "left top",
              duration: 1.6,
              ease: "sine.inOut",
            },
            0.05
          )
          .fromTo(
            ".hits-video-scrim",
            { opacity: 1 },
            {
              opacity: 0.12,
              duration: 1.45,
              ease: "power2.out",
            },
            0.08
          )
          .fromTo(
            ".hits-bottom-bar",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            1.05
          )
          .fromTo(
            ".hits-subline",
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
            1.15
          )
          // Lock point for Hit 01 ("ANSWER THE G") — full MV + left-docked title settled
          .addLabel("hit-0", 1.7);

        // Crisp vertical curtain wipes & flush-left text shuffles: Hit 01 -> 02 -> 03 -> 04
        [1, 2, 3].forEach((songIdx) => {
          const t = 1.75 + (songIdx - 1) * 1.05;
          const nextSeg = songIdx + 1;

          hitsTl
            .fromTo(
              `.hit-slide-${songIdx}`,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.9,
                ease: "sine.inOut",
              },
              t
            )
            .to(
              hitsState,
              {
                kickerSeg: nextSeg,
                duration: 0.8,
                ease: "none",
              },
              t + 0.08
            )
            .to(
              hitsState,
              {
                headingSeg: nextSeg,
                duration: 0.9,
                ease: "none",
              },
              t + 0.08
            )
            // Lock point for each hit song once its curtain & text shuffle finish
            .addLabel(`hit-${songIdx}`, t + 1.0);
        });

        // Tiny tail hold so hitsTl.duration() extends past the final headingSeg tween
        // (guarantees hit-3 settles at exact seg=4.0 -> "U LOST?" with zero trailing scramble)
        hitsTl.to({}, { duration: 0.08 }, 4.85);

        // Immediate step-locked scroll controller for Hit Songs:
        // Captures arrival immediately once the section enters the viewport and steps
        // cleanly between hits with zero snap delay & snappier transitions.
        if (hitsTl.scrollTrigger) {
          attachStepScrollLock({
            st: hitsTl.scrollTrigger,
            labels: ["hits-intro", "hit-0", "hit-1", "hit-2", "hit-3"],
            arrivalTopDuration: 0.32,
            arrivalBottomDuration: 0.32,
            getStepDuration: (fromStep, toStep) => {
              const isIntroTransition =
                (fromStep === 0 && toStep === 1) ||
                (fromStep === 1 && toStep === 0);
              return isIntroTransition ? 0.82 : 0.6;
            },
          });
        }
      }

      /* ================================================================
         04A. VENTURES BRIDGE — "WHILE BEING A MUSIC ARTIST..."
         Massive pinned scroll choreography: sweeps from opposite sides & foreground scale,
         holds dead-center, then splits apart into Gengoland Main Store
      ================================================================ */
      if (venturesSectionRef.current) {
        const venturesTl = gsap.timeline({
          scrollTrigger: {
            trigger: venturesSectionRef.current,
            start: "top top",
            end: () => (window.innerWidth < 768 ? "+=120%" : "+=175%"),
            pin: true,
            scrub: window.innerWidth < 768 ? 1.25 : 1.2,
            invalidateOnRefresh: true,
          },
        });

        venturesTl
          .fromTo(
            ".ventures-kicker",
            { xPercent: -45, y: -110, scale: 1.45, rotate: -14, opacity: 0 },
            {
              xPercent: 0,
              y: 0,
              scale: 1,
              rotate: -2,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
            },
            0
          )
          .fromTo(
            ".ventures-line-1",
            { xPercent: -95, scale: 1.45, skewX: -12, opacity: 0 },
            {
              xPercent: 0,
              scale: 1,
              skewX: 0,
              opacity: 1,
              duration: 0.78,
              ease: "power3.out",
            },
            0.05
          )
          .fromTo(
            ".ventures-line-2",
            { xPercent: 95, scale: 1.45, skewX: 12, opacity: 0 },
            {
              xPercent: 0,
              scale: 1,
              skewX: 0,
              opacity: 1,
              duration: 0.78,
              ease: "power3.out",
            },
            0.14
          )
          .fromTo(
            ".ventures-line-3",
            { scale: 2.25, yPercent: 110, letterSpacing: "0.2em", opacity: 0 },
            {
              scale: 1,
              yPercent: 0,
              letterSpacing: "-0.04em",
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
            },
            0.22
          )
          .fromTo(
            ".business-sticker",
            { scale: 2.2, y: -16, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              stagger: 0.065,
              duration: 0.42,
              ease: "back.out(2.1)",
            },
            0.64
          )
          .fromTo(
            ".ventures-meta",
            { y: 65, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.55,
              ease: "power3.out",
            },
            0.55
          )
          // Dramatic split-apart exit as user moves into Gengoland Main Store
          .to(
            ".ventures-line-1",
            { xPercent: -40, opacity: 0, duration: 0.45, ease: "power2.in" },
            1.45
          )
          .to(
            ".ventures-line-2",
            { xPercent: 40, opacity: 0, duration: 0.45, ease: "power2.in" },
            1.45
          )
          .to(
            ".ventures-line-3",
            { scale: 1.35, yPercent: -24, opacity: 0, duration: 0.48, ease: "power2.in" },
            1.45
          )
          .to(
            ".ventures-kicker, .ventures-meta",
            { y: -36, opacity: 0, duration: 0.4, ease: "power2.in" },
            1.42
          );
      }

      /* ================================================================
         05. HORIZONTAL CINEMA REEL + FINALE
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
            end: () =>
              `+=${getScrollDistance() + window.innerHeight * (window.innerWidth < 768 ? 0.35 : 0.6)}`,
            pin: true,
            scrub: window.innerWidth < 768 ? 1.25 : 1.15,
            invalidateOnRefresh: true,
            onEnter: () => {
              outroInZoneRef.current = true;
              syncOutroAudio.current();
            },
            onEnterBack: () => {
              outroInZoneRef.current = true;
              syncOutroAudio.current();
            },
            onLeaveBack: () => {
              outroInZoneRef.current = false;
              syncOutroAudio.current();
            },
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
              end: () =>
                `+=${getScrollDistance() + window.innerHeight * (window.innerWidth < 768 ? 0.35 : 0.6)}`,
              scrub: window.innerWidth < 768 ? 1.25 : 1.15,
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

    // Velocity-capped, silky smooth wheel/trackpad scroll limiter
    // Registered AFTER attachStepScrollLock so Hit Songs step-locking always takes priority
    {
      let isWheelDriven = false;
      let currentY = window.scrollY;
      let targetY = window.scrollY;
      const WHEEL_MULTIPLIER = 0.5;
      const MAX_EVENT_DELTA = 58; // px cap per wheel event
      const MAX_LOOKAHEAD = 320; // cap backlog so fast flicks settle promptly
      const MAX_SPEED_PX_PER_SEC = 780; // hard max glide velocity (slow & controlled)
      const DAMPING = 5.0; // smooth exponential easing rate

      const cancelSmoothWheel = () => {
        isWheelDriven = false;
        currentY = window.scrollY;
        targetY = window.scrollY;
      };

      const getMaxScroll = () =>
        Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );

      const onSmoothWheel = (e: WheelEvent) => {
        if (e.defaultPrevented || sharedTransitioning || e.ctrlKey) {
          cancelSmoothWheel();
          return;
        }
        // Ignore predominantly horizontal trackpad swipes or open lightbox modals
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        if (document.querySelector('[role="dialog"]')) return;

        let rawDelta = e.deltaY;
        if (e.deltaMode === 1) rawDelta *= 32;
        else if (e.deltaMode === 2) rawDelta *= window.innerHeight;
        if (Math.abs(rawDelta) < 0.5) return;

        e.preventDefault();

        const scaled = Math.max(
          -MAX_EVENT_DELTA,
          Math.min(MAX_EVENT_DELTA, rawDelta * WHEEL_MULTIPLIER)
        );

        if (!isWheelDriven) {
          currentY = window.scrollY;
          targetY = currentY;
          isWheelDriven = true;
        }

        const maxScroll = getMaxScroll();
        const nextTarget = targetY + scaled;
        const clampedToLookahead = Math.max(
          currentY - MAX_LOOKAHEAD,
          Math.min(currentY + MAX_LOOKAHEAD, nextTarget)
        );
        targetY = Math.max(0, Math.min(maxScroll, clampedToLookahead));
      };

      const onTick = (_time: number, deltaTime: number) => {
        if (!isWheelDriven) return;
        if (sharedTransitioning) {
          cancelSmoothWheel();
          return;
        }

        const dt = Math.min(Math.max(deltaTime / 1000, 0.001), 0.05);
        const maxScroll = getMaxScroll();
        targetY = Math.max(0, Math.min(maxScroll, targetY));

        const diff = targetY - currentY;
        if (Math.abs(diff) < 0.35) {
          currentY = targetY;
          window.scrollTo({
            top: currentY,
            behavior: "instant" as ScrollBehavior,
          });
          ScrollTrigger.update();
          isWheelDriven = false;
          return;
        }

        const alpha = 1 - Math.exp(-DAMPING * dt);
        const rawStep = diff * alpha;
        const maxStep = MAX_SPEED_PX_PER_SEC * dt;
        const step = Math.max(-maxStep, Math.min(maxStep, rawStep));
        currentY = Math.max(0, Math.min(maxScroll, currentY + step));

        window.scrollTo({
          top: currentY,
          behavior: "instant" as ScrollBehavior,
        });
        ScrollTrigger.update();
      };

      const onCancelKey = (e: KeyboardEvent) => {
        if (
          e.key === "ArrowDown" ||
          e.key === "ArrowUp" ||
          e.key === "PageDown" ||
          e.key === "PageUp" ||
          e.key === "Home" ||
          e.key === "End" ||
          e.key === " "
        ) {
          cancelSmoothWheel();
        }
      };

      gsap.ticker.add(onTick);
      window.addEventListener("wheel", onSmoothWheel, { passive: false });
      window.addEventListener("pointerdown", cancelSmoothWheel, {
        passive: true,
      });
      window.addEventListener("touchstart", cancelSmoothWheel, {
        passive: true,
      });
      window.addEventListener("keydown", onCancelKey, { passive: true });
      window.addEventListener("resize", cancelSmoothWheel, { passive: true });

      cleanupLockFns.push(() => {
        gsap.ticker.remove(onTick);
        window.removeEventListener("wheel", onSmoothWheel);
        window.removeEventListener("pointerdown", cancelSmoothWheel);
        window.removeEventListener("touchstart", cancelSmoothWheel);
        window.removeEventListener("keydown", onCancelKey);
        window.removeEventListener("resize", cancelSmoothWheel);
      });
    }

    return () => {
      cleanupLockFns.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative bg-black text-[#F2EFE9]">
      {/* Top 2px Monochrome Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 left-0 right-0 z-50 h-[2px] origin-left scale-x-0 bg-[#F2EFE9]"
      />

      {/* Film Grain Overlay (hidden on phones to avoid expensive SVG feTurbulence recompositing) */}
      <div
        aria-hidden="true"
        className="poster-grain pointer-events-none fixed inset-0 z-30 hidden sm:block"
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
                preload={
                  idx === 0 ||
                  idx === activeHeroVideo ||
                  idx === (activeHeroVideo + 1) % HERO_VIDEOS.length
                    ? "auto"
                    : "none"
                }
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

          {/* Bottom-Left Poster Typography Lockup (safe-area aware on iPhone) */}
          <div className="relative z-10 flex flex-1 flex-col items-start justify-end px-5 pb-[max(2.5rem,calc(env(safe-area-inset-bottom)+1.5rem))] text-left sm:px-10 sm:pb-10">
            <p className="hero-eyebrow mb-2 text-[10px] font-bold uppercase tracking-[0.32em] text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-sm sm:tracking-[0.38em]">
              GREENHOUSE RECORDS · MANILA
            </p>

            <div className="relative select-none">
              <h1 className="hero-word font-sans whitespace-nowrap text-[clamp(3.1rem,15vw,12.5rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-white [-webkit-text-stroke:0.032em_#FFFFFF] [paint-order:stroke_fill] drop-shadow-[0_14px_40px_rgba(0,0,0,0.92)]">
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
                src={gengoNear || idx === 0 ? src : undefined}
                poster={idx === 0 ? GENGO_POSTER : undefined}
                autoPlay={idx === 0}
                muted
                playsInline
                preload={
                  gengoNear || idx === 0
                    ? idx === activeGengoVideo
                      ? "auto"
                      : "metadata"
                    : "none"
                }
                onLoadedData={(e) => {
                  if (gengoNear && idx === activeGengoVideo && e.currentTarget.paused) {
                    e.currentTarget.play().catch(() => {});
                  }
                }}
                onEnded={() => {
                  if (gengoNear && idx === activeGengoVideo) {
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
              src={assetUrl("/groupPhoto/image copy 4.webp")}
              alt="FIVERS and GENGO street formation"
              fill
              sizes="100vw"
              className="object-cover object-[50%_38%] grayscale contrast-[1.1]"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>

          {/* Supafly Biography Reveal over the Playing Video */}
          <div className="mask-reveal-quote pointer-events-none absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent px-5 pb-[max(2.5rem,calc(env(safe-area-inset-bottom)+1.5rem))] opacity-0 sm:px-12 sm:pb-16 lg:px-16">
            <div className="max-w-3xl text-left">
              <h2 className="text-[clamp(1.6rem,6.6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
                BRIX JAMES ADO-AN &quot;SUPAFLY&quot;
              </h2>
              <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-[#F2EFE9]/90 drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)] sm:mt-4 sm:text-base lg:text-lg">
                Filipino hip-hop artist, singer, and songwriter representing{" "}
                <span className="font-bold text-white">Greenhouse Records</span>{" "}
                and the{" "}
                <span className="font-bold text-white">FIVERS / GENGO</span>{" "}
                collective. Known for fusing raw street lyricism with smooth
                melodic cadence, he cemented his mark with the 2022 album{" "}
                <span className="italic text-white">Bakasakali</span> and
                standout releases across the contemporary Pinoy rap scene.
              </p>
              <span className="font-lacquer mt-3 inline-block -rotate-1 text-sm text-[#F2EFE9]/80 sm:mt-4 sm:text-xl">
                greenhouse records · gengo
              </span>
            </div>
          </div>

          {/* Solid Monochrome Stencil Mask Plate with Giant "GENGO" Cutout (responsive mobile + desktop viewBox) */}
          <div className="mask-svg-plate pointer-events-none absolute inset-0 z-20">
            {/* Mobile Portrait SVG so the full word GENGO spans edge-to-edge cleanly on phones */}
            <svg
              className="h-full w-full sm:hidden"
              viewBox="0 0 600 1000"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <mask id="gengo-cutout-mask-mobile">
                  <rect width="600" height="1000" fill="white" />
                  <text
                    x="50%"
                    y="55%"
                    textAnchor="middle"
                    fill="black"
                    fontWeight="900"
                    fontSize="218"
                    letterSpacing="-6"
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
                width="600"
                height="1000"
                fill="#F2EFE9"
                mask="url(#gengo-cutout-mask-mobile)"
              />
            </svg>

            {/* Desktop & Tablet Widescreen SVG */}
            <svg
              className="hidden h-full w-full sm:block"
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
            SECTION 02B — ORIGIN: "BEFORE HE BECAME SUPAFLY, HE WAS BRX"
            Plays BRX-era track, shows monochrome image placeholder, bridges with
            "AND THE REST IS HISTORY." directly into the Albums section
        ================================================================ */}
        <section
          id="brx"
          ref={brxSectionRef}
          className="relative h-[100svh] w-full overflow-hidden border-t border-white/12 bg-black text-[#F2EFE9] motion-reduce:h-auto"
        >
          {/* BRX audio track at public/videos/brx/audio.mp3 */}
          <audio
            ref={brxAudioRef}
            src={mediaUrl("/videos/brx/audio.mp3")}
            loop
            preload="metadata"
            onPlay={() => {
              setBrxPlaying(true);
              setBrxNeedsClick(false);
            }}
            onPause={() => setBrxPlaying(false)}
            onCanPlay={() => {
              brxAudioMissingRef.current = false;
              setBrxAudioMissing(false);
            }}
            onError={() => {
              brxAudioMissingRef.current = true;
              setBrxAudioMissing(true);
              setBrxPlaying(false);
            }}
          />

          {/* ACT 1: Opening Statement */}
          <div className="brx-act-1 pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center motion-reduce:relative motion-reduce:py-24">
            <span className="brx-statement-line font-lacquer mb-3 -rotate-2 text-base text-[#F2EFE9]/70 sm:mb-4 sm:text-2xl">
              but
            </span>
            <h2 className="flex flex-col items-center text-[clamp(2.2rem,10.2vw,9.5rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F2EFE9]">
              <span className="brx-statement-line">BEFORE HE BECAME</span>
              <span className="brx-statement-line text-[#F2EFE9]/25 line-through decoration-white/35 decoration-[2px] sm:decoration-[3px]">
                SUPAFLY,
              </span>
              <span className="brx-statement-line text-white">
                HE WAS BRX.
              </span>
            </h2>
          </div>

          {/* ACT 2: Big Centered Balaclava + Headphones -> Glides Left & Shrinks -> Right-Side BRX Story */}
          <div className="brx-act-2 invisible absolute inset-0 z-20 flex items-center px-5 py-4 opacity-0 sm:px-10 sm:py-8 lg:px-16 motion-reduce:visible motion-reduce:relative motion-reduce:opacity-100">
            <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-2 sm:gap-5 md:grid-cols-12 md:gap-10 lg:gap-14">
              {/* Left (6 cols): Starts BIG & DEAD-CENTER, then glides smoothly here */}
              <div className="flex justify-center md:col-span-6">
                <div className="brx-bkb-art relative aspect-square w-[min(94vw,52svh)] max-w-[440px] shrink-0 will-change-transform sm:w-[min(86vw,54svh)] sm:max-w-[500px] md:w-full md:max-w-[540px]">
                  <Image
                    src={assetUrl(
                      "/brx/White and Red Typography Simple Music Channel Youtube Thumbnail.webp"
                    )}
                    alt="Matte-black headphones framing a centered knit balaclava for BKB by BRX"
                    fill
                    sizes="(max-width: 768px) 84vw, 940px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Right (6 cols): Reveals after artwork moves left */}
              <div className="md:col-span-6">
                <span className="brx-era-copy font-lacquer inline-block -rotate-2 text-base text-[#F2EFE9]/75 sm:text-2xl">
                  bkb · brx
                </span>
                <h3 className="brx-era-copy mt-2 text-[clamp(1.65rem,6.6vw,5.2rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-white sm:mt-3">
                  THIS IS ONE OF THE SONGS THAT BRX MADE.
                </h3>
                <p className="brx-era-copy mt-3 max-w-xl text-xs leading-relaxed text-[#F2EFE9]/75 sm:mt-5 sm:text-base lg:text-lg">
                  Raw, stripped-down, and unfiltered — before he ever became{" "}
                  <span className="font-bold text-white">Supafly</span>, tracks
                  like <span className="font-bold text-white">BKB</span> laid
                  the foundation.
                </p>

                {/* Minimal Hairline Audio Bar (zero cards) */}
                <div className="brx-era-copy mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-b border-white/20 py-3 sm:mt-8 sm:gap-4 sm:py-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-4 items-end gap-[3px] sm:h-5"
                    >
                      {[0, 0.18, 0.36, 0.12].map((delay, barIdx) => (
                        <span
                          key={barIdx}
                          style={{
                            animationDelay: `${delay}s`,
                            animationPlayState: brxPlaying
                              ? "running"
                              : "paused",
                          }}
                          className={`w-[2px] bg-white transition-opacity ${
                            brxPlaying
                              ? "animate-eq h-full opacity-100"
                              : "h-1.5 opacity-35"
                          }`}
                        />
                      ))}
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white sm:text-xs sm:tracking-[0.24em]">
                        {brxPlaying ? "NOW PLAYING · BKB — BRX" : "BKB — BRX"}
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#F2EFE9]/50 sm:text-[10px] sm:tracking-[0.18em]">
                        {brxAudioMissing
                          ? "Add audio file at public/videos/brx/audio.mp3"
                          : brxNeedsClick
                            ? "Tap to listen"
                            : brxPlaying
                              ? "Playing"
                              : "Paused"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-6">
                    <a
                      href={BRX_YOUTUBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-[#F2EFE9]/60 pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2EFE9] transition-opacity hover:opacity-60 sm:text-xs sm:tracking-[0.24em]"
                    >
                      YouTube ↗
                    </a>
                    {!brxAudioMissing && (
                      <button
                        type="button"
                        onClick={toggleBrxAudio}
                        className="cursor-pointer border-b border-white pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-60 sm:text-xs sm:tracking-[0.24em]"
                      >
                        {brxPlaying ? "Pause ❚❚" : "Play Track ▶"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ACT 3: Bridge Into The Albums ("AND THE REST IS HISTORY.") */}
          <div className="brx-act-3 invisible pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-black px-5 text-center opacity-0 motion-reduce:visible motion-reduce:relative motion-reduce:py-24 motion-reduce:opacity-100">
            <span className="brx-history-meta font-lacquer mb-3 -rotate-2 text-base text-[#F2EFE9]/75 sm:text-2xl">
              from brx to supafly...
            </span>
            <h2 className="brx-history-title text-[clamp(2.25rem,11vw,11rem)] font-black uppercase leading-[0.86] tracking-[-0.035em] text-white">
              <span className="block whitespace-nowrap">AND THE REST</span>
              <span className="block whitespace-nowrap">IS HISTORY.</span>
            </h2>
            <p className="brx-history-meta mt-6 text-[10px] font-bold uppercase tracking-[0.3em] text-[#F2EFE9]/60 sm:mt-8 sm:text-[11px] sm:tracking-[0.34em]">
              THE ALBUMS ↓
            </p>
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
                  className="relative flex h-full w-[100vw] shrink-0 flex-col items-center justify-between overflow-hidden px-6 pt-[17svh] pb-[11svh] sm:justify-center sm:py-0"
                >
                  {/* Ambient monochrome radial mist (hidden on phones to protect GPU FPS) */}
                  <div
                    aria-hidden="true"
                    className={`album-slide-${idx}-aura pointer-events-none absolute top-1/2 left-1/2 hidden h-[58vw] max-h-[680px] w-[58vw] max-w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:block`}
                    style={{
                      background:
                        "radial-gradient(circle, rgba(242,239,233,0.18) 0%, rgba(242,239,233,0.05) 55%, rgba(0,0,0,0) 75%)",
                    }}
                  />

                  {/* Mobile: credit + album title sit cleanly above the cover; sm+: stays centered behind cover */}
                  <div className="relative z-10 flex flex-col items-center text-center sm:contents">
                    {/* Top credit */}
                    <p
                      className={`album-slide-${idx}-meta relative z-10 mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F2EFE9]/75 sm:mb-3 sm:text-sm sm:tracking-[0.34em]`}
                    >
                      {idx === 1
                        ? "Because & Supafly Present"
                        : "Greenhouse Records Presents"}
                    </p>

                    {/* Colossal condensed title (above the cover on mobile, behind the cover on desktop/tablet) */}
                    <h2
                      aria-label={album.watermark}
                      className={`album-slide-${idx}-title pointer-events-none select-none overflow-hidden py-[0.12em] -my-[0.12em] whitespace-nowrap text-center text-[clamp(2.4rem,12.5vw,4.2rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-[#F2EFE9] will-change-transform sm:text-[clamp(3.2rem,17vw,17rem)] sm:leading-[0.82]`}
                    >
                      {album.watermark.split("").map((char, charIdx) => (
                        <span
                          key={`${album.index}-${charIdx}`}
                          aria-hidden="true"
                          className={`album-slide-${idx}-char inline-block will-change-transform`}
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                    </h2>
                  </div>

                  {/* Minimal bottom credit + links */}
                  <div
                    className={`album-slide-${idx}-meta pointer-events-auto relative z-10 flex flex-col items-center gap-3 text-center sm:mt-52 sm:gap-4`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F2EFE9]/80 sm:text-sm sm:tracking-[0.34em]">
                      {album.year} · Official Album · {album.index} / 03
                    </p>
                    <div className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2EFE9] sm:gap-8 sm:text-xs sm:tracking-[0.26em]">
                      <a
                        href={album.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-[#F2EFE9]/60 pb-1 transition-opacity hover:opacity-60"
                      >
                        Spotify ↗
                      </a>
                      <a
                        href={album.youtubeUrl}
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
          <div className="pointer-events-none relative z-20 flex h-full w-full items-center px-3 py-4 sm:px-8 sm:py-6 lg:px-14">
            <div className="mx-auto grid w-full max-w-[1400px] grid-cols-3 gap-2.5 sm:gap-7 lg:gap-12">
              {ALBUMS.map((album, colIdx) => (
                <article key={album.title} className="flex min-w-0 flex-col">
                  {/* Single live album cover — glides from full-screen poster stance straight into this slot */}
                  <div
                    className={`live-album-cover-${colIdx} pointer-events-auto relative aspect-square w-full max-w-[230px] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.95)] will-change-transform`}
                  >
                    <Image
                      src={album.cover}
                      alt={`${album.title} album cover`}
                      fill
                      sizes="(max-width: 768px) 64vw, 380px"
                      className="object-cover"
                    />
                  </div>

                  {/* Album Title & Year (appears once all 3 covers stand side by side) */}
                  <div className="trio-heading invisible pointer-events-auto mt-2 flex items-baseline justify-between gap-1 opacity-0 motion-reduce:visible motion-reduce:opacity-100 sm:mt-3 sm:gap-2">
                    <h3 className="truncate text-[11px] font-black uppercase leading-none tracking-[-0.02em] text-white sm:text-xl lg:text-2xl">
                      {album.title}
                    </h3>
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                      <a
                        href={album.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-white/40 pb-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#F2EFE9]/80 transition-opacity hover:opacity-60 sm:text-[10px] sm:tracking-[0.18em]"
                      >
                        Spotify ↗
                      </a>
                      <a
                        href={album.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-white/40 pb-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#F2EFE9]/80 transition-opacity hover:opacity-60 sm:text-[10px] sm:tracking-[0.18em]"
                      >
                        YT ↗
                      </a>
                      <span className="hidden font-mono text-[10px] tracking-[0.18em] text-[#F2EFE9]/55 lg:inline lg:text-xs">
                        {album.year}
                      </span>
                    </div>
                  </div>

                  {/* Sweeping hairline divider */}
                  <div className="trio-divider mt-1.5 mb-1.5 h-px w-full origin-left scale-x-0 bg-white/25 motion-reduce:scale-x-100 sm:mt-2 sm:mb-2" />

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
                        className={`trio-col-${colIdx}-track group flex items-baseline gap-1 py-[2.5px] opacity-0 motion-reduce:opacity-100 sm:gap-3 sm:py-[4px] lg:py-[5px]`}
                      >
                        <span className="w-3 shrink-0 font-mono text-[8px] tracking-[0.06em] text-[#F2EFE9]/40 transition-colors group-hover:text-white sm:w-4 sm:text-[10px] sm:tracking-[0.12em]">
                          {track.num}
                        </span>
                        <div className="flex min-w-0 flex-1 items-baseline gap-2">
                          <span className="truncate text-[9px] font-bold uppercase tracking-[0.01em] text-[#F2EFE9] transition-colors group-hover:text-white sm:shrink-0 sm:text-xs lg:text-[13px]">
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
            SECTION 04 — HIT SONGS (MORPHING VIEWS & TITLES + CINEMA CURTAINS)
            "selected cuts" -> views · "HIT SONGS" -> song title
            01 Answer the G (videos/answer the G/1..7.mp4) · 02 Sakin Ka (videos/sakin ka/1..6.mp4) · 03 Puff Me Up · 04 U Lost
        ================================================================ */}
        <section
          id="hits"
          ref={hitsSectionRef}
          className="relative h-[100svh] w-full overflow-hidden border-t border-white/12 bg-black text-[#F2EFE9] motion-reduce:h-auto"
        >
          {/* Answer the G audio track — starts playing when Hit 01 appears */}
          <audio
            ref={atgAudioRef}
            src={mediaUrl("/videos/answer the G/audio.mp3")}
            loop
            preload="metadata"
            onPlay={() => {
              setAtgAudioPlaying(true);
              setAtgNeedsClick(false);
            }}
            onPause={() => setAtgAudioPlaying(false)}
          />

          {/* Sakin Ka audio track — starts playing when Hit 02 appears */}
          <audio
            ref={sakinKaAudioRef}
            src={mediaUrl("/videos/sakin ka/audio.mp3")}
            loop
            preload="metadata"
            onPlay={() => {
              setSakinKaAudioPlaying(true);
              setSakinKaNeedsClick(false);
            }}
            onPause={() => setSakinKaAudioPlaying(false)}
          />

          {/* Puff Me Up audio track — starts playing when Hit 03 appears */}
          <audio
            ref={puffMeUpAudioRef}
            src={mediaUrl("/videos/puff me up/audio.mp3")}
            loop
            preload="metadata"
            onPlay={() => {
              setPuffMeUpAudioPlaying(true);
              setPuffMeUpNeedsClick(false);
            }}
            onPause={() => setPuffMeUpAudioPlaying(false)}
          />

          {/* U lost? audio track — starts playing when Hit 04 appears */}
          <audio
            ref={uLostAudioRef}
            src={mediaUrl("/videos/u lostt/audio.mp3")}
            loop
            preload="metadata"
            onPlay={() => {
              setULostAudioPlaying(true);
              setULostNeedsClick(false);
            }}
            onPause={() => setULostAudioPlaying(false)}
          />

          {/* Layer 1: 4 Stacked Full-Bleed Video Curtains (sources attached lazily when near viewport) */}
          {HIT_SONGS.map((song, idx) => (
            <div
              key={song.title}
              style={{ zIndex: 10 + idx }}
              className={`hit-slide-${idx} pointer-events-none absolute inset-0 overflow-hidden bg-black motion-reduce:hidden`}
            >
              {idx === 0 ? (
                ANSWER_THE_G_VIDEOS.map((src, clipIdx) => {
                  const shouldLoad =
                    hitsNear &&
                    (clipIdx === activeAtgClip ||
                      clipIdx === (activeAtgClip + 1) % ANSWER_THE_G_VIDEOS.length);
                  return (
                    <video
                      key={src}
                      ref={(el) => {
                        atgVideoRefs.current[clipIdx] = el;
                      }}
                      src={shouldLoad ? src : undefined}
                      muted
                      playsInline
                      preload={shouldLoad ? (clipIdx === activeAtgClip ? "auto" : "metadata") : "none"}
                      onEnded={() => {
                        if (hitsActive && activeHit === 0 && clipIdx === activeAtgClip) {
                          setActiveAtgClip(
                            (prev) => (prev + 1) % ANSWER_THE_G_VIDEOS.length
                          );
                        }
                      }}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                        clipIdx === activeAtgClip ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  );
                })
              ) : idx === 1 ? (
                SAKIN_KA_VIDEOS.map((src, clipIdx) => {
                  const shouldLoad =
                    hitsNear &&
                    (clipIdx === activeSakinKaClip ||
                      clipIdx === (activeSakinKaClip + 1) % SAKIN_KA_VIDEOS.length);
                  return (
                    <video
                      key={src}
                      ref={(el) => {
                        sakinKaVideoRefs.current[clipIdx] = el;
                      }}
                      src={shouldLoad ? src : undefined}
                      muted
                      playsInline
                      preload={shouldLoad ? (clipIdx === activeSakinKaClip ? "auto" : "metadata") : "none"}
                      onEnded={() => {
                        if (hitsActive && activeHit === 1 && clipIdx === activeSakinKaClip) {
                          setActiveSakinKaClip(
                            (prev) => (prev + 1) % SAKIN_KA_VIDEOS.length
                          );
                        }
                      }}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                        clipIdx === activeSakinKaClip ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  );
                })
              ) : (
                <video
                  ref={(el) => {
                    hitVideoRefs.current[idx] = el;
                  }}
                  src={hitsNear ? song.video : undefined}
                  muted
                  loop
                  playsInline
                  preload={hitsNear ? "metadata" : "none"}
                  className="h-full w-full object-cover"
                />
              )}
              <div className="hits-video-scrim absolute inset-0 bg-black/40" />
            </div>
          ))}

          {/* Layer 2: Shared Transforming Typography Stage
              Starts centered & monumental -> letter-by-letter transition -> glides left & shrinks to spotlight the MV */}
          <div className="relative z-30 flex h-full w-full flex-col justify-between px-5 pt-8 pb-[max(2rem,calc(env(safe-area-inset-bottom)+1rem))] sm:px-12 sm:py-12 lg:px-16 motion-reduce:hidden">
            {/* Clean Top Row (top-left empty, minimal year on top-right) */}
            <div className="flex items-center justify-end text-[11px] font-bold uppercase tracking-[0.3em] text-[#F2EFE9]/75">
              <span>{HIT_SONGS[activeHit]?.year}</span>
            </div>

            {/* Shuffling Text Stage (starts centered -> shuffles -> glides left & shrinks to highlight MV) */}
            <div className="hits-stage-box relative my-auto flex w-full flex-col items-start will-change-transform">
              {/* Top Line: shuffles "selected cuts" -> "~92.4M streams" -> "~74.5M streams" -> "~69.8M streams" -> "~58.7M streams" */}
              <div className="hits-kicker-slot relative h-9 w-full will-change-transform sm:h-14">
                <span className="hits-kicker-text font-lacquer absolute inset-y-0 left-0 flex w-fit items-center -rotate-1 whitespace-nowrap text-lg text-[#F2EFE9]/95 sm:text-3xl">
                  {HIT_SLOTS[0].kicker}
                </span>
              </div>

              {/* Main Line: shuffles "HIT SONGS" -> "ANSWER THE G" -> "SAKIN KA" -> "PUFF ME UP" -> "U LOST?" */}
              <div className="hits-heading-slot relative mt-1 h-[clamp(3rem,13vw,13.5rem)] w-full will-change-transform">
                <h2 className="hits-heading-text absolute inset-y-0 left-0 flex w-fit items-center whitespace-nowrap text-[clamp(2.1rem,11.5vw,12.5rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-white">
                  {HIT_SLOTS[0].heading}
                </h2>
              </div>

              {/* Optional feat / track note directly under the docked heading */}
              <p className="hits-subline pointer-events-none absolute top-[4.65rem] left-0 max-w-2xl text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2EFE9]/75 opacity-0 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:top-[calc(4.25rem+clamp(1.1rem,4vw,4.3rem))] sm:text-xs sm:tracking-[0.2em]">
                {HIT_SONGS[activeHit]?.subtitle ?? ""}
              </p>
            </div>

            {/* Minimal Bottom Row: Streaming Links + 4-Step Progress Ticks */}
            <div className="hits-bottom-bar flex items-center justify-between gap-3 border-t border-white/15 pt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2EFE9] opacity-0 sm:pt-5 sm:text-xs sm:tracking-[0.26em]">
              <div className="flex items-center gap-5 sm:gap-8">
                <a
                  href={
                    HIT_SONGS[activeHit]?.spotifyUrl ??
                    "https://open.spotify.com/artist/7k4KUVFc27j05vXrcJ58ih"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-[#F2EFE9]/60 pb-1 transition-opacity hover:opacity-60"
                >
                  Spotify ↗
                </a>
                <a
                  href={
                    HIT_SONGS[activeHit]?.youtubeUrl ??
                    "https://www.youtube.com/channel/UC8zBHpUlyjXmMiAw5Sb4JSw"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-[#F2EFE9]/60 pb-1 transition-opacity hover:opacity-60"
                >
                  YouTube ↗
                </a>
              </div>

              <div className="flex items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={toggleHitAudio}
                  className="flex cursor-pointer items-center gap-2 border-b border-[#F2EFE9]/60 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-65 sm:gap-2.5 sm:text-xs sm:tracking-[0.22em]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-3.5 items-end gap-[2px]"
                  >
                    {[0, 0.2, 0.35].map((delay, i) => (
                      <span
                        key={i}
                        style={{
                          animationDelay: `${delay}s`,
                          animationPlayState: activeHitAudioPlaying
                            ? "running"
                            : "paused",
                        }}
                        className={`w-[2px] bg-white ${
                          activeHitAudioPlaying
                            ? "animate-eq h-full opacity-100"
                            : "h-1 opacity-40"
                        }`}
                      />
                    ))}
                  </span>
                  <span>
                    {activeHitAudioPlaying
                      ? "Mute"
                      : activeHitNeedsClick
                        ? "Tap For Audio ▶"
                        : "Play Audio ▶"}
                  </span>
                </button>

                <div
                  aria-hidden="true"
                  className="hidden items-center gap-2 sm:flex"
                >
                  {HIT_SONGS.map((s, tickIdx) => (
                    <span
                      key={s.index}
                      className={`h-[2px] transition-all duration-300 ${
                        tickIdx === activeHit
                          ? "w-10 bg-white"
                          : "w-4 bg-white/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reduced-Motion Accessible Fallback */}
          <div className="hidden flex-col divide-y divide-white/15 px-6 py-16 motion-reduce:flex sm:px-12">
            {HIT_SONGS.map((song) => (
              <div
                key={`rm-${song.title}`}
                className="flex flex-col items-center py-12 text-center"
              >
                <span className="font-lacquer text-xl text-[#F2EFE9]/80">
                  {song.streams}
                </span>
                <h2 className="mt-2 text-5xl font-black uppercase tracking-[-0.04em] text-white sm:text-7xl">
                  {song.title}
                </h2>
                {song.subtitle && (
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE9]/70">
                    {song.subtitle}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            SECTION 04A — VENTURES BRIDGE (MUSIC ARTIST -> BUSINESS VENTURES)
            Full-screen pinned monochrome typographic transition from Hit Songs into Gengoland
        ================================================================ */}
        <section
          id="ventures"
          ref={venturesSectionRef}
          className="relative flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden border-t border-white/12 bg-black px-5 py-24 text-center text-[#F2EFE9] sm:px-12 motion-reduce:h-auto motion-reduce:py-36"
        >
          <div className="ventures-stage flex flex-col items-center will-change-transform">
            <span className="ventures-kicker font-lacquer mb-4 inline-block -rotate-2 text-lg text-[#F2EFE9]/75 will-change-transform sm:mb-5 sm:text-3xl">
              while being a music artist...
            </span>

            <h2 className="flex flex-col items-center text-[clamp(1.85rem,8.4vw,8rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F2EFE9]">
              <span className="ventures-line-1 inline-block whitespace-nowrap will-change-transform">
                SUPAFLY ALSO STEPPED
              </span>
              <span className="ventures-line-2 inline-block whitespace-nowrap text-[#F2EFE9] will-change-transform">
                INTO MULTIPLE
              </span>
              <span className="ventures-line-3 relative z-10 mt-[0.06em] inline-block whitespace-nowrap text-white will-change-transform">
                <span className="relative inline-block">
                  BUSINESS
                  {/* 1. Clothing Sticker (Oversized Streetwear Hoodie) — top-left of B */}
                  <span
                    aria-hidden="true"
                    className="business-sticker pointer-events-none absolute -top-[0.44em] -left-[0.34em] z-20 block h-[0.76em] w-[0.76em] will-change-transform"
                  >
                    <svg
                      viewBox="0 0 80 80"
                      className="h-full w-full -rotate-[14deg] drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
                    >
                      {/* Die-cut vinyl backing */}
                      <path
                        d="M27 12 C32 6 48 6 53 12 L68 23 L75 43 L62 49 L57 38 L57 69 L23 69 L23 38 L18 49 L5 43 L12 23 Z"
                        fill="#F2EFE9"
                        stroke="#F2EFE9"
                        strokeWidth="8"
                        strokeLinejoin="round"
                      />
                      {/* Hoodie silhouette */}
                      <path
                        d="M27 14 C32 8 48 8 53 14 L66 24 L72 42 L61 47 L56 35 L56 67 L24 67 L24 35 L19 47 L8 42 L14 24 Z"
                        fill="#141416"
                      />
                      {/* Hood opening & drawstrings */}
                      <path
                        d="M31 15 C34 22 46 22 49 15"
                        fill="none"
                        stroke="#F2EFE9"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <line x1="36" y1="20" x2="35" y2="33" stroke="#F2EFE9" strokeWidth="2.2" strokeLinecap="round" />
                      <line x1="44" y1="20" x2="45" y2="33" stroke="#F2EFE9" strokeWidth="2.2" strokeLinecap="round" />
                      {/* Kangaroo pocket & hem rib */}
                      <path
                        d="M30 48 L50 48 L52 60 L28 60 Z"
                        fill="#232328"
                        stroke="#F2EFE9"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      <line x1="25" y1="64" x2="55" y2="64" stroke="#F2EFE9" strokeOpacity="0.45" strokeWidth="1.6" />
                      {/* Chest G mark */}
                      <text
                        x="47"
                        y="39"
                        textAnchor="middle"
                        fill="#F2EFE9"
                        fontSize="10"
                        fontWeight="900"
                        fontFamily="sans-serif"
                      >
                        G
                      </text>
                    </svg>
                  </span>

                  {/* 2. Cap Sticker (Structured Snapback / OG Cap) — perched above S/I */}
                  <span
                    aria-hidden="true"
                    className="business-sticker pointer-events-none absolute -top-[0.48em] left-[27%] z-20 block h-[0.68em] w-[0.84em] will-change-transform"
                  >
                    <svg
                      viewBox="0 0 92 72"
                      className="h-full w-full rotate-[10deg] drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
                    >
                      {/* Die-cut vinyl backing */}
                      <path
                        d="M14 45 C14 21 30 11 49 11 C65 11 76 22 76 41 C83 43 87 48 84 53 C77 60 54 61 18 55 C11 54 11 48 14 45 Z"
                        fill="#F2EFE9"
                        stroke="#F2EFE9"
                        strokeWidth="8"
                        strokeLinejoin="round"
                      />
                      {/* Top button */}
                      <circle cx="47" cy="12" r="3.2" fill="#111111" />
                      {/* Crown */}
                      <path
                        d="M17 44 C17 22 31 13 48 13 C64 13 74 24 74 42 Z"
                        fill="#1D4ED8"
                      />
                      {/* Crown seam */}
                      <path
                        d="M47 13 C42 23 41 33 41 43"
                        fill="none"
                        stroke="#0B1F5E"
                        strokeWidth="2"
                      />
                      {/* Visor / Brim */}
                      <path
                        d="M16 44 C38 39 67 39 82 47 C84 49 82 53 77 55 C62 59 35 58 17 52 C14 50 14 46 16 44 Z"
                        fill="#111111"
                      />
                      <path
                        d="M23 48 C43 45 64 45 77 50"
                        fill="none"
                        stroke="#F2EFE9"
                        strokeOpacity="0.45"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      {/* Embroidered G hit */}
                      <text
                        x="31"
                        y="35"
                        textAnchor="middle"
                        fill="#F2EFE9"
                        fontSize="15"
                        fontWeight="900"
                        fontFamily="sans-serif"
                      >
                        G
                      </text>
                    </svg>
                  </span>

                  {/* 3. Jorts Sticker (Baggy Streetwear Denim Jorts) — bottom-left under U/S */}
                  <span
                    aria-hidden="true"
                    className="business-sticker pointer-events-none absolute -bottom-[0.48em] left-[9%] z-20 block h-[0.76em] w-[0.76em] will-change-transform"
                  >
                    <svg
                      viewBox="0 0 80 80"
                      className="h-full w-full rotate-[9deg] drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
                    >
                      {/* Die-cut vinyl backing */}
                      <path
                        d="M15 11 L65 11 L71 68 L44 68 L40 43 L36 68 L9 68 Z"
                        fill="#F2EFE9"
                        stroke="#F2EFE9"
                        strokeWidth="8"
                        strokeLinejoin="round"
                      />
                      {/* Denim body */}
                      <path
                        d="M16 12 L64 12 L69 67 L44 67 L40 41 L36 67 L11 67 Z"
                        fill="#3B6EA5"
                      />
                      {/* Waistband & belt loops */}
                      <rect x="16" y="12" width="48" height="8" fill="#2A5380" />
                      <rect x="24" y="12" width="3.5" height="9" fill="#1D3A5A" />
                      <rect x="38.2" y="12" width="3.5" height="9" fill="#1D3A5A" />
                      <rect x="52.5" y="12" width="3.5" height="9" fill="#1D3A5A" />
                      {/* Button & fly */}
                      <circle cx="40" cy="16" r="1.8" fill="#F2EFE9" />
                      <path
                        d="M40 20 L40 34 C40 37 37 38 35 38"
                        fill="none"
                        stroke="#F2EFE9"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      {/* Front scoop pockets + cargo side pocket */}
                      <path
                        d="M16 25 C22 25 26 22 28 20"
                        fill="none"
                        stroke="#F2EFE9"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M64 25 C58 25 54 22 52 20"
                        fill="none"
                        stroke="#F2EFE9"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <rect
                        x="51"
                        y="36"
                        width="13"
                        height="15"
                        rx="1.5"
                        fill="#2E5B8B"
                        stroke="#F2EFE9"
                        strokeWidth="1.4"
                      />
                      {/* Hem contrast stitching */}
                      <line x1="12" y1="63" x2="35" y2="63" stroke="#F2EFE9" strokeDasharray="3 2.5" strokeWidth="1.5" />
                      <line x1="45" y1="63" x2="68" y2="63" stroke="#F2EFE9" strokeDasharray="3 2.5" strokeWidth="1.5" />
                    </svg>
                  </span>

                  {/* 4. Café Sticker (Iced Coffee Cup with Straw) — perched above N/E */}
                  <span
                    aria-hidden="true"
                    className="business-sticker pointer-events-none absolute -top-[0.54em] left-[66%] z-20 block h-[0.82em] w-[0.68em] will-change-transform"
                  >
                    <svg
                      viewBox="0 0 72 86"
                      className="h-full w-full -rotate-[11deg] drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
                    >
                      {/* Die-cut vinyl backing */}
                      <path
                        d="M36 4 L43 4 L41 18 C51 19 57 24 58 31 L60 31 L58 36 L52 78 L20 78 L14 36 L12 31 L14 31 C15 24 22 19 33 18 Z"
                        fill="#F2EFE9"
                        stroke="#F2EFE9"
                        strokeWidth="8"
                        strokeLinejoin="round"
                      />
                      {/* Straw */}
                      <polygon points="36,5 42,5 38,34 32,34" fill="#111111" />
                      {/* Dome lid */}
                      <path
                        d="M16 32 C17 22 26 18 36 18 C46 18 55 22 56 32 Z"
                        fill="#E5E2DC"
                        stroke="#111111"
                        strokeWidth="2"
                      />
                      {/* Iced coffee body */}
                      <polygon points="16,35 56,35 50,76 22,76" fill="#6F3F23" />
                      {/* Creamy top layer */}
                      <polygon points="16,35 56,35 54,48 18,48" fill="#DFC39F" />
                      {/* Ice cubes */}
                      <rect x="23" y="38" width="9" height="8" rx="1.5" transform="rotate(-10 27 42)" fill="#F2EFE9" fillOpacity="0.85" />
                      <rect x="39" y="39" width="9" height="8" rx="1.5" transform="rotate(12 43 43)" fill="#F2EFE9" fillOpacity="0.85" />
                      {/* Rim */}
                      <rect x="13" y="31" width="46" height="5" rx="2" fill="#111111" />
                      {/* Coffee sleeve */}
                      <polygon points="19,51 53,51 51,67 21,67" fill="#141416" />
                      <circle cx="36" cy="59" r="4.5" fill="#F2EFE9" />
                    </svg>
                  </span>

                  {/* 5. Barber Razor Sticker (Classic Open Straight Razor) — bottom-right of S */}
                  <span
                    aria-hidden="true"
                    className="business-sticker pointer-events-none absolute -right-[0.28em] -bottom-[0.44em] z-20 block h-[0.68em] w-[0.92em] will-change-transform"
                  >
                    <svg
                      viewBox="0 0 98 72"
                      className="h-full w-full -rotate-[12deg] drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
                    >
                      {/* Die-cut vinyl backing */}
                      <path
                        d="M10 38 L58 14 C64 11 72 13 78 19 L88 30 L80 39 L63 29 L52 44 L86 52 C90 54 90 61 84 63 L48 56 C41 55 37 50 38 45 L16 53 C10 55 6 42 10 38 Z"
                        fill="#F2EFE9"
                        stroke="#F2EFE9"
                        strokeWidth="8"
                        strokeLinejoin="round"
                      />
                      {/* Razor Steel Blade */}
                      <path
                        d="M11 39 L56 16 L63 24 L19 49 C13 51 9 43 11 39 Z"
                        fill="#D4D4D8"
                        stroke="#111111"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                      {/* Blade spine & gleaming specular highlight */}
                      <line x1="15" y1="40" x2="55" y2="19" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
                      <line x1="18" y1="46" x2="59" y2="24" stroke="#71717A" strokeWidth="1.4" />
                      {/* Tang & tail */}
                      <path
                        d="M55 17 C62 13 69 14 76 20 L85 28 L80 34 L61 24 Z"
                        fill="#52525B"
                        stroke="#111111"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      {/* Barber Handle (scales) */}
                      <path
                        d="M48 29 C53 27 58 31 58 36 L85 52 C89 54 88 61 82 61 L48 51 C42 49 41 32 48 29 Z"
                        fill="#141416"
                        stroke="#111111"
                        strokeWidth="2"
                      />
                      {/* Brass pivot pin & end rivet */}
                      <circle cx="52" cy="34" r="3" fill="#EAB308" stroke="#111111" strokeWidth="1.2" />
                      <circle cx="80" cy="56" r="2.2" fill="#EAB308" />
                    </svg>
                  </span>
                </span>{" "}
                VENTURES.
              </span>
            </h2>

            <p className="ventures-meta mt-8 max-w-xl text-xs leading-relaxed text-[#F2EFE9]/65 sm:mt-10 sm:text-base">
              Beyond the mic — streetwear drops, late-night coffee, barbershop
              chairs, and an in-house recording studio all brought together
              under one roof.
            </p>

            <p className="ventures-meta mt-8 font-mono text-[10px] font-bold uppercase tracking-[0.32em] text-[#F2EFE9]/55 sm:mt-10 sm:text-[11px]">
              GENGOLAND MAIN STORE ↓
            </p>
          </div>
        </section>

        {/* ================================================================
            SECTION 04B — GENGOLAND MAIN STORE PH (inspo: offers/inspo/inspo1.png)
            Pinned assembly hero · 50/50 split banners · Frameless 4-col collection
        ================================================================ */}
        <section
          id="gengoland"
          className="relative w-full overflow-x-clip bg-black text-[#F2EFE9]"
        >
          {/* Opening Stage: Top Storefront Bar + Full-Bleed Hero */}
          <div className="relative flex h-[100svh] w-full flex-col overflow-hidden bg-black motion-reduce:h-auto">
            {/* Band 1: Minimal Editorial Storefront Top Bar */}
            <div className="gengoland-topbar relative z-20 flex shrink-0 items-stretch justify-between border-b border-black/10 bg-white will-change-transform">
              <div className="flex items-center px-5 py-3.5 sm:px-8 lg:px-12">
                <span className="text-lg font-black uppercase tracking-[-0.03em] text-[#111111] sm:text-xl">
                  Gengoland
                </span>
              </div>

              <nav
                aria-label="Gengoland categories"
                className="hidden items-center gap-4 text-[11px] font-medium tracking-[0.04em] text-[#111111]/70 md:flex lg:gap-6"
              >
                {GENGOLAND_TABS.map((tab, idx) => (
                  <div key={tab.id} className="flex items-center gap-4 lg:gap-6">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-black/20">
                        |
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        changeGengolandFilter(tab.id);
                        gengolandCollectionRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className={`cursor-pointer transition-colors hover:text-black ${
                        gengolandCategory === tab.id
                          ? "font-bold text-black underline underline-offset-4"
                          : ""
                      }`}
                    >
                      {tab.label}
                    </button>
                  </div>
                ))}
              </nav>

              <div className="flex items-stretch">
                <span className="hidden items-center px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-black/55 xl:flex">
                  62 Regalado Ave, QC · Till 5 AM
                </span>
                <button
                  type="button"
                  aria-label="Jump to Exclusive Collection"
                  onClick={() => {
                    gengolandCollectionRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className="flex w-12 cursor-pointer items-center justify-center bg-[#161616] text-white transition-opacity hover:opacity-85 sm:w-14"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    aria-hidden="true"
                  >
                    <path d="M6 8h12l-1 12H7L6 8Z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Horizontal Category Strip (keeps Gengoland categories 1-tap away on phones) */}
            <nav
              aria-label="Gengoland mobile categories"
              className="no-scrollbar relative z-20 flex shrink-0 items-center gap-5 overflow-x-auto border-b border-black/10 bg-white px-5 py-2.5 text-[11px] font-medium tracking-[0.04em] text-[#111111]/70 md:hidden"
            >
              {GENGOLAND_TABS.map((tab) => (
                <button
                  key={`mob-${tab.id}`}
                  type="button"
                  onClick={() => {
                    changeGengolandFilter(tab.id);
                    gengolandCollectionRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className={`shrink-0 cursor-pointer py-1 transition-colors ${
                    gengolandCategory === tab.id
                      ? "border-b border-black font-bold text-black"
                      : ""
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Band 2: Full-Bleed Architectural Studio Hero (mirrors Dalenga wear hero) */}
            <div className="relative flex flex-1 w-full flex-col justify-end overflow-hidden bg-black">
              {/* Studio Hoodie Backdrop */}
              <div className="gengoland-hero-media pointer-events-none absolute inset-0 overflow-hidden">
                <div className="gengoland-hero-img relative h-full w-full">
                  <Image
                    src={assetUrl("/offers/jacket5.webp")}
                    alt="Wear Your Own Style — Gengoland Main Store PH"
                    fill
                    sizes="100vw"
                    className="object-cover object-[50%_22%] sm:object-[50%_28%]"
                  />
                </div>
                {/* Soft dark editorial vignette for crisp text legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
                />
              </div>

              {/* Bottom-Left Headline + Subcopy · Bottom-Right Sharp Explore CTA */}
              <div className="relative z-10 flex w-full flex-col justify-end gap-6 px-5 pb-8 pt-20 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pb-12 lg:px-14 lg:pb-16">
                <div className="max-w-lg">
                  <p className="gengoland-hero-eyebrow font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#F2EFE9]/75 sm:text-[11px]">
                    05 / 06 · MAIN STORE PH
                  </p>
                  <h2 className="mt-2 text-[clamp(2.8rem,7.2vw,6.2rem)] font-black leading-[0.88] tracking-[-0.04em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                    <span className="gengoland-hero-word-1 block">
                      Gengoland
                    </span>
                    <span className="gengoland-hero-word-2 block">
                      Main Store
                    </span>
                  </h2>
                  <p className="gengoland-hero-desc mt-3 max-w-sm text-xs leading-relaxed text-[#F2EFE9]/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:mt-4 sm:text-sm">
                    Clothing drops, Gengo Café, Gengo Barbers, and Recording
                    Studio — all at 62 Regalado Avenue, West Fairview, Quezon
                    City.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    gengolandCollectionRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className="gengoland-hero-cta w-fit shrink-0 cursor-pointer bg-[#F2EFE9] px-7 py-3.5 text-xs font-bold tracking-[0.06em] text-black transition-opacity hover:opacity-85 sm:px-9 sm:py-4 sm:text-sm"
                >
                  Explore now
                </button>
              </div>
            </div>
          </div>

          {/* Band 3: Seamless 50/50 Split Studio Panels with Outer-Edge Category Lists */}
          <div className="gengoland-split-row grid grid-cols-1 overflow-hidden bg-black md:grid-cols-2">
            {/* Left 50%: Apparel & Caps Lookbook + Left-Edge List */}
            <div className="gengoland-split-left relative aspect-[4/5] w-full overflow-hidden bg-black will-change-transform sm:aspect-[5/6] lg:aspect-[1/1.04]">
              <div className="gengoland-split-img-left relative h-full w-full will-change-transform">
                <Image
                  src={assetUrl("/offers/jacket3.webp")}
                  alt="Gengo Hoodie V2 Back Print — Expressing Greatness"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#E4E4E6]/85 via-transparent to-transparent"
              />
              <ul className="absolute top-6 left-5 z-10 flex flex-col items-start gap-1.5 sm:top-8 sm:left-8 lg:top-10 lg:left-10">
                {GENGOLAND_LEFT_LIST.map((item) => (
                  <li key={item.label} className="gengoland-left-item">
                    <button
                      type="button"
                      onClick={() => {
                        changeGengolandFilter(item.category, true);
                        gengolandCollectionRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="cursor-pointer text-xs font-medium tracking-[0.01em] text-[#111111]/85 transition-all hover:translate-x-1 hover:text-black sm:text-sm lg:text-[15px]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right 50%: Flagship Experiences Lookbook + Right-Edge List */}
            <div className="gengoland-split-right relative aspect-[4/5] w-full overflow-hidden bg-black will-change-transform sm:aspect-[5/6] lg:aspect-[1/1.04]">
              <div className="gengoland-split-img-right relative h-full w-full will-change-transform">
                <Image
                  src={assetUrl("/offers/jacket2.webp")}
                  alt="Gengo Hoodie V2 Front Lookbook at Gengoland Main Store PH"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-[#DCDCDD]/90 via-[#DCDCDD]/30 to-transparent"
              />
              <ul className="absolute right-5 bottom-6 z-10 flex flex-col items-end gap-1.5 text-right sm:right-8 sm:bottom-8 lg:right-10 lg:bottom-10">
                {GENGOLAND_RIGHT_LIST.map((item) => (
                  <li key={item.label} className="gengoland-right-item">
                    <button
                      type="button"
                      onClick={() => {
                        changeGengolandFilter(item.category, true);
                        gengolandCollectionRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="cursor-pointer text-xs font-medium tracking-[0.01em] text-[#111111]/90 transition-all hover:-translate-x-1 hover:text-black sm:text-sm lg:text-[15px]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Band 4: Exclusive Collection — Full-Width Crisp White Editorial Grid (Zero Cards) */}
          <div
            ref={gengolandCollectionRef}
            className="w-full scroll-mt-6 bg-white text-[#111111]"
          >
            <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
              {/* Header Row (mirrors Exclusive Collection + View All) */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#111111] sm:text-3xl lg:text-4xl">
                    Exclusive Collection
                  </h3>
                  <div
                    ref={gengolandTabsRef}
                    className="relative mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-black/55 sm:text-[13px]"
                  >
                    <span
                      ref={gengolandTabIndicatorRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[1.5px] bg-black opacity-0 will-change-transform"
                    />
                    {GENGOLAND_TABS.map((tab) => {
                      const isActive = gengolandCategory === tab.id;
                      return (
                        <button
                          key={`filter-${tab.id}`}
                          data-tab-id={tab.id}
                          type="button"
                          onClick={() => {
                            changeGengolandFilter(tab.id);
                          }}
                          className={`cursor-pointer pb-1 transition-colors duration-200 hover:text-black ${
                            isActive ? "font-semibold text-black" : ""
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {gengolandCategory === "all" ? (
                  <button
                    type="button"
                    onClick={() =>
                      changeGengolandFilter("all", !showAllOffers)
                    }
                    className="w-fit cursor-pointer border-b border-black pb-0.5 text-xs font-semibold tracking-[0.02em] text-[#111111] transition-opacity hover:opacity-60 sm:text-sm"
                  >
                    {showAllOffers
                      ? "Show Featured"
                      : `View All (${GENGOLAND_OFFERS.length})`}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => changeGengolandFilter("all", false)}
                    className="w-fit cursor-pointer border-b border-black pb-0.5 text-xs font-semibold tracking-[0.02em] text-[#111111] transition-opacity hover:opacity-60 sm:text-sm"
                  >
                    View All ({GENGOLAND_OFFERS.length})
                  </button>
                )}
              </div>

              {/* Frameless 4-Column Product & Space Grid (GSAP Flip layout rearrangement) */}
              <div
                ref={gengolandGridRef}
                className="relative mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-10 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6"
              >
                {GENGOLAND_OFFERS.map((offer) => {
                  const isVisible =
                    gengolandCategory !== "all"
                      ? offer.category === gengolandCategory
                      : showAllOffers
                        ? true
                        : Boolean(offer.featured);
                  return (
                    <figure
                      key={offer.id}
                      data-flip-id={offer.id}
                      className={`gengoland-offer-item group relative z-10 flex flex-col will-change-transform ${
                        isVisible ? "" : "hidden"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxOffer(offer)}
                        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#F2F2F0] text-left"
                      >
                        <div className="gengoland-offer-img relative h-full w-full will-change-transform">
                          <Image
                            src={assetUrl(offer.image)}
                            alt={offer.name}
                            fill
                            loading="eager"
                            decoding="sync"
                            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 48vw, 24vw"
                            className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
                              offer.objectPosition ?? "object-center"
                            }`}
                          />
                        </div>
                      </button>
                      <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 text-[11px] sm:text-xs">
                        <span className="truncate font-semibold text-[#111111]">
                          {offer.name}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-black/55 sm:text-[11px]">
                          {offer.meta}
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              {/* Clean Store Info Footer + Bridge into The Collective */}
              <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-black/12 pt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-black/60 sm:mt-20 sm:flex-row sm:items-center sm:text-xs">
                <span>
                  62 Regalado Avenue, West Fairview, Quezon City · Store &amp;
                  Café till 5 AM · Barbers till 11 PM
                </span>
                <span className="shrink-0 text-black">THE COLLECTIVE ↓</span>
              </div>
            </div>
          </div>

          {/* Minimal Lightbox for Full Poster / Product Inspection */}
          {lightboxOffer && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxOffer.name}
              onClick={() => setLightboxOffer(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5 backdrop-blur-xs sm:p-10"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-h-[90svh] w-full max-w-2xl flex-col items-center"
              >
                <div className="mb-3 flex w-full items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F2EFE9]">
                  <span className="truncate font-bold">
                    {lightboxOffer.name} ·{" "}
                    <span className="font-mono font-normal text-[#F2EFE9]/65">
                      {lightboxOffer.meta}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOffer(null)}
                    className="ml-4 shrink-0 cursor-pointer border-b border-white/60 pb-0.5 font-mono text-[11px] text-white transition-opacity hover:opacity-65"
                  >
                    Close ✕
                  </button>
                </div>
                <div className="relative aspect-[4/5] max-h-[80svh] w-full overflow-hidden bg-black">
                  <Image
                    src={assetUrl(lightboxOffer.image)}
                    alt={lightboxOffer.name}
                    fill
                    sizes="(max-width: 768px) 92vw, 672px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ================================================================
            SECTION 05 — HORIZONTAL CINEMA REEL + FINALE (inspo/image copy 2.png)
            Colossal scrolling headline · Raw frameless photos · Handwritten Lacquer notes
        ================================================================ */}
        <section
          id="collective"
          ref={reelSectionRef}
          className="relative h-[100svh] w-full overflow-hidden bg-[#000000]"
        >
          {/* Outro audio track — plays after leaving Hit Songs through the Collective reel & finale */}
          <audio
            ref={outroAudioRef}
            src={mediaUrl("/outro.mp3")}
            loop
            preload="metadata"
            onPlay={() => {
              setOutroPlaying(true);
              setOutroNeedsClick(false);
            }}
            onPause={() => setOutroPlaying(false)}
          />

          {/* Minimal floating audio toggle (auto-inverts over the off-white Finale frame) */}
          <button
            type="button"
            onClick={toggleOutroAudio}
            className="absolute top-6 right-5 z-30 flex cursor-pointer items-center gap-2 border-b border-white/60 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white mix-blend-difference transition-opacity hover:opacity-65 sm:top-10 sm:right-12 sm:gap-2.5 sm:text-xs sm:tracking-[0.22em]"
          >
            <span
              aria-hidden="true"
              className="flex h-3.5 items-end gap-[2px]"
            >
              {[0, 0.2, 0.35].map((delay, i) => (
                <span
                  key={i}
                  style={{
                    animationDelay: `${delay}s`,
                    animationPlayState: outroPlaying ? "running" : "paused",
                  }}
                  className={`w-[2px] bg-white ${
                    outroPlaying
                      ? "animate-eq h-full opacity-100"
                      : "h-1 opacity-40"
                  }`}
                />
              ))}
            </span>
            <span>
              {outroPlaying
                ? "Mute"
                : outroNeedsClick
                  ? "Tap For Audio ▶"
                  : "Play Audio ▶"}
            </span>
          </button>
          {/* Colossal drifting top display title (inspo/image copy 2.png "PODCAST" scale) */}
          <div
            aria-hidden="true"
            className="reel-bg-headline pointer-events-none absolute top-4 left-0 z-0 select-none whitespace-nowrap text-[clamp(6.5rem,24vw,22rem)] font-black uppercase leading-[0.8] tracking-[-0.045em] text-[#F2EFE9]/15"
          >
            GENGO SUPAFLY
          </div>

          {/* Horizontal Scroll Track */}
          <div
            ref={reelTrackRef}
            className="relative z-10 flex h-full w-max items-center gap-8 pl-5 pr-0 sm:gap-24 sm:pl-[8vw]"
          >
            {/* Opening Poster Lead-In */}
            <div className="flex w-[86vw] shrink-0 flex-col items-center justify-center self-center text-center sm:w-[54vw] lg:w-[48vw]">
              <span className="font-lacquer -rotate-3 text-[clamp(2.5rem,9vw,6.5rem)] leading-[1.04] text-[#F2EFE9]">
                That&apos;s the world Supafly built.
              </span>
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
              </figure>
            ))}

            {/* Stark Full-Screen Monochrome Finale Frame */}
            <div className="flex h-full w-[100vw] shrink-0 flex-col justify-between bg-[#F2EFE9] px-5 pt-10 pb-[max(2.5rem,calc(env(safe-area-inset-bottom)+1.25rem))] text-black sm:px-12 sm:py-20">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-black/65 sm:text-xs sm:tracking-[0.28em]">
                <span>GREENHOUSE RECORDS</span>
                <span>MANILA, PH</span>
              </div>

              <div className="my-auto text-center">
                <span className="font-lacquer inline-block -rotate-3 text-xl text-black sm:text-4xl">
                  stay high.
                </span>
                <h2 className="mt-2 text-[clamp(3.5rem,18vw,17rem)] font-black uppercase leading-[0.82] tracking-[-0.045em] text-black">
                  SUPA<span className="mr-[0.045em] inline-block">F</span>LY
                </h2>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-black/20 pt-4 text-[10px] font-bold uppercase tracking-[0.2em] sm:flex-row sm:items-center sm:gap-4 sm:pt-5 sm:text-xs sm:tracking-[0.24em]">
                <span>© 2027 SUPAFLY</span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-7">
                  <a
                    href="mailto:booking@supafly.ph"
                    className="transition-opacity hover:opacity-55"
                  >
                    Booking
                  </a>
                  <a
                    href="https://open.spotify.com/artist/7k4KUVFc27j05vXrcJ58ih"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-opacity hover:opacity-55"
                  >
                    Spotify
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UC8zBHpUlyjXmMiAw5Sb4JSw"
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
