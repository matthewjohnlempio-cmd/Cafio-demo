'use client';

import { useEffect, useRef, useState } from "react";

// components/sections/About.tsx
export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [titleVisible, setTitleVisible] = useState(false);
  const [taglineVisible, setTaglineVisible] = useState(false);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // Parallax scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const offset = window.innerHeight - rect.top;
      setScrollY(offset);

      // Reveal header & tagline separately
      setTitleVisible(offset > 100);
      setTaglineVisible(offset > 200);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for zig-zag reveal
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemsRef.current.forEach((el, index) => {
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(index);
          } else if (!entry.isIntersecting && activeIndex === index) {
            setActiveIndex(-1); // allow re-reveal when revisited
          }
        },
        { threshold: 0.6 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [activeIndex]);

  const content = [
    "It began not with a business plan, but with a feeling. A belief that coffee should slow the world down for just a moment. A space where the rush of the outside world softens the second you step inside.",
    "In the early mornings, before the city fully wakes, there’s a quiet rhythm. The hum of the grinder. The gentle steam rising. Light spilling across wooden tables. Those small rituals became the heartbeat of something much bigger.",
    "Over time, familiar faces returned. Students preparing for exams. Creatives sketching ideas into reality. Old friends reconnecting over stories that felt both new and nostalgic. The café slowly became a witness to countless chapters.",
    "Today, every cup we serve carries that same intention. Not perfection — but presence. Not speed — but care. Because what truly matters isn’t just what’s in the cup, but what happens around it."
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-[260vh] py-40 md:py-52 px-6 sm:px-12 lg:px-24 bg-[var(--color-cream)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">

        {/* Opening Quotation */}
        <span
          className="absolute left-0 top-32 text-[18rem] md:text-[24rem] lg:text-[30rem] font-[family-name:var(--font-serif)] text-[var(--color-espresso)]/10 leading-none pointer-events-none select-none transition-transform duration-300"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        >
          “
        </span>

        {/* Header */}
        <div className="text-center mb-48 relative z-10">
          <h2
            className={`
              text-6xl md:text-7xl lg:text-8xl
              font-[family-name:var(--font-serif)]
              font-bold
              text-[var(--color-espresso)]
              leading-none mb-10
              transition-all duration-1000 ease-out
              ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}
            style={{ transform: `translateY(${scrollY * 0.03}px)` }}
          >
            Our Story
          </h2>

          <p
            className={`
              text-3xl md:text-4xl lg:text-5xl
              font-light italic
              text-[var(--color-coffee)]
              transition-all duration-1000 ease-out delay-300
              ${taglineVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}
            style={{ transform: `translateY(${scrollY * 0.025}px)` }}
          >
            Built on Moments, Brewed with Intention
          </p>
        </div>

        {/* Zig-Zag Content */}
        <div className="relative space-y-64 md:space-y-80">

          {content.map((text, index) => {
            const isLeft = index % 2 === 0;
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                ref={(el) => {
                  itemsRef.current[index] = el;
                }}
                className={`w-full flex ${isLeft ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`
                    max-w-2xl
                    font-[family-name:var(--font-merriweather)]
                    text-[var(--color-coffee)]
                    text-lg md:text-xl lg:text-2xl
                    leading-relaxed
                    transition-all duration-700 ease-out
                    ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}
                  `}
                  style={{
                    transform: isActive ? `translateY(${scrollY * 0.02}px)` : undefined
                  }}
                >
                  {text}
                </div>
              </div>
            );
          })}

          {/* Closing Quotation */}
          <span
            className="absolute right-0 bottom-0 text-[18rem] md:text-[24rem] lg:text-[30rem] font-[family-name:var(--font-serif)] text-[var(--color-espresso)]/10 leading-none pointer-events-none select-none transition-transform duration-300"
            style={{ transform: `translateY(${scrollY * -0.08}px)` }}
          >
            ”
          </span>

        </div>
      </div>
    </section>
  );
}
