// Subscription.tsx
'use client';
import React, { useState } from "react";

export default function Subscription() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    console.log("Subscribed:", email);
    setEmail("");
  };

  return (
    <section className="absolute left-1/2 -translate-x-1/2 -top-40 w-full max-w-5xl px-4 sm:px-6 lg:px-12 z-50 -mt-15">
      <div className="bg-white rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] p-6 sm:p-10 md:p-14 lg:p-16 text-center">
        
        <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-black font-[family-name:var(--font-heading)] font-light leading-tight">
          Become Part of Our Coffee Community
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed">
          Enjoy members-only offers, seasonal specials, and freshly brewed updates delivered straight to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-end justify-center gap-4 max-w-2xl mx-auto">
          
          <div className="w-full sm:flex-1 text-left">
            <label className="block text-sm mb-2 font-medium text-gray-800">
              Email *
            </label>
            <input
              type="email"
              placeholder="Your email please"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 sm:px-5 py-3 sm:py-4 rounded-lg text-black focus:outline-none ring-2 ring-gray-300 focus:ring-4 focus:ring-[var(--color-coffee)] transition"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-[var(--color-coffee)] text-white font-semibold rounded-lg hover:bg-[#8b5e3c] transition duration-300 mt-4 sm:mt-0"
          >
            Subscribe
          </button>

        </form>
      </div>
    </section>
  );
}
