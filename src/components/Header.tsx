"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Practice Areas", href: "#practice" },
  { label: "Our Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll("section[id]");
      const scrollY = window.scrollY + 200;
      sections.forEach((section) => {
        const el = section as HTMLElement;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        const id = el.getAttribute("id") || "";
        if (scrollY >= top && scrollY < top + height) {
          setActiveSection(id);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-800/97 backdrop-blur-xl shadow-[0_2px_30px_rgba(0,0,0,0.3)] h-[70px]"
          : "bg-transparent h-20"
      }`}
    >
      <nav className="max-w-[1200px] mx-auto px-6 lg:px-8 h-full flex items-center justify-between">
        <Link
          href="#hero"
          className="flex items-center"
          onClick={handleNavClick}
        >
          <Image
            src="/logo.png"
            alt="Adipo & Company Advocates"
            width={138}
            height={91}
            className="h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`relative text-sm font-medium tracking-wide py-1 transition-colors
                  after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gold-500 after:transition-all after:duration-300
                  ${
                    activeSection === item.href.slice(1)
                      ? "text-white after:w-full"
                      : "text-white/70 hover:text-white after:w-0 hover:after:w-full"
                  }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#contact"
              className="bg-brown-500 text-white px-5 py-2.5 rounded text-sm font-semibold hover:bg-brown-600 hover:-translate-y-0.5 transition-all duration-300"
            >
              Contact Us
            </Link>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2 z-[1001]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>

        {/* Mobile Overlay */}
        {mobileOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-[999] lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 w-[min(320px,85%)] h-screen bg-navy-800 pt-24 px-8 pb-8 z-[1000] shadow-[-10px_0_30px_rgba(0,0,0,0.3)] transition-transform duration-300 lg:hidden ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            &times;
          </button>
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block py-4 text-base border-b border-white/5 transition-colors ${
                    activeSection === item.href.slice(1)
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                  onClick={handleNavClick}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-5">
              <Link
                href="#contact"
                className="block text-center bg-brown-500 text-white px-5 py-3 rounded text-sm font-semibold hover:bg-brown-600 transition-colors"
                onClick={handleNavClick}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
