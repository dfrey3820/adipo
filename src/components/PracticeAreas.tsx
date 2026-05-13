"use client";

import { useState } from "react";
import {
  Monitor,
  Scale,
  Globe,
  Home,
  ShieldCheck,
  FileText,
  ArrowRight,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const practices = [
  {
    num: "01",
    icon: Monitor,
    title: "Commercial Law",
    desc: "From extensive experience, the Firm develops innovative business solutions and strategies for commercial entities — from start-ups to large corporations — delivering legal advice aligned to business goals.",
    color: "from-brown-500/20 to-brown-500/5",
    iconBg: "bg-brown-500",
  },
  {
    num: "02",
    icon: Scale,
    title: "Litigation",
    desc: "High quality representation for both corporate and individual clients across Magistrate Courts, Tribunals, Industrial Court, High Court, Court of Appeal, and the Supreme Court.",
    color: "from-gold-500/20 to-gold-500/5",
    iconBg: "bg-gold-500",
  },
  {
    num: "03",
    icon: Globe,
    title: "Commercial Arbitration",
    desc: "More clients and counsel are resorting to arbitration as an alternative to litigation. Our strongest point — allowing majority of clients to resolve legal matters efficiently out of court.",
    color: "from-brown-600/20 to-brown-600/5",
    iconBg: "bg-brown-600",
  },
  {
    num: "04",
    icon: Home,
    title: "Conveyancing",
    desc: "Since 1998, the firm has undertaken hundreds of transactions in the real estate sector, providing expert counsel on property transfers, land registration, and real estate transactions.",
    color: "from-gold-600/20 to-gold-600/5",
    iconBg: "bg-gold-600",
  },
  {
    num: "05",
    icon: ShieldCheck,
    title: "Insurance Law",
    desc: "We have defended policyholders of some of the largest insurance companies in Kenya, providing expert representation in complex insurance disputes and claims resolution.",
    color: "from-brown-500/20 to-brown-500/5",
    iconBg: "bg-brown-500",
  },
  {
    num: "06",
    icon: FileText,
    title: "Professional Indemnity",
    desc: "Expert legal advice and representation in professional indemnity matters, protecting professionals and organizations against claims of negligence and professional liability.",
    color: "from-gold-500/20 to-gold-500/5",
    iconBg: "bg-gold-500",
  },
];

export default function PracticeAreas() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="practice"
      className="relative py-20 lg:py-32 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brown-500/[0.04] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gold-500/[0.04] rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "30px 30px"
          }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        <AnimateOnScroll className="text-center max-w-[650px] mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="block w-8 h-[2px] bg-brown-500" />
            <span className="text-[0.7rem] font-semibold tracking-[4px] uppercase text-brown-500">
              WHAT WE DO
            </span>
            <span className="block w-8 h-[2px] bg-brown-500" />
          </div>
          <h2 className="font-serif text-[clamp(2.2rem,3.5vw,3.5rem)] font-bold text-white leading-tight mb-5">
            Areas of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brown-500 to-brown-600">
              Practice
            </span>
          </h2>
          <p className="text-white/55 leading-relaxed text-lg">
            A fully equipped law firm with its own law library and requisite
            information technology, capable of handling complex legal matters
            across multiple disciplines.
          </p>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practices.map((p, i) => (
            <AnimateOnScroll
              key={p.num}
              animation="fade-in-up"
              delay={(i % 3) * 120}
            >
              <div
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`relative rounded-2xl p-8 group transition-all duration-500 h-full cursor-default border ${
                  hovered === i
                    ? "bg-white border-white shadow-[0_20px_60px_rgba(0,0,0,0.3)] -translate-y-2 scale-[1.02]"
                    : "bg-white/[0.04] border-white/[0.08] hover:border-white/15"
                }`}
              >
                {/* Top accent gradient */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl transition-all duration-500 ${
                    hovered === i
                      ? "bg-gradient-to-r from-brown-500 to-brown-600 opacity-100"
                      : "bg-gradient-to-r from-brown-500/40 to-transparent opacity-0"
                  }`}
                />

                {/* Background number */}
                <span
                  className={`absolute top-3 right-5 font-serif text-[5rem] font-bold leading-none transition-all duration-500 ${
                    hovered === i
                      ? "text-brown-500/[0.08]"
                      : "text-white/[0.03]"
                  }`}
                >
                  {p.num}
                </span>

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-500 ${
                    hovered === i
                      ? `${p.iconBg} text-white shadow-lg`
                      : `bg-gradient-to-br ${p.color} text-gold-400`
                  }`}
                >
                  <p.icon size={26} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3
                  className={`font-serif text-xl font-bold mb-3 transition-colors duration-500 ${
                    hovered === i ? "text-navy-800" : "text-white"
                  }`}
                >
                  {p.title}
                </h3>

                {/* Description */}
                <p
                  className={`text-sm leading-relaxed transition-colors duration-500 ${
                    hovered === i ? "text-gray-600" : "text-white/50"
                  }`}
                >
                  {p.desc}
                </p>

                {/* Learn more link */}
                <div
                  className={`flex items-center gap-2 mt-6 text-sm font-semibold transition-all duration-500 ${
                    hovered === i
                      ? "text-brown-500 opacity-100 translate-y-0"
                      : "text-brown-500/60 opacity-0 translate-y-2"
                  }`}
                >
                  Learn More
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
