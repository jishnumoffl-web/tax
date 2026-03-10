"use client";

import React from "react";
import {
  FileText,
  Calculator,
  Briefcase,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <FileText size={28} />,
      title: "GST Registration",
      desc: "Quick and hassle-free GST registration services for startups, businesses, and professionals.",
    },
    {
      icon: <Calculator size={28} />,
      title: "GST Return Filing",
      desc: "Accurate and timely GST return filing to ensure full compliance with government regulations.",
    },
    {
      icon: <Briefcase size={28} />,
      title: "Accounting & Bookkeeping",
      desc: "Professional bookkeeping and accounting services to keep your financial records organized.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Tax Consultancy",
      desc: "Expert tax consultation to help businesses manage taxes efficiently and avoid penalties.",
    },
  ];

  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-[#a3ff12]"></div>
              <div className="w-4 h-4 rounded-full bg-[#1d3d2f]"></div>
            </div>

            <span className="text-sm font-semibold uppercase tracking-wide">
              Our Services
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Professional Tax & Accounting Services
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            We provide reliable GST, accounting, and tax consultancy services to
            help businesses stay compliant and grow confidently.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition duration-300 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d3d2f] text-[#a3ff12] mb-6">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.desc}
              </p>

              {/* Arrow */}
              <div className="mt-6 flex items-center text-[#1d3d2f] font-medium group-hover:gap-2 transition-all">
                Learn More
                <ArrowUpRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
