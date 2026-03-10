"use client";

import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rahul Menon",
      role: "Business Owner",
      review:
        "Taxzim made GST registration and filing extremely simple for our company. Their team is professional and always responsive.",
    },
    {
      name: "Anjali Nair",
      role: "Startup Founder",
      review:
        "Very reliable accounting services. They handle all our GST returns and bookkeeping efficiently.",
    },
    {
      name: "Arun Kumar",
      role: "Entrepreneur",
      review:
        "The Taxzim team provided excellent tax consultation and helped us stay compliant without stress.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-[#a3ff12]"></div>
              <div className="w-4 h-4 rounded-full bg-[#1d3d2f]"></div>
            </div>

            <span className="text-sm font-semibold text-black  uppercase tracking-wide">
              Testimonials
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            What Our Clients Say
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Businesses trust Taxzim for reliable GST compliance, accounting
            services, and expert financial guidance.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-2xl border border-gray-100"
            >
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                "{item.review}"
              </p>

              <div>
                <h4 className="font-semibold text-gray-900">{item.name}</h4>
                <span className="text-sm text-gray-500">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
