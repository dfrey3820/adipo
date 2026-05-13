"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const founder = {
  name: "Collins O. Adipo",
  role: "Proprietor & Founder",
  bio: "Practicing law since 1995 across commercial litigation, banking, insurance, commercial negotiation and arbitration. Worked as an associate at Muthoga, Gaturu & Company and Mereka & Company before founding Adipo & Company Advocates in 1998. A qualified Arbitrator and Fellow of the Chartered Institute of Arbitrators (UK). Holds BSc and LL.B. degrees from the University of Bombay. Attended Advanced Corporate Transactions at George Washington University.",
  credentials: ["FCIArb", "LSK", "IBA", "CLA"],
};

const members = [
  {
    name: "Lilian K. Nyabando",
    role: "Associate",
    bio: "Admitted to the Bar in February 2014, joined the Firm in July 2016. Holds a Bachelor of Laws from Moi University and a Diploma in Law from the Kenya School of Law. Adept at commercial litigation, drafting of contracts, franchise agreements, mergers and acquisitions, alternative dispute resolution, civil litigation, probate, conveyancing and insurance claims. Has worked with Astrazeneca Pharmaceuticals Ltd and in the public sector as an adviser on laws governing National and County Government.",
    credentials: ["LSK"],
  },
  {
    name: "Hellen Awino",
    role: "HR & Office Administrator",
    bio: "Has been with the Firm for over five years with vast experience in accounting, statistics, public management, project management and office administration.",
    credentials: [],
  },
  {
    name: "Kepher O. Onjuro",
    role: "Clerk",
    bio: "Has worked at Adipo & Company for the past seven years in the capacity of law clerk, handling conveyancing matters and file management. He is detailed in his work and keeps abreast of all clients' profiles.",
    credentials: [],
  },
  {
    name: "Kassim C. Osele",
    role: "Clerk",
    bio: "A valuable court clerk and administrative assistant at the Firm, with slightly over two years' experience.",
    credentials: [],
  },
];

export default function Team() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="team" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image src="/about-team.png" alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-navy-800/92" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8">
        <AnimateOnScroll className="text-center max-w-[650px] mx-auto mb-14">
          <span className="inline-block text-[0.7rem] font-semibold tracking-[3px] uppercase text-gold-400 mb-3">
            OUR PEOPLE
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,3.5vw,3.5rem)] font-bold text-white leading-tight mb-4">
            Meet the <span className="text-gold-400">Team</span>
          </h2>
          <p className="text-white/60 leading-relaxed">
            Our team comprises qualified lawyers and legal experts, supported by
            paralegal staff well versed in our areas of legal practice.
          </p>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-start">
          {/* Founder — always expanded */}
          <AnimateOnScroll animation="fade-in-right">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="bg-gradient-to-br from-brown-500 to-brown-600 p-8 pb-10 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full" />
                <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center font-serif text-3xl font-bold text-white mb-5">
                  CA
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-1">
                  {founder.name}
                </h3>
                <span className="text-sm text-white/80 font-medium">
                  {founder.role}
                </span>
                <div className="flex gap-2 flex-wrap mt-4">
                  {founder.credentials.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 bg-white/20 text-white rounded-full text-[0.65rem] font-semibold tracking-wider"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-8 -mt-4 relative">
                <div className="bg-white rounded-xl p-1" />
                <p className="text-gray-600 leading-relaxed text-[0.9rem]">
                  {founder.bio}
                </p>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Other members — accordion */}
          <AnimateOnScroll animation="fade-in-left">
            <div className="flex flex-col gap-3">
              {members.map((member, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={member.name}
                    className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "bg-white shadow-lg"
                        : "bg-white/10 backdrop-blur-md border border-white/10 hover:border-white/25"
                    }`}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center gap-4 p-5 cursor-pointer text-left"
                    >
                      <div
                        className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-serif text-base font-bold transition-colors duration-300 ${
                          isOpen
                            ? "bg-brown-500 text-white"
                            : "bg-gold-500/20 text-gold-400"
                        }`}
                      >
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3
                          className={`font-serif text-base font-bold transition-colors duration-300 ${
                            isOpen ? "text-gray-900" : "text-white"
                          }`}
                        >
                          {member.name}
                        </h3>
                        <span
                          className={`text-[0.65rem] font-semibold tracking-wider uppercase transition-colors duration-300 ${
                            isOpen ? "text-brown-500" : "text-gold-400"
                          }`}
                        >
                          {member.role}
                        </span>
                      </div>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 text-brown-500"
                            : "text-white/40"
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-400 ease-in-out ${
                        isOpen ? "max-h-[400px]" : "max-h-0"
                      }`}
                    >
                      <div className="px-5 pb-5 pt-0">
                        <div className="w-10 h-0.5 bg-brown-500/30 mb-3 ml-16" />
                        <p className="text-gray-600 leading-relaxed text-sm ml-16">
                          {member.bio}
                        </p>
                        {member.credentials.length > 0 && (
                          <div className="flex gap-2 flex-wrap mt-3 ml-16">
                            {member.credentials.map((c) => (
                              <span
                                key={c}
                                className="px-2.5 py-1 bg-brown-500/10 text-brown-500 rounded text-[0.6rem] font-semibold tracking-wider"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
