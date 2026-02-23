// components/Header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaXTwitter, FaFacebookF, FaInstagram } from 'react-icons/fa6';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative w-full z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col py-4 md:py-6">

          {/* Top Row */}
          <div className="flex items-center justify-between w-full">

            {/* Left: Social + Welcome (hidden on small screens) */}
            <div className="hidden md:flex flex-col items-start gap-2">
              <div className="flex items-center gap-6">
                <a href="https://x.com/Cafio" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80 transition">
                  <FaXTwitter className="h-5 w-5" />
                </a>
                <a href="https://facebook.com/Cafio" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80 transition">
                  <FaFacebookF className="h-5 w-5" />
                </a>
                <a href="https://instagram.com/Cafio" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-80 transition">
                  <FaInstagram className="h-5 w-5" />
                </a>
              </div>

              <p className="text-white/90 font-[family-name:var(--font-serif)] text-sm font-medium tracking-wider uppercase">
                - Welcome to Cafio
              </p>
            </div>

            {/* Center: Logo */}
            <div className="flex-1 text-center md:flex-none">
              <Link
                href="/"
                className="text-3xl sm:text-4xl md:text-5xl text-white font-[family-name:var(--font-accent)]"
              >
                Cafio
              </Link>
            </div>

            {/* Right: Desktop Button */}
            <div className="hidden md:block">
              <Link
                href="/#contact"
                className="inline-flex items-center px-6 py-3 bg-transparent border border-white text-white font-medium transition-all duration-300 hover:bg-white hover:text-[var(--color-coffee)]"
              >
                Book a Table
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white text-3xl"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex mt-6 justify-center gap-10">
            {['About', 'Menu', 'Testimonials', 'Gallery', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`/#${item.toLowerCase()}`}
                className="relative px-4 py-2 text-white/90 hover:text-white font-medium text-lg transition-colors duration-300 group"
              >
                {item}
                <span className="absolute inset-0 border border-white scale-0 transition-transform duration-300 ease-out group-hover:scale-100" />
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden mt-6 flex flex-col items-center gap-6 bg-black/90 backdrop-blur-md py-8 rounded-xl">
              {['About', 'Menu', 'Testimonials', 'Gallery', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`/#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-lg font-medium hover:opacity-80 transition"
                >
                  {item}
                </Link>
              ))}

              <Link
                href="/#contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 px-6 py-3 border border-white text-white hover:bg-white hover:text-[var(--color-coffee)] transition"
              >
                Book a Table
              </Link>
            </div>
          )}

        </div>
      </div>
    </header>
  );
}
