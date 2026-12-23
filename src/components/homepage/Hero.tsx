"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import {
  FaBolt,
  FaChevronLeft,
  FaChevronRight,
  FaClock,
  FaListCheck,
  FaPause,
  FaPlay,
  FaStar,
} from "react-icons/fa6";

import "swiper/css";
import "swiper/css/effect-fade";


export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string; // Path relative to /public, e.g. "/images/hero/doomsday.jpg"
  phase: string;
  year: string;
  runtime: string;
  priorityLevel: "Must Watch" | "Essential" | "Recommended";
  rating: string;
  href: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "avengers-doomsday",
    title: "Avengers: Doomsday",
    subtitle: "The Multiverse Saga Convergence",
    description:
      "Doctor Doom rises as the ultimate threat across collapsing realities. Track every pivotal movie and series you need before stepping into theaters.",
    image: "/images/hero/doomsday.jpg",
    phase: "Phase 6",
    year: "2026",
    runtime: "Main Event",
    priorityLevel: "Must Watch",
    rating: "9.4",
    href: "/guide",
  },
  {
    id: "loki-series",
    title: "Loki",
    subtitle: "God of Stories · TVA Foundations",
    description:
      "The Sacred Timeline fractures and the Multiverse is born. Essential viewing to understand incursions, branches, and the fate of reality itself.",
    image: "/images/hero/loki.jpg",
    phase: "Phase 4–5",
    year: "2021–2023",
    runtime: "2 Seasons",
    priorityLevel: "Essential",
    rating: "8.9",
    href: "/movies/loki",
  },
  {
    id: "deadpool-wolverine",
    title: "Deadpool & Wolverine",
    subtitle: "Anchor Beings & The Void",
    description:
      "A reckless trip through the TVA introduces Anchor Beings and bridges the Fox X-Men universe directly into the heart of the MCU.",
    image: "/images/hero/deadpool-wolverine.jpg",
    phase: "Phase 5",
    year: "2024",
    runtime: "2h 08m",
    priorityLevel: "Essential",
    rating: "8.5",
    href: "/movies/deadpool-and-wolverine",
  },
  {
    id: "fantastic-four",
    title: "The Fantastic Four: First Steps",
    subtitle: "Marvel's First Family Enters the Fray",
    description:
      "Set in a retro-futuristic 1960s world, Earth's first heroes face cosmic peril that directly sets the stage for Doctor Doom's arrival.",
    image: "/images/hero/fantastic-four.jpg",
    phase: "Phase 6",
    year: "2025",
    runtime: "Feature Film",
    priorityLevel: "Must Watch",
    rating: "8.8",
    href: "/movies/fantastic-four-first-steps",
  },
];

interface HeroProps {
  slides?: HeroSlide[];
}

export default function Hero({ slides = DEFAULT_SLIDES }: HeroProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const activeSlide = safeSlides[activeIndex] ?? safeSlides[0];

  const handleToggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;

    if (isPaused) {
      swiper.autoplay.start();
      setIsPaused(false);
    } else {
      swiper.autoplay.stop();
      setIsPaused(true);
    }
  };

  return (
    <section
      aria-label="Featured MCU titles"
      className="relative isolate min-h-[88vh] w-full overflow-hidden bg-background py-16 flex flex-col justify-between"
    >
      {/* ── Background Swiper Carousel ── */}
      <div className="absolute inset-0 -z-10">
        <Swiper
          modules={[Autoplay, EffectFade, Keyboard, A11y]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={850}
          loop={safeSlides.length > 1}
          autoplay={
            safeSlides.length > 1
              ? {
                  delay: 5500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          keyboard={{ enabled: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onRealIndexChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          className="h-full w-full"
        >
          {safeSlides.map((slide, index) => (
            <SwiperSlide key={slide.id} className="relative h-full w-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center scale-[1.02] transition-transform duration-700"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Cinematic Gradient Scrims for Guaranteed Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-background via-background/85 to-background/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-background via-background/35 to-background/50"
        />
        {/* Subtle Marvel-red ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 z-10 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
        />
      </div>

      {/* ── Main Foreground Content ── */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl">
          {/* Status & Priority Badges */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/40 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">
              <FaBolt className="h-3 w-3" aria-hidden="true" />
              {activeSlide.priorityLevel}
            </span>

            <span className="inline-flex items-center rounded-full bg-surface/90 border border-border px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase backdrop-blur-sm">
              {activeSlide.phase}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/80 border border-border px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
              <FaStar className="h-3 w-3 text-accent" aria-hidden="true" />
              {activeSlide.rating}
            </span>
          </div>

          {/* Subtitle */}
          <p className="mb-2 text-xs sm:text-sm font-semibold tracking-[0.18em] text-accent uppercase">
            {activeSlide.subtitle}
          </p>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.08]">
            {activeSlide.title}
          </h1>

          {/* Meta Row */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <span className="font-medium text-foreground">
              {activeSlide.year}
            </span>
            <span aria-hidden="true" className="text-border">
              &bull;
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaClock className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              {activeSlide.runtime}
            </span>
            <span aria-hidden="true" className="text-border">
              &bull;
            </span>
            <span className="inline-flex items-center gap-1.5 text-success font-medium">
              <span className="h-2 w-2 rounded-full bg-success" />
              Doomsday Timeline Verified
            </span>
          </div>

          {/* Description */}
          <p className="mt-5 max-w-xl text-base sm:text-[1.05rem] leading-relaxed text-muted">
            {activeSlide.description}
          </p>

          {/* Call-to-Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={activeSlide.href}
              className="inline-flex h-11 items-center justify-center gap-2.5 rounded-lg bg-primary px-6 text-sm font-semibold text-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary/90 hover:shadow-[0_0_28px_rgba(230,57,70,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <FaPlay className="h-3.5 w-3.5" aria-hidden="true" />
              Explore Title
            </Link>

            <Link
              href="/watch-order"
              className="inline-flex h-11 items-center justify-center gap-2.5 rounded-lg bg-surface/85 border border-border px-6 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:border-accent/60 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <FaListCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              Start Watch Order
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom Slide Bar & Navigation Controls ── */}
      {safeSlides.length > 1 && (
        <div className="relative z-20 border-t border-border/60 bg-background/65 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8 py-4 md:flex-row md:items-center md:justify-between">
            {/* Slide Quick-Switch Tabs */}
            <div
              role="tablist"
              aria-label="Choose featured slide"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1 max-w-3xl"
            >
              {safeSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => swiperRef.current?.slideToLoop(index)}
                    className={[
                      "group relative flex flex-col items-start rounded-lg px-3 py-2 text-left transition-all duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      isActive
                        ? "bg-surface border-primary/60 text-foreground"
                        : "bg-surface/40 border-border/60 text-muted hover:text-foreground hover:border-border",
                    ].join(" ")}
                  >
                    <span className="text-[0.65rem] font-bold tracking-wider uppercase text-accent">
                      0{index + 1} &middot; {slide.phase}
                    </span>
                    <span className="mt-0.5 w-full truncate text-xs font-semibold">
                      {slide.title}
                    </span>

                    {/* Active bottom bar */}
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary transition-transform duration-300 origin-left",
                        isActive ? "scale-x-100" : "scale-x-0",
                      ].join(" ")}
                    />
                  </button>
                );
              })}
            </div>

            {/* Prev / Pause-Play / Next Controls */}
            <div className="flex items-center justify-between md:justify-end gap-2">
              <span className="text-xs font-mono text-muted mr-2">
                <span className="text-foreground font-semibold">
                  0{activeIndex + 1}
                </span>{" "}
                / 0{safeSlides.length}
              </span>

              <button
                type="button"
                onClick={handleToggleAutoplay}
                aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border text-muted hover:text-foreground hover:border-accent/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {isPaused ? (
                  <FaPlay className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <FaPause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border text-muted hover:text-foreground hover:border-primary/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <FaChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border text-muted hover:text-foreground hover:border-primary/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <FaChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
