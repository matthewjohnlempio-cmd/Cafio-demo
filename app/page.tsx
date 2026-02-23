// app/page.tsx
'use client';

import { useEffect, useState } from "react";
import Header from '@/components/Header';
import About from '@/components/sections/About';
import Quote from '@/components/sections/Quote';
import Menu from '@/components/sections/Menu';
import Reviews from "@/components/sections/Reviews";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

import Link from 'next/link';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  // Track scroll for hero parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Hero wrapper – full-screen part */}
      <div
        className="h-screen bg-cover bg-center bg-no-repeat relative flex flex-col overflow-hidden"
        style={{
          backgroundImage: "url('https://i.imgur.com/wAWpyI5.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-0" />

        <div className="relative z-50">
          <Header />
        </div>

        <main
          className="relative z-10 flex-grow flex items-center pl-6 sm:pl-12 lg:pl-24"
          style={{
            transform: `translateY(-${scrollY * 0.2}px)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <div className="w-full text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-[family-name:var(--font-serif)] text-white/90 font-light mb-10 md:mb-12 drop-shadow-lg">
              Start Your Day
            </h1>

            <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-[family-name:var(--font-serif)] text-white/90 font-light mb-10 md:mb-12 drop-shadow-lg">
              with a Perfect Cup
            </p>

            <Link
              href="#menu"
              className="inline-flex items-center px-6 py-3 bg-transparent border border-white text-white font-medium transition-all duration-300 hover:bg-white hover:text-[var(--color-coffee)] shadow-md hover:shadow-lg"
            >
              Discover More
            </Link>
          </div>
        </main>
      </div>

      {/* About Us – scrolls naturally after hero */}
      <About />

      {/* Other sections */}
      <Quote />
      <Menu />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}
