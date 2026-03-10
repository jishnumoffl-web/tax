"use client";

import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* LEFT CONTENT */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-[#a3ff12]"></div>
              <div className="w-4 h-4 rounded-full bg-[#1d3d2f]"></div>
            </div>

            <span className="text-sm font-semibold uppercase text-black tracking-wide">
              Contact Us
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get Free Tax Consultation
          </h2>

          <p className="text-gray-500 mb-10">
            Need help with GST registration, tax filing, or accounting services?
            Contact Taxzim today and our experts will guide you through the
            process.
          </p>

          <div className="space-y-6 text-black">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d3d2f] text-[#a3ff12]">
                <Phone size={22} />
              </div>
              <span className="text-gray-700 font-medium">+91 9961080466</span>{" "}
              <br />
              <span className="text-gray-700 font-medium">+91 8547163889</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d3d2f] text-[#a3ff12]">
                <Mail size={22} />
              </div>
              <span className="text-gray-700 font-medium">
                taxzim@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d3d2f] text-[#a3ff12]">
                <MapPin size={22} />
              </div>
              <span className="text-gray-700 font-medium">
                Kochi & Karunagappally, Kerala
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border text-black border-gray-100">
          <h3 className="text-2xl font-semibold mb-6">Send us a message</h3>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border text-black placeholder:text-black border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-[#1d3d2f]"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-200 placeholder:text-black rounded-lg px-4 py-3 focus:outline-none focus:border-[#1d3d2f]"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border border-gray-200  placeholder:text-black rounded-lg px-4 py-3 focus:outline-none focus:border-[#1d3d2f]"
            />

            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full border border-gray-200 placeholder:text-black rounded-lg px-4 py-3 focus:outline-none focus:border-[#1d3d2f]"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#1d3d2f] text-white placeholder:text-black py-3 rounded-lg font-medium hover:bg-[#274f3d] transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
