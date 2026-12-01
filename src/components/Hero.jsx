import React from 'react';

export default function Hero() {
  return (
    <div id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Image matching Image 1 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
      />

      {/* Dark Overlay with 0.65 opacity */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Hero Content - EXACT MATCH TO IMAGE 1 (NO EXTRA BUTTONS) */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white space-y-4">
        {/* Subtitle */}
        <h4 className="text-base sm:text-xl md:text-2xl font-normal tracking-wide text-white/95">
          2<sup>nd</sup> International Conference on
        </h4>

        {/* Conference Title */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Sustainable Business Practices, Legal Frameworks, &amp; Corporate Governance
          <span className="block mt-2 text-xl sm:text-3xl font-bold text-white">
            (ICSG 2027)
          </span>
        </h1>

        {/* Mode in Bright Orange (#f15a24) */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-wider" style={{ color: '#f15a24' }}>
          (HYBRID MODE)
        </h2>

        {/* Conference Dates */}
        <h3 className="text-base sm:text-xl font-medium text-white/90">
          2<sup>nd</sup> April, 2027
        </h3>

        <div className="pt-2">
          <p className="text-sm sm:text-base text-white/80 font-normal">
            Organized by
          </p>
          {/* Department / School in Bright Orange (#f15a24) */}
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-wide mt-1" style={{ color: '#f15a24' }}>
            School of Business
          </h2>
        </div>

        {/* Location & Venue */}
        <p className="text-sm sm:text-base text-white/90 font-medium">
          Surampalem, Andhra Pradesh, India
        </p>

        <p className="text-xs sm:text-sm text-white/80 max-w-3xl mx-auto pt-1">
          <span className="font-semibold text-white">Venue :</span> Aditya University, Surampalem, ADB Road, Kakinada District, A. P. – 533437.
        </p>
      </div>
    </div>
  );
}
