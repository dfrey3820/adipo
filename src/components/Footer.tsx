import { ExternalLink } from "lucide-react";
import Image from "next/image";

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Practice Areas", href: "#practice" },
  { label: "Our Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const practiceLinks = [
  "Commercial Law",
  "Litigation",
  "Commercial Arbitration",
  "Conveyancing",
  "Insurance Law",
  "Professional Indemnity",
];

const resources = [
  { label: "Judiciary of Kenya", href: "https://www.judiciary.go.ke" },
  { label: "Law Society of Kenya", href: "https://www.lsk.or.ke" },
  { label: "East Africa Law Society", href: "https://www.ealawsociety.org" },
  { label: "Kenya Law", href: "https://www.kenyalaw.org" },
  { label: "Int. Court of Justice", href: "https://www.icj-cij.org" },
  { label: "ICPSK", href: "https://www.icpsk.com" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white/50">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#hero" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="Adipo & Company Advocates"
                width={138}
                height={91}
                className="h-16 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="text-sm leading-relaxed mb-6">
              A legal practice established in 1998 in Nairobi, Kenya. We are a
              fully equipped law firm providing professional legal services
              across multiple disciplines.
            </p>
            <div className="flex gap-1.5 flex-wrap">
              {["FCIArb", "LSK", "IBA"].map((badge) => (
                <span
                  key={badge}
                  className="px-2.5 py-1 bg-brown-500/15 text-brown-500 rounded text-[0.6rem] font-semibold tracking-wider"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white mb-4">
              Practice Areas
            </h4>
            <ul className="space-y-2">
              {practiceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#practice"
                    className="text-sm hover:text-gold-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white mb-4">
              Legal Resources
            </h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                    <ExternalLink size={10} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/30">
          <p>&copy; {currentYear} Adipo &amp; Company Advocates. All rights reserved.</p>
          <p>
            Sifa Towers 7th Floor, Lenana Rd &amp; Ring Rd Kilimani, Nairobi
          </p>
        </div>
      </div>
    </footer>
  );
}
