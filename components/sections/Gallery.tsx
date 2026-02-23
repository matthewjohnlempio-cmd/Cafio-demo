'use client';

import React, { useState } from "react";

export default function Gallery() {
  const images = [
    "https://i.imgur.com/JlZJj9H.png",
    "https://i.imgur.com/y92Crj3.png",
    "https://i.imgur.com/IGQc7c1.png",
    "https://i.imgur.com/IF9TsTw.png",
    "https://i.imgur.com/0A8uKmL.png",
    "https://i.imgur.com/JQ11j1j.png",
    "https://i.imgur.com/MO0lhAn.png",
    "https://i.imgur.com/iOBYrNI.png",
    "https://i.imgur.com/9potIbg.png",
    "https://i.imgur.com/QeUgN1l.png",
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="w-full py-16 bg-white flex justify-center">
      <div className="flex max-w-[1440px] w-full overflow-hidden items-start">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`transition-all duration-500 relative ${
              activeIndex === idx
                ? "flex-[30%] opacity-100"
                : activeIndex !== null
                ? "flex-1 opacity-20"  // fade only if some card is active
                : "flex-1 opacity-100" // default all visible
            }`}
            style={{
              marginTop:
                idx === 2 || idx === 6
                  ? "5%"
                  : idx === 1 || idx === 3 || idx === 5 || idx === 7 || idx === 9
                  ? "2.5%"
                  : "0",
            }}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="card__inner m-1 rounded-lg overflow-hidden bg-white relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
              <img
                src={img}
                alt={`Gallery ${idx + 1}`}
                className="w-full h-full object-cover object-center transition-transform duration-500 scale-100 hover:scale-105"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
