import React from 'react';
import {
  ShieldCheck,
  Landmark,
  Target,
  Users,
  Truck,
  BarChart3,
  Globe,
  Scale,
  Lightbulb,
  Brain
} from 'lucide-react';
import { conferenceData } from '../data/conferenceData';
import SunBullet from './SunBullet';

// Content-matched custom icons for each of the 10 business tracks
const trackIcons = {
  '1': ShieldCheck,   // Track 01: Ethics, Governance & Strategy
  '2': Landmark,      // Track 02: Finance, Banking & Taxation
  '3': Target,        // Track 03: Marketing & Consumer Governance
  '4': Users,         // Track 04: HR & Labor Frameworks
  '5': Truck,         // Track 05: Logistics & Supply Chain Sustainability
  '6': BarChart3,     // Track 06: Business Analytics & Data Governance
  '7': Globe,         // Track 07: Digital Marketing & E-Commerce Legalities
  '8': Scale,         // Track 08: Legal & Business Environment
  '9': Lightbulb,     // Track 09: Entrepreneurship & Innovation
  '10': Brain         // Track 10: Information Systems & Cognitive Intelligence
};

export default function Tracks() {
  return (
    <section id="call-for-papers" className="py-16 sm:py-20 bg-slate-50 text-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Exact replica of Reference Image */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f15a24] mb-3">
            Call For Papers
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            The conference invites papers on sustainable business practices, legal frameworks and corporate governance. The following themes and subthemes are drawn from the supplied brochure.
          </p>
        </div>

        {/* Tracks Grid (2 Columns, EXACT MATCH to Reference Image) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {conferenceData.tracks.map((track) => {
            const TrackIcon = trackIcons[track.number] || ShieldCheck;

            return (
              <div
                key={track.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-200 p-6 sm:p-7 flex flex-col justify-start"
              >
                {/* Track Header matching Reference with items-start alignment */}
                <div className="flex items-start gap-4">
                  {/* Circular Peach/Orange Badge */}
                  <div className="w-12 h-12 rounded-full bg-[#fff4ed] text-[#f15a24] flex items-center justify-center shrink-0">
                    <TrackIcon className="w-6 h-6 text-[#f15a24] stroke-[1.8]" />
                  </div>

                  {/* Track Pill Badge & Bold Title */}
                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-[#fff4ed] text-[#f15a24] mb-1.5">
                      Track {track.number}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
                      {track.title}
                    </h3>
                  </div>
                </div>

                {/* Subtle Separator */}
                <div className="border-b border-slate-100 my-4" />

                {/* Bullet Points with Aditya Sun Bullet */}
                <ul className="space-y-2.5">
                  {track.topics.map((topic, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-slate-600 text-[14px] sm:text-[14.5px] leading-relaxed">
                      <SunBullet className="w-4 h-4 shrink-0 mt-1 object-contain" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Interdisciplinary note */}
        <div className="mt-8 p-4 rounded-xl bg-orange-50/70 border border-orange-200/80 text-center text-xs sm:text-sm text-slate-700">
          <span className="font-bold text-[#f15a24]">Note:</span> Besides the above themes, papers from diverse interdisciplinary areas will also be accepted.
        </div>
      </div>
    </section>
  );
}
