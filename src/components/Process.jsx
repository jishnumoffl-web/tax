"use client";

import React from "react";
import { PhoneCall, FileCheck, Calculator, ShieldCheck } from "lucide-react";

const Process = () => {
  const steps = [
    {
      icon: <PhoneCall size={28} />,
      title: "Free Consultation",
      desc: "Discuss your business needs and tax requirements with our experts to understand the best solutions.",
    },
    {
      icon: <FileCheck size={28} />,
      title: "Document Collection",
      desc: "Share the required documents securely with our team for GST registration or tax filing.",
    },
    {
      icon: <Calculator size={28} />,
      title: "Processing & Filing",
      desc: "Our professionals prepare and file your GST returns and financial documents accurately.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Compliance & Support",
      desc: "We ensure continuous compliance and provide support for all your tax and accounting needs.",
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

            <span className=" text-black    text-sm font-semibold uppercase tracking-wide">
              Our Process
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Simple Steps to Get Started
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            We follow a simple and transparent process to help businesses manage
            GST compliance and accounting smoothly.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1d3d2f] text-[#a3ff12] mb-6">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold text-black    mb-3">
                {step.title}
              </h3>

              <p className="text-gray-500 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
