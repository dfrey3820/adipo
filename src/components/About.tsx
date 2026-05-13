import { Shield, Clock, Users } from "lucide-react";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

const features = [
  {
    icon: Shield,
    title: "Integrity First",
    desc: "Honest and professional legal counsel",
  },
  {
    icon: Clock,
    title: "Timely Action",
    desc: "Systems ensuring prompt case progress",
  },
  {
    icon: Users,
    title: "Client Focused",
    desc: "Personalized attention on every brief",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <AnimateOnScroll animation="fade-in-right">
            <span className="inline-block text-[0.7rem] font-semibold tracking-[3px] uppercase text-brown-500 mb-3">
              WHO WE ARE
            </span>
            <h2 className="font-serif text-[clamp(2.2rem,3.5vw,3.5rem)] font-bold text-gray-900 leading-tight mb-5">
              A Legacy of Legal <span className="text-brown-500">Excellence</span>
            </h2>
            <div className="w-16 h-1 bg-brown-500 rounded mb-6" />
            <p className="text-gray-500 leading-relaxed mb-4">
              Adipo &amp; Company Advocates was founded in 1998 by Collins Adipo
              and is one of the law firms changing the approach to client care in
              Kenya and the East Africa region. The Firm is committed to
              addressing client concerns with effective solutions that always
              bring positive results.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Now with almost three decades of experience, our firm represents a
              broad array of clients who share one common trait — the need for
              serious and sound legal representation. Our guiding principle is
              the best legal care given to clients in an honest and professional
              manner.
            </p>

            <div className="flex flex-col gap-5">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start group">
                  <div className="shrink-0 w-12 h-12 flex items-center justify-center bg-brown-500/10 rounded-lg text-brown-500 group-hover:bg-brown-500 group-hover:text-white transition-colors duration-300">
                    <f.icon size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {f.title}
                    </h4>
                    <p className="text-sm text-gray-500">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          {/* Visual */}
          <AnimateOnScroll animation="fade-in-left" className="relative order-first lg:order-last">
            <div className="relative">
              {/* Brown decorative frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-brown-500/30 rounded-2xl" />
              <div className="absolute -bottom-4 -left-4 w-2/3 h-2/3 bg-brown-500/8 rounded-2xl" />
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-xl">
                <Image
                  src="/scales-of-justice.jpg"
                  alt="Scales of Justice"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Brown tinted overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-brown-500/40 via-transparent to-transparent" />
              </div>
            </div>
            {/* Founded badge */}
            <div className="absolute -bottom-5 -left-5 bg-brown-500 text-white px-6 py-4 rounded-lg shadow-xl z-10">
              <span className="block font-serif text-3xl font-bold leading-none">
                1998
              </span>
              <span className="text-[0.7rem] tracking-wider font-medium opacity-90">
                Founded in Nairobi
              </span>
            </div>
            {/* Side accent */}
            <div className="absolute top-8 -right-2 w-1 h-20 bg-brown-500 rounded-full hidden lg:block" />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
