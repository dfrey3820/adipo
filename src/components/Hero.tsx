"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import Counter from "./Counter";

const slides = [
  {
    image: "/slide1.png",
    title: "Trusted Legal Excellence",
    subtitle:
      "Delivering powerful legal solutions with integrity, precision, and an unwavering commitment to our clients' success.",
  },
  {
    image: "/slide-columns.jpg",
    title: "Your Partner in Justice",
    subtitle:
      "Over two decades of experience providing expert counsel across commercial law, litigation, and arbitration.",
  },
  {
    image: "/slide-justice.jpg",
    title: "Committed to Your Success",
    subtitle:
      "A fully equipped law firm with its own law library and requisite information technology for complex legal matters.",
  },
  {
    image: "/slide-library.jpg",
    title: "Expert Legal Counsel",
    subtitle:
      "From start-ups to large corporations, we develop innovative business solutions and strategies for every client.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);

  const goTo = useCallback(
    (idx: number) => {
      if (animating) return;
      setAnimating(true);
      setProgress(0);
      setCurrent(idx);
      setTimeout(() => setAnimating(false), 800);
    },
    [animating]
  );

  const next = useCallback(
    () => goTo((current + 1) % slides.length),
    [current, goTo]
  );

  useEffect(() => {
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [next]);

  // Progress bar animation
  useEffect(() => {
    setProgress(0);
    const start = Date.now();
    const duration = 7000;
    const tick = () => {
      const elapsed = Date.now() - start;
      setProgress(Math.min(elapsed / duration, 1));
      if (elapsed < duration) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [current]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Slide images with ken burns */}
      {slides.map((slide, i) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-[1000ms] ease-in-out ${
            i === current ? "opacity-100 z-[1]" : "opacity-0 z-0"
          }`}
        >
          <div className={`absolute inset-0 ${i === current ? "animate-ken-burns" : ""}`}>
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={i === 0}
              sizes="100vw"
            />
          </div>
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-800/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-navy-900/30" />
          {/* Gold accent glow */}
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brown-500/8 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2" />
        </div>
      ))}

      {/* Decorative grid pattern */}
      <div className="absolute inset-0 z-[2] opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-[750px]">
          {/* Animated accent line */}
          <div className="flex items-center gap-4 mb-8">
            <span className="block w-12 h-[2px] bg-gradient-to-r from-brown-500 to-brown-600" />
            <span className="text-brown-500 text-[0.7rem] tracking-[4px] uppercase font-semibold">
              Est. 1998 &bull; Nairobi, Kenya
            </span>
          </div>

          {slides.map((slide, i) => (
            <div
              key={slide.image}
              className={`transition-all duration-700 ${
                i === current
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6 absolute pointer-events-none"
              }`}
            >
              <h1 className="font-serif text-[clamp(3rem,6vw,5.5rem)] font-bold text-white leading-[1.05] mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
                {slide.title.split(" ").map((word, wi, arr) =>
                  wi >= arr.length - 1 ? (
                    <span key={wi} className="relative inline-block">
                      <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-brown-500 via-brown-600 to-gold-500">
                        {word}
                      </span>
                    </span>
                  ) : (
                    <span key={wi}>{word} </span>
                  )
                )}
              </h1>
              <p className="text-lg md:text-xl text-white/70 max-w-[560px] mb-10 leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
                {slide.subtitle}
              </p>
            </div>
          ))}

          <div className="flex gap-4 flex-wrap mb-20">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-brown-500 to-brown-600 text-white px-8 py-4 rounded-lg text-sm font-semibold hover:shadow-[0_10px_40px_rgba(146,104,68,0.4)] hover:-translate-y-1 transition-all duration-300"
            >
              Schedule Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#practice"
              className="group inline-flex items-center gap-3 bg-white/5 border border-white/20 backdrop-blur-md text-white px-8 py-4 rounded-lg text-sm font-semibold hover:bg-white/10 hover:border-white/40 hover:-translate-y-1 transition-all duration-300"
            >
              <Play size={14} className="text-brown-500" />
              Our Expertise
            </a>
          </div>
        </div>

        {/* Stats bar — glass card */}
        <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-6 inline-flex items-center gap-8 md:gap-14 flex-wrap">
          <div className="text-center">
            <Counter
              target={25}
              suffix="+"
              className="font-serif text-[clamp(2rem,3vw,3.2rem)] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60"
            />
            <span className="block text-[0.65rem] text-brown-500 tracking-[2px] uppercase mt-1 font-semibold">
              Years
            </span>
          </div>
          <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="text-center">
            <Counter
              target={90}
              suffix="%"
              className="font-serif text-[clamp(2rem,3vw,3.2rem)] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60"
            />
            <span className="block text-[0.65rem] text-brown-500 tracking-[2px] uppercase mt-1 font-semibold">
              Success Rate
            </span>
          </div>
          <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="text-center">
            <Counter
              target={6}
              className="font-serif text-[clamp(2rem,3vw,3.2rem)] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60"
            />
            <span className="block text-[0.65rem] text-brown-500 tracking-[2px] uppercase mt-1 font-semibold">
              Practice Areas
            </span>
          </div>
        </div>
      </div>

      {/* Slide indicators — vertical with numbers */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="relative group cursor-pointer"
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className={`block h-1 rounded-full transition-all duration-500 overflow-hidden ${
                i === current ? "w-12 bg-white/20" : "w-6 bg-white/15 hover:bg-white/30"
              }`}
            >
              {i === current && (
                <span
                  className="block h-full bg-gradient-to-r from-brown-500 to-brown-600 rounded-full"
                  style={{ width: `${progress * 100}%` }}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      {/* Side accent — slide counter */}
      <div className="absolute top-1/2 -translate-y-1/2 right-8 z-10 hidden lg:flex flex-col items-center gap-4">
        <span className="w-px h-16 bg-gradient-to-b from-transparent to-brown-500/50" />
        <span className="font-serif text-sm text-white/80 font-bold">
          {String(current + 1).padStart(2, "0")}
        </span>
        <span className="text-white/30 text-[0.6rem]">/</span>
        <span className="font-serif text-sm text-white/30">
          {String(slides.length).padStart(2, "0")}
        </span>
        <span className="w-px h-16 bg-gradient-to-b from-brown-500/50 to-transparent" />
      </div>
    </section>
  );
}
