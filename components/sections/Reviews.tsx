'use client';

import React, { useEffect, useRef } from "react";
import Subscription from "./Subscription";

export default function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reviewRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      name: "Carlos",
      role: "Coffee Enthusiast",
      image: "https://i.imgur.com/yGsYu4O.png",
      text: "The smoothest coffee I’ve had in years. Rich, balanced, and unforgettable.",
    },
    {
      name: "Julia",
      role: "Barista",
      image: "https://i.imgur.com/ULoUJyT.png",
      text: "Fresh aroma and perfectly roasted beans. You can taste the quality.",
    },
    {
      name: "Amy",
      role: "Entrepreneur",
      image: "https://i.imgur.com/ScK86PU.png",
      text: "Absolutely love the espresso blend. It feels premium in every sip.",
    },
    {
      name: "Lisa",
      role: "Designer",
      image: "https://i.imgur.com/1LBg4tU.png",
      text: "Fast delivery and beautiful packaging. A luxury coffee experience.",
    },
    {
      name: "Edward",
      role: "Business Owner",
      image: "https://i.imgur.com/cOKV30q.png",
      text: "Exceptional flavor depth. This is now my daily ritual.",
    },
    {
      name: "Daniel",
      role: "Creative Director",
      image: "https://i.imgur.com/ePyGMCu.png",
      text: "Refined, smooth, and incredibly satisfying.",
    },
  ];

  // Reveal animation for review cards (with revisit)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            reviewRefs.current[index]?.classList.add(
              "opacity-100",
              "translate-y-0"
            );
          } else {
            reviewRefs.current[index]?.classList.remove(
              "opacity-100",
              "translate-y-0"
            );
          }
        });
      },
      { threshold: 0.2 }
    );

    reviewRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Reveal animation for title/subtext (with revisit)
  useEffect(() => {
    if (!titleRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          titleRef.current?.classList.add("opacity-100", "translate-y-0");
        } else {
          titleRef.current?.classList.remove("opacity-100", "translate-y-0");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(titleRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-32 px-6 bg-white"
    >
      <Subscription />

      <div
        ref={titleRef}
        className="max-w-6xl mx-auto text-center mb-20 pt-40 transition-all duration-1000 transform opacity-0 translate-y-10"
      >
        <h2 className="text-4xl md:text-5xl font-semibold text-black">
          What Our Customers Say
        </h2>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto">
          Trusted by coffee lovers who value quality, craftsmanship, and flavor.
        </p>
      </div>

      {/* Review Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
        {reviews.map((review, index) => (
          <div
            key={index}
            data-index={index}
            ref={(el) => {
              reviewRefs.current[index] = el;
            }}
            className="bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-700 transform opacity-0 translate-y-10 hover:-translate-y-2"
            style={{ transitionDelay: `${index * 120}ms` }}
          >
            {/* Quote */}
            <p className="text-gray-700 leading-relaxed mb-8">
              “{review.text}”
            </p>

            {/* User */}
            <div className="flex items-center gap-4">
              <img
                src={review.image}
                alt={review.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-medium text-black">{review.name}</p>
                <p className="text-sm text-gray-500">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
