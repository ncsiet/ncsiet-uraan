import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/generic/Nav";
import Footer from "@/components/generic/Footer";
import ScrollIndicator from "@/components/generic/ScrollIndicator";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "NCSIET-PK | National Center for Science, Innovation & Emerging Technologies",
  description: "Building Pakistan's innovation future through science, technology, and youth empowerment",
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} `}
      >
        <div className="bg-[#EAF1FF] relative">
          <Nav />
          {children}
          <Footer />
          <ScrollIndicator />
        </div>
      </body>
    </html>
  );
}