import { Phone } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

export default function CtaBar() {
  return (
    <section className="bg-warm-50 py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div>
              <h3 className="font-serif text-[clamp(1.8rem,2.5vw,2.5rem)] font-bold text-gray-900">
                Need Legal Assistance?
              </h3>
              <p className="text-gray-500">
                Our experienced team is ready to provide the legal counsel you
                need.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap justify-center">
              <a
                href="tel:+254706304567"
                className="inline-flex items-center gap-2 bg-gold-500 text-white px-6 py-3 rounded text-sm font-semibold hover:bg-gold-400 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(100,179,232,0.3)] transition-all duration-300"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border-[1.5px] border-brown-500 text-brown-500 px-6 py-3 rounded text-sm font-semibold hover:bg-brown-500 hover:text-white hover:-translate-y-0.5 transition-all duration-300"
              >
                Send Message
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
