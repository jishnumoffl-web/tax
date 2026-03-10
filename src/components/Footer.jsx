"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#1d3d2f] text-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Logo & Description */}
        <div>
          <img src="/images/logo.webp" alt="" className="h-12 bg-white" />

          <p className="text-gray-300 text-sm leading-relaxed">
            Taxzim provides reliable GST registration, tax filing, accounting,
            and consultancy services for businesses and entrepreneurs across
            Kerala.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>

          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <Link href="#about" className="hover:text-[#a3ff12] transition">
                About Us
              </Link>
            </li>

            <li>
              <Link
                href="#services"
                className="hover:text-[#a3ff12] transition"
              >
                Services
              </Link>
            </li>

            <li>
              <Link href="#process" className="hover:text-[#a3ff12] transition">
                Our Process
              </Link>
            </li>

            <li>
              <Link href="#contact" className="hover:text-[#a3ff12] transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Services</h3>

          <ul className="space-y-3 text-gray-300 text-sm">
            <li>GST Registration</li>
            <li>GST Return Filing</li>
            <li>Accounting & Bookkeeping</li>
            <li>Tax Consultancy</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact</h3>

          <div className="space-y-4 text-gray-300 text-sm">
            <div className="flex items-center gap-3">
              <Phone size={16} />
              <span>+91 9961080466</span>
              <span>+91 8547163889</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={16} />
              <span>taxzim@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={16} />
              <span>Kochi & Karunagappally, Kerala</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-600 mt-12 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Taxzim. All rights reserved.Developed by{" "}
        <a href="https://leadronmedia.com">Leadron Media</a>
      </div>
    </footer>
  );
};

export default Footer;
