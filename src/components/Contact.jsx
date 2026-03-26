"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const phoneNumber = "919961080466"; // your number (no +)

    const message = `Hello Taxzim,

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}

I would like to know more about your services.`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* LEFT */}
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
            Contact Taxzim today and our experts will guide you.
          </p>

          <div className="space-y-6 text-black">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d3d2f] text-[#a3ff12]">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-gray-700 font-medium">+91 9961080466</p>
                <p className="text-gray-700 font-medium">+91 8547163889</p>
              </div>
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
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-black">
          <h3 className="text-2xl font-semibold mb-6">Send us a message</h3>

          <form className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 placeholder:text-black focus:outline-none focus:border-[#1d3d2f]"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 placeholder:text-black focus:outline-none focus:border-[#1d3d2f]"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 placeholder:text-black focus:outline-none focus:border-[#1d3d2f]"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows={4}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 placeholder:text-black focus:outline-none focus:border-[#1d3d2f]"
            ></textarea>

            {/* Normal Submit (optional backend later) */}
            {/* <button
              type="submit"
              className="w-full bg-[#1d3d2f] text-white py-3 rounded-lg font-medium hover:bg-[#274f3d] transition"
            >
              Send Message
            </button> */}

            {/* WhatsApp Button */}
            <button
              type="button"
              onClick={handleWhatsApp}
              className="w-full border border-[#25D366] text-[#25D366] py-3 rounded-lg font-medium hover:bg-[#25D366] hover:text-white transition"
            >
              Enquire on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
