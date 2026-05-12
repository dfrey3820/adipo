import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adipoadvocates.co.ke"),
  title: {
    default: "Adipo & Company Advocates | Premier Legal Services in Kenya",
    template: "%s | Adipo & Company Advocates",
  },
  description:
    "Adipo & Company Advocates is a premier Kenyan law firm established in 1998, offering expert legal services in Commercial Law, Litigation, Arbitration, Conveyancing, Insurance Law, and Professional Indemnity. Located at Sifa Towers, Nairobi.",
  keywords: [
    "law firm Kenya",
    "advocates Nairobi",
    "commercial law Kenya",
    "litigation lawyers Nairobi",
    "arbitration Kenya",
    "conveyancing lawyers",
    "insurance law Kenya",
    "Adipo Advocates",
    "legal services Nairobi",
    "Sifa Towers lawyers",
  ],
  authors: [{ name: "Adipo & Company Advocates" }],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://adipoadvocates.co.ke",
    siteName: "Adipo & Company Advocates",
    title: "Adipo & Company Advocates | Premier Legal Services in Kenya",
    description:
      "Trusted legal excellence since 1998. Expert legal counsel in Commercial Law, Litigation, Arbitration, Conveyancing & Insurance Law.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adipo & Company Advocates",
    description:
      "Premier legal services in Kenya since 1998. Commercial Law, Litigation, Arbitration, Conveyancing & Insurance Law.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://adipoadvocates.co.ke",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-gray-900 bg-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
