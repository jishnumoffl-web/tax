"use client";

import React, { useState } from "react";

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const services = [
    {
      title: "Corporate Restructuring",
      image: "/images/1.webp",
      points: [
        "Restructuring Advisory",
        "Special Situations Mergers, Amalgamations and Takeovers (M&A)",
        "Insolvency and Bankruptcy",
        "Corporate Finance and Investment Banking",
        "Interim & Crisis Management",
        "Project Report Preparation",
        "Project Funding Services",
        "Turnaround Services",
      ],
    },
    {
      title: "Company / LLP / Society and Trust Compliance",
      image: "/images/2.webp",
      points: [
        "Company/NGO/Trust/Society Registration",
        "Company/NGO/Trust/Society Annual Compliance",
        "LLP Annual Filings",
        "LLP Formations",
        "FC-GPR and RBI Compliance",
        "Company Strike Off and LLP Closure",
        "Foreign Company Setup in India",
      ],
    },
    {
      title: "Auditing Services",
      image: "/images/3.webp",
      points: [
        "Tax Audit",
        "Statutory Audit",
        "International Audit",
        "Stock Audit",
        "Fixed Asset Audit",
        "Management Audit",
        "Due Diligence",
      ],
    },
    {
      title: "Taxation and Compliance",
      image: "/images/4.webp",
      points: [
        "Corporate Tax",
        "Income Tax Litigation Services",
        "Direct & Indirect Tax – Overview",
        "Income Tax Return Filing",
        "Certification & Attestation Services",
        "Faceless Assessments under Income Taxg",
        "Lower Deduction Certificate",
        "80G & 12A Registration",
        "TDS & TCS Return Filing",
        "Goods and Services Tax (GST)",
      ],
    },
    {
      title: "Goods & Services Tax (GST)",
      image: "/images/5.webp",
      points: [
        "Goods & Service Tax Registration",
        "GST Consultancy Services",
        "GST Audit",
        "GST Return",
        "GST Registration",
        "GST Litigation Services",
        "GST Compliance Services",
        "GST Refunds",
      ],
    },
    {
      title: "Accounting and Bookkeeping and BPO Services",
      image: "/images/6.webp",
      points: [
        "Overview",
        "Virtual Accounting and Bookkeeping",
        "Payroll Management",
        "Business Process Outsourcing like back-office support",
        "Accounting and Bookkeeping",
      ],
    },
    {
      title: "Business Registrations",
      image: "/images/7.webp",
      points: [
        "Import Export Code",
        "Shops & Establishment",
        "MSME",
        "NGO / Trust / Society",
        "FSSAI Registration & Licensing",
        "NITI Aayog Registration",
        "Start-up Registrations",
      ],
    },
    {
      title: "International Taxation and Auditing",
      image: "/images/8.webp",
      points: [
        "VAT Registration & Compliance (UAE, KSA, Bahrain, Oman, Qatar)",
        "VAT Return Filing & Documentation",
        "Internal Audit & Risk Advisory",
        "Corporate Tax Advisory (UAE & GCC)",
        "Financial Statement Review & Audit Support",
        "Accounting & Bookkeeping as per GCC Regulations",
        "Business Setup & Tax Structuring in GCCs",
      ],
    },
    {
      title: "Banking and Funding Support",
      image: "/images/9.webp",
      points: [
        "Business Loan Assistance",
        "Project Financing",
        "Working Capital Funding",
        "MSME Loan Support",
        "Startup Funding & Advisory",
        "Bank Account Opening Assistance",
        "Financial Projections & Reports",
        "Subsidy & Government Scheme Assistance",
        ,
      ],
    },
  ];

  const handleClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wide text-gray-600">
            Our Services
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Professional Tax & Accounting Services
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            We provide reliable GST, accounting, and tax consultancy services.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className="relative group overflow-hidden rounded-xl cursor-pointer"
              >
                {/* Image */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-[260px] object-cover transition duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className={`absolute inset-0 transition duration-300 ${
                    isActive
                      ? "bg-black/70"
                      : "bg-black/40 group-hover:bg-black/70"
                  }`}
                ></div>

                {/* Default Title */}
                <div
                  className={`absolute bottom-4 left-4 right-4 transition duration-300 ${
                    isActive ? "opacity-0" : "group-hover:opacity-0"
                  }`}
                >
                  <h3 className="text-white font-semibold text-lg">
                    {service.title}
                  </h3>
                </div>

                {/* Content */}
                <div
                  className={`absolute inset-0 p-5 flex flex-col transition duration-300 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <h3 className="text-white font-semibold text-lg mb-3 border-b border-white/30 pb-2">
                    {service.title}
                  </h3>

                  <ul className="text-white text-sm space-y-1 overflow-y-auto pr-2">
                    {service.points.map((point, i) => (
                      <li key={i} className="flex gap-2">
                        <span>•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
