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
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 lg:px-24 h-[80px]">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-[#1d3d2f]">
            <img src="/images/logo.webp" alt="logo" className="h-12" />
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

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="#contact"
              className="bg-[#1d3d2f] text-white px-6 py-3 rounded-full font-medium hover:bg-[#274f3d] transition"
            >
              Get Consultation
            </Link>
          </div>

          {/* Mobile Button */}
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

      {/* ✅ FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919961080466?text=Hello%20Taxzim,%20I%20need%20help%20with%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:scale-105 active:scale-95 transition duration-300"
      >
        {/* WhatsApp Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-5 h-5 fill-white"
        >
          <path d="M16 .396C7.164.396 0 7.56 0 16.396c0 2.885.757 5.595 2.08 7.965L0 32l7.828-2.052A15.93 15.93 0 0016 32c8.836 0 16-7.164 16-16.396C32 7.56 24.836.396 16 .396zm0 29.2a13.14 13.14 0 01-6.7-1.835l-.48-.285-4.64 1.215 1.24-4.52-.31-.465A13.106 13.106 0 012.86 16.4c0-7.24 5.9-13.14 13.14-13.14 7.24 0 13.14 5.9 13.14 13.14 0 7.24-5.9 13.14-13.14 13.14zm7.39-9.82c-.4-.2-2.36-1.165-2.73-1.3-.37-.135-.64-.2-.91.2-.27.4-1.05 1.3-1.29 1.565-.24.27-.48.3-.88.1-.4-.2-1.7-.625-3.24-2-.12-.11-.24-.23-.35-.35-1.37-1.53-1.8-2.83-2-3.24-.2-.4-.02-.62.15-.82.16-.2.36-.48.54-.72.18-.24.24-.4.36-.67.12-.27.06-.5-.03-.7-.1-.2-.91-2.2-1.25-3.01-.33-.8-.67-.7-.91-.7h-.78c-.27 0-.7.1-1.07.5-.37.4-1.4 1.37-1.4 3.34 0 1.97 1.43 3.87 1.63 4.14.2.27 2.82 4.3 6.83 6.02.95.41 1.69.66 2.27.84.95.3 1.81.26 2.5.16.76-.11 2.36-.96 2.7-1.89.33-.93.33-1.73.23-1.89-.1-.16-.36-.25-.76-.45z" />
        </svg>

        <span className="hidden sm:block text-sm font-medium">WhatsApp</span>
      </a>
    </>
  );
};

export default Navbar;
