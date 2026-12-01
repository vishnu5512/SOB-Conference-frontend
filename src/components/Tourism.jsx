import React from 'react';
import { conferenceData } from '../data/conferenceData';

export default function Tourism() {
  return (
    <section id="places" className="py-16 bg-white text-slate-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#fd6607]">
            Places Near Kakinada &amp; Rajahmundry
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {conferenceData.placesToVisit.map((place, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-full h-48 sm:h-52 bg-slate-100 overflow-hidden">
                <img
                  src={place.image}
                  alt={place.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80';
                  }}
                />
              </div>

              <div className="p-4 text-center flex flex-col items-center justify-between flex-1">
                <h4 className="text-sm font-semibold text-slate-800 mb-3 line-clamp-1">
                  {place.title}
                </h4>

                <a
                  href={place.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#fca311] hover:bg-[#e8950f] text-slate-900 font-semibold text-xs px-6 py-1.5 rounded-full transition-colors inline-block shadow-xs"
                >
                  Visit
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
