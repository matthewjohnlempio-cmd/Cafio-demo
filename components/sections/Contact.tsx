'use client';

import React, { useEffect, useRef } from "react";
import {
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaEnvelope,
  FaDirections,
} from "react-icons/fa";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Reveal animation with revisit
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            blockRefs.current[index]?.classList.add(
              "opacity-100",
              "translate-y-0"
            );
          } else {
            blockRefs.current[index]?.classList.remove(
              "opacity-100",
              "translate-y-0"
            );
          }
        });
      },
      { threshold: 0.2 }
    );

    blockRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="bg-[var(--color-light)] text-white px-6 sm:px-12 lg:px-24 py-20">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row gap-12 md:justify-between mb-14">
          
          {/* Left Side - Address */}
          <div
            data-index="0"
            ref={(el) => {
              blockRefs.current[0] = el;
            }}
            className="md:w-1/2 space-y-4 transition-all duration-1000 transform opacity-0 translate-y-10"
          >
            <h3 className="flex items-center gap-3 text-3xl font-[family-name:var(--font-heading)] font-bold tracking-wide">
              <FaMapMarkerAlt className="text-white text-2xl" />
              Our Location
            </h3>

            <p className="text-lg leading-relaxed font-[family-name:var(--font-body)]">
              1182 Demo St, San Francisco, CA 94110, United States
            </p>

            <button className="mt-3 inline-flex items-center gap-2 px-6 py-3 bg-white text-[var(--color-light)] border border-white font-[family-name:var(--font-body)] font-semibold rounded-lg transition duration-300 shadow-md hover:bg-[var(--color-light)] hover:text-white ">
              <FaDirections />
              Get Direction
            </button>
          </div>

          {/* Right Side - Opening Hours */}
          <div
            data-index="1"
            ref={(el) => {
              blockRefs.current[1] = el;
            }}
            className="md:w-1/2 space-y-4 transition-all duration-1000 transform opacity-0 translate-y-10"
            style={{ transitionDelay: "150ms" }}
          >
            <h3 className="flex items-center gap-3 text-3xl font-[family-name:var(--font-heading)] font-bold tracking-wide">
              <FaClock className="text-white text-2xl" />
              Opening Hours
            </h3>

            <div className="text-lg leading-relaxed space-y-1 font-[family-name:var(--font-body)]">
              <p>Monday – Thursday</p>
              <p className="font-semibold">12pm – 10pm</p>

              <p className="mt-4">Friday – Sunday</p>
              <p className="font-semibold">12pm – 11pm</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          data-index="2"
          ref={(el) => {
            blockRefs.current[2] = el;
          }}
          className="w-full h-px bg-white/50 mb-12 transition-all duration-1000 transform opacity-0 translate-y-10"
          style={{ transitionDelay: "250ms" }}
        />

        {/* Reservation Section */}
        <div
          data-index="3"
          ref={(el) => {
            blockRefs.current[3] = el;
          }}
          className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-10 md:gap-0 md:justify-between transition-all duration-1000 transform opacity-0 translate-y-10"
          style={{ transitionDelay: "350ms" }}
        >

          {/* Start */}
          <div className="md:w-1/3">
            <h4 className="text-2xl font-[family-name:var(--font-heading)] font-bold tracking-wide">
              For Reservation
            </h4>
          </div>

          {/* Center - Phones */}
          <div className="md:w-1/3 space-y-3 font-[family-name:var(--font-body)]">
            <p className="flex items-center justify-center md:justify-start gap-3 text-lg">
              <FaPhoneAlt />
              +1-123 456 7890
            </p>
            <p className="flex items-center justify-center md:justify-start gap-3 text-lg">
              <FaPhoneAlt />
              +1-123 456 7891
            </p>
          </div>

          {/* End - Email */}
          <div className="md:w-1/3 font-[family-name:var(--font-body)]">
            <p className="flex items-center justify-center md:justify-end gap-3 text-lg">
              <FaEnvelope />
              book@example.com
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
