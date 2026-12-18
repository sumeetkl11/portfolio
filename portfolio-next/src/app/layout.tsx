import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import { ResumeModalProvider } from "@/context/ResumeModalContext";
import ResumeModal from "@/components/ui/ResumeModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sumeetkanhiya.vercel.app"),
  title: "Sumeet Kanhiya | Full Stack Engineer",
  description:
    "Personal portfolio of Sumeet Kanhiya, Full Stack Engineer specializing in TypeScript, Java (Spring Boot) & Python.",
  other: {
    "darkreader-lock": "",
  },
  openGraph: {
    title: "Sumeet Kanhiya | Full Stack Engineer",
    description:
      "Personal portfolio of Sumeet Kanhiya, Full Stack Engineer specializing in TypeScript, Java (Spring Boot) & Python.",
    url: "https://sumeetkanhiya.vercel.app",
    siteName: "Sumeet Kanhiya",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "Sumeet Kanhiya Portfolio" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumeet Kanhiya | Full Stack Engineer",
    description:
      "Personal portfolio of Sumeet Kanhiya, Full Stack Engineer specializing in TypeScript, Java (Spring Boot) & Python.",
    images: ["/og-cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#0a0a0b] text-white selection:bg-white/30 cursor-none`}>
        <ResumeModalProvider>
          <CustomCursor />
          <SmoothScroll>
            <Navbar />
            {children}
            <Footer />
          </SmoothScroll>
          <ResumeModal />
        </ResumeModalProvider>
      </body>
    </html>
  );
}
