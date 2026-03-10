"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "./Navbar";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-white pt-24 pb-16 px-6 md:px-12 lg:px-24 flex items-center overflow-hidden">
      <Navbar />
      {/* Dot Pattern */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none">
        <div className="grid grid-cols-6 gap-3">
          {[...Array(18)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="space-y-6 z-10">
          <div className="flex items-center gap-3">
            <div className="flex">
              <span className="w-3 h-6 bg-lime-400 rounded-full"></span>
              <span className="w-3 h-6 bg-black rounded-full -ml-1"></span>
            </div>

            <span className="text-sm font-semibold uppercase tracking-wider text-gray-700">
              GST • Accounting • Tax Consultancy
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900">
            Simplifying Your <br />
            GST & Accounting <br />
            Needs
          </h1>

          <p className="text-gray-500 text-lg max-w-md">
            Taxzim provides reliable GST registration, tax filing, bookkeeping,
            and accounting services to help businesses stay compliant and grow
            with confidence.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            <Link
              href="#contact"
              className="bg-[#1A2E1A] text-[#A3E635] px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition"
            >
              Get Free Consultation →
            </Link>

            <Link
              href="#services"
              className="text-gray-900 font-semibold border-b-2 border-gray-900 pb-1 hover:text-gray-600 transition"
            >
              View Our Services
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-[220px] md:h-[520px] lg:h-[500px] rounded-[3rem] overflow-hidden">
          <Image
            src="/images/hero.webp"
            alt="tax accounting services"
            fill
            priority
            className="object-contain"
            sizes="(max-width:768px) 100vw, 60vw"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
