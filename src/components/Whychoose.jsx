"use client";

import React from "react";
import { CheckCircle, ShieldCheck, Clock, Users } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <ShieldCheck size={28} />,
      title: "Trusted Professionals",
      desc: "Our experienced tax professionals ensure accurate GST filing and financial compliance for your business.",
    },
    {
      icon: <Clock size={28} />,
      title: "Timely Services",
      desc: "We ensure all GST filings, tax submissions, and compliance tasks are completed on time.",
    },
    {
      icon: <Users size={28} />,
      title: "Dedicated Client Support",
      desc: "Our team provides continuous support and consultation to help businesses manage taxes efficiently.",
    },
    {
      icon: <CheckCircle size={28} />,
      title: "100% Compliance",
      desc: "We follow government regulations and standards to ensure your business stays fully compliant.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-[#a3ff12]"></div>
              <div className="w-4 h-4 rounded-full bg-[#1d3d2f]"></div>
            </div>

            <span className="text-sm font-semibold uppercase  text-black  tracking-wide">
              Why Choose Us
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Why Businesses Trust Taxzim
          </h2>

          <p className="text-gray-500 text-lg mb-10">
            We help businesses simplify GST compliance, accounting, and
            financial management with reliable and professional services.
          </p>

          <div className="space-y-6">
            {features.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d3d2f] text-[#a3ff12]">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[350px] md:h-[500px] rounded-3xl overflow-hidden">
          <img
            src="/images/why.webp"
            alt="tax consulting"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
