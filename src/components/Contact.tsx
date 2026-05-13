"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Office",
    lines: [
      "Sifa Towers, 7th Floor",
      "Junction of Lenana Rd & Ring Rd Kilimani",
      "P.O. Box 2887-00100 Nairobi, Kenya",
    ],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+254 (0)20 3311 745", "+254 (0)20 2244 080", "+254 (0)706 304 567"],
    links: ["tel:+254203311745", "tel:+254202244080", "tel:+254706304567"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@adipoadvocates.co.ke"],
    links: ["mailto:info@adipoadvocates.co.ke"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Monday – Friday: 8:00 AM – 5:00 PM"],
  },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get("name") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const phone = (formData.get("phone") as string)?.trim();
    const service = (formData.get("service") as string)?.trim();
    const message = (formData.get("message") as string)?.trim();

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, service, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }
      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Info */}
          <AnimateOnScroll animation="fade-in-right">
            <span className="inline-block text-[0.7rem] font-semibold tracking-[3px] uppercase text-gold-500 mb-3">
              GET IN TOUCH
            </span>
            <h2 className="font-serif text-[clamp(2.2rem,3.5vw,3.5rem)] font-bold text-gray-900 leading-tight mb-5">
              Let&apos;s Discuss <span className="text-gold-500">Your Case</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-10">
              We give all our clients personalized attention and for every brief
              undertaken by the firm, there is a Partner allocated to oversee
              the same.
            </p>

            <div className="flex flex-col gap-6">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 flex items-center justify-center bg-brown-500/10 rounded-lg text-brown-500">
                    <item.icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-0.5">
                      {item.title}
                    </h4>
                    {item.lines.map((line, i) =>
                      item.links?.[i] ? (
                        <a
                          key={line}
                          href={item.links[i]}
                          className="block text-sm text-gray-500 hover:text-brown-500 transition-colors"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-sm text-gray-500">
                          {line}
                        </p>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          {/* Form */}
          <AnimateOnScroll animation="fade-in-left">
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h3>

              {status === "success" && (
                <div className="mb-4 px-4 py-3 rounded-lg bg-green-50 text-green-700 border border-green-200 text-sm font-medium">
                  Thank you! We will get back to you shortly.
                </div>
              )}
              {status === "error" && (
                <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 text-red-700 border border-red-200 text-sm font-medium">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name *"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/10 outline-none transition-all"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address *"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/10 outline-none transition-all"
                  />
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/10 outline-none transition-all"
                  />
                </div>
                <div className="relative">
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/10 outline-none transition-all appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%228%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M1%201.5%206%206.5l5-5%22%20stroke%3D%22%238e8e93%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center]"
                  >
                    <option value="" disabled>
                      Select a Practice Area
                    </option>
                    <option value="commercial">Commercial Law</option>
                    <option value="litigation">Litigation</option>
                    <option value="arbitration">Commercial Arbitration</option>
                    <option value="conveyancing">Conveyancing</option>
                    <option value="insurance">Insurance Law</option>
                    <option value="indemnity">Professional Indemnity</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="relative">
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Your Message *"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/10 outline-none transition-all resize-y min-h-[120px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 bg-gold-500 text-white py-3.5 rounded-lg text-sm font-semibold hover:bg-gold-400 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(100,179,232,0.3)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {status === "sending" ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
