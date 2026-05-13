"use client";

import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const testimonials = [
  {
    text: "Their work ethic is outstanding, we consider them the best and highly recommend them. Their empathy was extremely helpful while their professionalism kept us focused on the task at hand.",
    name: "Michael",
    title: "Corporate Client",
  },
  {
    text: "Thank you Adipo & Company Advocates for handling our mediation with patience, tact, and professionalism. You are extremely knowledgeable, confident, and welcoming. I'd be happy to work with you again in the future.",
    name: "Rosemary",
    title: "Private Client",
  },
  {
    text: "I am proud of how Adipo & Company Advocates represented our organization. The team was responsive and resourceful. They made all the difference in getting the deal done.",
    name: "Andrew",
    title: "Organization Representative",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(
    () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1)),
    []
  );
  const next = useCallback(
    () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1)),
    []
  );

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <AnimateOnScroll className="text-center max-w-[650px] mx-auto mb-14">
          <span className="inline-block text-[0.7rem] font-semibold tracking-[3px] uppercase text-gold-500 mb-3">
            CLIENT VOICES
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,3.5vw,3.5rem)] font-bold text-gray-900 leading-tight mb-4">
            What Our Clients <span className="text-brown-500">Say</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll className="max-w-[800px] mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="min-w-full px-4 text-center"
                >
                  {/* Quote icon */}
                  <div className="flex justify-center mb-5 text-brown-500">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      opacity="0.2"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                  <p className="font-serif text-[clamp(1.3rem,2.5vw,1.8rem)] text-gray-600 italic leading-relaxed mb-8">
                    {t.text}
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gold-500 text-white flex items-center justify-center font-serif text-lg font-bold">
                      {t.name[0]}
                    </div>
                    <div className="text-left">
                      <span className="block font-semibold text-gray-900">
                        {t.name}
                      </span>
                      <span className="text-sm text-gray-500">{t.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded transition-all duration-300 ${
                    i === current
                      ? "w-6 bg-gold-500"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
