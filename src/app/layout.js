import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Taxzim - GST Registration, Tax Filing & Accounting Services",
  description:
    "Expert GST registration, tax filing, accounting, and bookkeeping services. Taxzim helps businesses stay compliant with reliable taxation and financial solutions.",
  keywords: [
    "GST registration",
    "GST return filing",
    "tax consultant",
    "accounting services",
    "bookkeeping services",
    "tax services Kerala",
    "Taxzim"
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
