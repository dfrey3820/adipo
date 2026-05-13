import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PracticeAreas from "@/components/PracticeAreas";
import CtaBar from "@/components/CtaBar";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Adipo & Company Advocates",
  url: "https://adipoadvocates.co.ke",
  logo: "https://adipoadvocates.co.ke/logo.png",
  description:
    "Adipo & Company Advocates is a Nairobi-based law firm established in 1998, providing expert legal services in commercial law, litigation, arbitration, conveyancing, insurance law and professional indemnity.",
  foundingDate: "1998",
  founder: {
    "@type": "Person",
    name: "Collins O. Adipo",
    jobTitle: "Proprietor",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sifa Towers 7th Floor, Junction of Lenana Rd & Ring Rd Kilimani",
    addressLocality: "Nairobi",
    postalCode: "00100",
    addressCountry: "KE",
  },
  telephone: ["+254203311745", "+254706304567"],
  email: "info@adipoadvocates.co.ke",
  openingHours: "Mo-Fr 08:00-17:00",
  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },
  priceRange: "$$",
  knowsAbout: [
    "Commercial Law",
    "Litigation",
    "Commercial Arbitration",
    "Conveyancing",
    "Insurance Law",
    "Professional Indemnity",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <CtaBar />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
