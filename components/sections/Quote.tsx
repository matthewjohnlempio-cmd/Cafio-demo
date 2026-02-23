'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer';
import 'react-photo-sphere-viewer/dist/index.css';

export default function Quote() {
  const [quoteVisible, setQuoteVisible] = useState(false);
  const [ownerVisible, setOwnerVisible] = useState(false);
  const quoteRef = useRef<HTMLDivElement>(null);
  const ownerRef = useRef<HTMLParagraphElement>(null);

  // Observe quote block
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setQuoteVisible(entry.isIntersecting); // toggle visibility on scroll in/out
      },
      { threshold: 0.3 }
    );
    if (quoteRef.current) observer.observe(quoteRef.current);
    return () => observer.disconnect();
  }, []);

  // Observe owner text
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOwnerVisible(entry.isIntersecting); // toggle visibility on scroll in/out
      },
      { threshold: 0.3 }
    );
    if (ownerRef.current) observer.observe(ownerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
  id="quote"
  className="relative h-[140vh] w-full flex items-center justify-center overflow-hidden"
>

      {/* 360 Background */}
      <div className="absolute inset-0 z-0">
        <ReactPhotoSphereViewer
          src="https://i.imgur.com/hBeh00n.jpeg"
          height="140vh"
          width="100vw"
          navbar={false}
          defaultYaw={0}
          defaultPitch={0}
          defaultZoomLvl={0}
          minFov={30}
          maxFov={90}
          mousewheel={false}
          touchmoveTwoFingers={false}
          moveInertia={true}
          gyroscope={true}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto text-center px-6 sm:px-12 lg:px-24 pointer-events-none select-none">
        
        {/* Quote Block */}
        <div
          ref={quoteRef}
          className={`relative mb-8 md:mb-12 transition-all duration-[1200ms] ease-out transform ${
            quoteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="absolute -left-10 md:-left-16 -top-4 md:-top-8 text-[6rem] md:text-[10rem] lg:text-[12rem] font-serif text-white/12 leading-none">
            “
          </span>
          <span className="absolute -right-10 md:-right-16 -bottom-8 md:-bottom-12 text-[6rem] md:text-[10rem] lg:text-[12rem] font-serif text-white/12 leading-none rotate-180">
            ”
          </span>

          <blockquote className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-[family-name:var(--font-merriweather)] font-light text-white leading-snug tracking-wide drop-shadow-2xl px-6 md:px-12 lg:px-16">
            Coffee is just the beginning — what we truly serve here are conversations, connections, and a place to feel at home.
          </blockquote>
        </div>

        {/* Owner Text */}
        <p
          ref={ownerRef}
          className={`mt-6 md:mt-8 text-lg sm:text-xl md:text-2xl lg:text-3xl font-[family-name:var(--font-serif)] font-medium text-white/85 transition-all duration-[1200ms] ease-out transform ${
            ownerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          — Matthew Lempio, Owner
        </p>
      </div>
    </section>
  );
}
