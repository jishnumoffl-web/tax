"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 lg:px-24 h-[80px]">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-[#1d3d2f]">
          <img src="/images/logo.webp" alt="" className="h-12" />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="text-gray-700 font-medium hover:text-[#1d3d2f] transition relative group"
            >
              {link.name}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#a3ff12] transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="#contact"
            className="bg-[#1d3d2f] text-white px-6 py-3 rounded-full font-medium hover:bg-[#274f3d] transition"
          >
            Get Consultation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-gray-800"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute w-full bg-white border-t border-gray-100 transition-all duration-300 ${
          open ? "max-h-[400px] py-6" : "max-h-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col items-center gap-6">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-gray-700 font-medium hover:text-[#1d3d2f]"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="#contact"
            className="bg-[#1d3d2f] text-white px-6 py-3 rounded-full font-medium"
          >
            Get Consultation
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
