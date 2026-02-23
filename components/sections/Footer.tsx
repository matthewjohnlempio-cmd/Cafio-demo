'use client';

import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-center justify-between gap-6">

        {/* Left - Logo */}
        <div className="text-2xl font-[family-name:var(--font-accent)] tracking-wide text-[var(--color-light)]">
          Cafio
        </div>

        {/* Center - Copyright */}
        <div className="text-sm text-gray-500 text-center">
          Copyright © 2026 Cafio. Made by Matthew Lempio 😋
        </div>

        {/* Right - Social Icons */}
        <div className="flex items-center gap-6 text-[var(--color-light)] text-lg">
          <a
            href="#"
            className="hover:opacity-70 transition duration-300"
            aria-label="Twitter"
          >
            <FaXTwitter />
          </a>

          <a
            href="#"
            className="hover:opacity-70 transition duration-300"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>

          <a
            href="#"
            className="hover:opacity-70 transition duration-300"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </div>

      </div>
    </footer>
  );
}
