'use client';

import React, { useRef, useEffect, useState } from "react";

export default function Menu() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    console.log("Subscribed:", email);
    setEmail("");
  };

  // Carousel refs
  const containerRef1 = useRef<HTMLDivElement>(null);
  const offsetRef1 = useRef(0);
  const pauseRef1 = useRef(false);

  const containerRef2 = useRef<HTMLDivElement>(null);
  const offsetRef2 = useRef(0);
  const pauseRef2 = useRef(false);

  // Drag state
  const isDragging1 = useRef(false);
  const startX1 = useRef(0);
  const scrollLeft1 = useRef(0);

  const isDragging2 = useRef(false);
  const startX2 = useRef(0);
  const scrollLeft2 = useRef(0);

  // Header animation & parallax
  const headerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const menuItems1 = [
    { title: "Espresso", desc: "Rich and bold shot of concentrated coffee for a quick caffeine boost.", img: "https://i.imgur.com/imd2zsC.png" },
    { title: "Cappuccino", desc: "Espresso topped with steamed milk and a thick layer of foam.", img: "https://i.imgur.com/Jn1crMe.png" },
    { title: "Latte", desc: "Smooth espresso with lots of steamed milk and a light foam.", img: "https://i.imgur.com/psFTuQV.png" },
    { title: "Caramel Macchiato", desc: "Espresso layered with steamed milk and sweet caramel drizzle.", img: "https://i.imgur.com/lOjpiPO.png" },
    { title: "Matcha Latte", desc: "Creamy green tea latte with finely ground Japanese matcha.", img: "https://i.imgur.com/pKtrOHV.png" },
    { title: "Mocha", desc: "Chocolate-flavored espresso drink with steamed milk and whipped cream.", img: "https://i.imgur.com/bzJ1RLW.png" },
  ];

  const menuItems2 = [
    { title: "Croissant", desc: "Flaky and buttery pastry, perfect for breakfast or a snack.", img: "https://i.imgur.com/PtHcaxE.png" },
    { title: "Chocolate Muffin", desc: "Soft, chocolatey muffin that melts in your mouth.", img: "https://i.imgur.com/b65gIGc.png" },
    { title: "Lemon Tart", desc: "Tangy lemon custard in a crisp pastry shell.", img: "https://i.imgur.com/mw6nSUs.png" },
    { title: "Berry Smoothie", desc: "A refreshing blend of fresh berries, yogurt, and ice.", img: "https://i.imgur.com/gXHVqiL.png" },
    { title: "Vanilla Cheesecake", desc: "Creamy cheesecake with a smooth vanilla flavor and a buttery crust.", img: "https://i.imgur.com/Q30oDBC.png" },
    { title: "Iced Matcha Latte", desc: "Cold and energizing matcha latte, perfect for warm days.", img: "https://i.imgur.com/5w5PlGM.png" },
  ];

  const doubledItems1 = [...menuItems1, ...menuItems1];
  const doubledItems2 = [...menuItems2, ...menuItems2];

  // Auto-scrolling effect
  useEffect(() => {
    const speed = 0.5;
    let rafId: number;

    const step = () => {
      if (!pauseRef1.current && containerRef1.current && !isDragging1.current) {
        const width = containerRef1.current.scrollWidth / 2;
        offsetRef1.current += speed;
        if (offsetRef1.current >= width) offsetRef1.current -= width;
        if (offsetRef1.current < 0) offsetRef1.current += width;
        containerRef1.current.style.transform = `translateX(-${offsetRef1.current}px)`;
      }

      if (!pauseRef2.current && containerRef2.current && !isDragging2.current) {
        const width = containerRef2.current.scrollWidth / 2;
        offsetRef2.current -= speed;
        if (offsetRef2.current <= 0) offsetRef2.current += width;
        containerRef2.current.style.transform = `translateX(-${offsetRef2.current}px)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent, carousel: 1 | 2) => {
    const container = carousel === 1 ? containerRef1.current : containerRef2.current;
    if (!container) return;

    if (carousel === 1) {
      isDragging1.current = true;
      startX1.current = e.pageX - container.offsetLeft;
      scrollLeft1.current = offsetRef1.current;
    } else {
      isDragging2.current = true;
      startX2.current = e.pageX - container.offsetLeft;
      scrollLeft2.current = offsetRef2.current;
    }
  };

  const handleMouseMove = (e: React.MouseEvent, carousel: 1 | 2) => {
    const container = carousel === 1 ? containerRef1.current : containerRef2.current;
    if (!container) return;

    if ((carousel === 1 && !isDragging1.current) || (carousel === 2 && !isDragging2.current)) return;

    const x = e.pageX - container.offsetLeft;
    const walk = (carousel === 1 ? startX1.current - x : startX2.current - x);
    if (carousel === 1) offsetRef1.current = scrollLeft1.current + walk;
    else offsetRef2.current = scrollLeft2.current + walk;

    container.style.transform = `translateX(-${carousel === 1 ? offsetRef1.current : offsetRef2.current}px)`;
  };

  const handleMouseUp = (carousel: 1 | 2) => {
    if (carousel === 1) isDragging1.current = false;
    else isDragging2.current = false;
  };

  // Intersection Observer for reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    if (headerRef.current) observer.observe(headerRef.current);

    return () => {
      if (headerRef.current) observer.unobserve(headerRef.current);
    };
  }, []);


  return (
    <div className="relative overflow-x-hidden">

      {/* ===== MENU SECTION ===== */}
      <section id="menu" className="py-28 md:py-32 lg:py-36 bg-[var(--color-cream)] relative z-0">
        {/* Header with reveal & parallax */}
        <div
          ref={headerRef}
          className={`max-w-7xl mx-auto px-4 sm:px-8 lg:px-12
                      transition-all duration-700 ease-out
                      ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-[family-name:var(--font-heading)] font-bold text-[var(--color-espresso)] mb-6">
              We Serve
            </h2>
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-[family-name:var(--font-body)] font-light text-[var(--color-espresso)] max-w-4xl mx-auto leading-relaxed">
              It isn’t just coffee. We serve a variety of refreshments, snacks and delicacies to satisfy your taste buds and make sure you get the best experience with us.
            </p>
          </div>
        </div>

        {/* Carousel 1 */}
        <div
          className="overflow-hidden relative h-[480px] md:h-[520px] lg:h-[465px] w-full select-none"
          onMouseDown={(e) => handleMouseDown(e, 1)}
          onMouseMove={(e) => handleMouseMove(e, 1)}
          onMouseLeave={() => handleMouseUp(1)}
          onMouseUp={() => handleMouseUp(1)}
        >
          <div ref={containerRef1} className="mt-5 flex gap-6 md:gap-10 lg:gap-12" style={{ transform: "translateX(0)", transition: "transform 0s linear" }}>
            {doubledItems1.map((item, index) => (
              <div key={index} className="flex-shrink-0 w-[250px] sm:w-[300px] lg:w-[350px]" onMouseEnter={() => (pauseRef1.current = true)} onMouseLeave={() => (pauseRef1.current = false)}>
                <div className="
                  flex flex-col items-center text-center space-y-4 
                  bg-white rounded-xl shadow-lg p-4 h-full
                  transform transition-transform duration-300 ease-out
                  hover:scale-105 hover:-translate-y-2 hover:shadow-2xl
                ">
                  <div className="relative w-full aspect-square md:aspect-[4/3] overflow-hidden rounded-xl">
                    <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
                  </div>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-[family-name:var(--font-heading)] font-bold text-[var(--color-espresso)]">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base lg:text-lg text-[var(--color-espresso)] font-[family-name:var(--font-body)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel 2 */}
        <div
          className="overflow-hidden relative h-[480px] md:h-[520px] lg:h-[560px] w-full select-none"
          onMouseDown={(e) => handleMouseDown(e, 2)}
          onMouseMove={(e) => handleMouseMove(e, 2)}
          onMouseLeave={() => handleMouseUp(2)}
          onMouseUp={() => handleMouseUp(2)}
        >
          <div ref={containerRef2} className="flex gap-6 md:gap-10 lg:gap-12" style={{ transform: "translateX(0)", transition: "transform 0s linear" }}>
            {doubledItems2.map((item, index) => (
              <div key={index} className="mt-5 flex-shrink-0 w-[250px] sm:w-[300px] lg:w-[350px]" onMouseEnter={() => (pauseRef2.current = true)} onMouseLeave={() => (pauseRef2.current = false)}>
                <div className="
                  flex flex-col items-center text-center space-y-4 
                  bg-white rounded-xl shadow-lg p-4 h-full
                  transform transition-transform duration-300 ease-out
                  hover:scale-105 hover:-translate-y-2 hover:shadow-2xl
                ">
                  <div className="relative w-full aspect-square md:aspect-[4/3] overflow-hidden rounded-xl">
                    <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
                  </div>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-[family-name:var(--font-heading)] font-bold text-[var(--color-espresso)]">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base lg:text-lg text-[var(--color-espresso)] font-[family-name:var(--font-body)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
       
    </div>
  );
}
