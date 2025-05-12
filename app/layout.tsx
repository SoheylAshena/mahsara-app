import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/features/layout/components/Navigation/Navigation";

const irsns = localFont({
  src: [
    {
      path: "../public/fonts/IRS.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-irsns",
});

const yekan = localFont({
  src: [
    {
      path: "../public/fonts/Yekan.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-yekan",
});

export const metadata: Metadata = {
  title: "بوتیک مهسارا",
  description: "مدیریت اموال و فروش مهسارا",
};

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" dir="rtl">
      <body className={` ${yekan.variable} ${irsns.variable} flex antialiased`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
