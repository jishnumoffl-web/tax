"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const About = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-12 lg:px-24 text-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-[#a3ff12]"></div>
              <div className="w-4 h-4 rounded-full bg-[#1d3d2f]"></div>
            </div>

            <span className="text-sm font-semibold uppercase tracking-wide">
              About Taxzim
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
            Trusted GST & Accounting <br /> Experts for Businesses
          </h2>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-20">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden h-72 md:h-96 relative">
            <Image
              src="/images/about.webp"
              alt="tax accounting team"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Taxzim provides professional GST registration, tax filing,
              accounting, and bookkeeping services for businesses and
              entrepreneurs. Our experienced team ensures compliance, accuracy,
              and timely reporting so you can focus on growing your business
              with confidence.
            </p>

            <div className="space-y-7">
              <ProgressBar label="GST Filing & Compliance" percentage={95} />

              <ProgressBar label="Accounting & Bookkeeping" percentage={90} />

              <ProgressBar label="Tax Consultancy & Advisory" percentage={92} />
            </div>

            <button className="mt-10 bg-[#1d3d2f] text-white px-8 py-4 rounded-full flex items-center gap-2 hover:bg-[#2a5542] transition-colors">
              Learn More
              <ArrowUpRight size={20} className="text-[#a3ff12]" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-gray-100">
          <StatItem value="500+" label="Businesses Served" />
          <StatItem value="1200+" label="GST Returns Filed" />
          <StatItem value="350+" label="Happy Clients" />
          <StatItem value="10+" label="Years Experience" />
        </div>
      </div>
    </section>
  );
};

/* Progress Bar */
const ProgressBar = ({ label, percentage }) => {
  return (
    <div>
      <div className="flex justify-between mb-2 text-sm font-semibold">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>

      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#1d3d2f]"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

/* Stats */
const StatItem = ({ value, label }) => {
  return (
    <div className="flex items-center gap-3">
      <div>
        <h3 className="text-3xl font-bold">{value}</h3>
        <p className="text-gray-500 text-sm">{label}</p>
      </div>

      <div className="flex -space-x-1">
        <div className="w-3 h-3 rounded-full bg-[#a3ff12]"></div>
        <div className="w-3 h-3 rounded-full bg-[#1d3d2f]"></div>
      </div>
    </div>
  );
};

export default About;
