import React from 'react';
import { Mic2, Mail, Globe2, Building2, CheckCircle2 } from 'lucide-react';
import { conferenceData } from '../data/conferenceData';

export default function Speakers() {
  const speakers = conferenceData.distinguishedSpeakers || [];

  return (
    <section id="speakers" className="py-16 sm:py-20 bg-white text-slate-800 border-t border-slate-100">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#f15a24] border border-orange-200/70 text-[11px] font-bold uppercase tracking-wider">
            <Mic2 className="w-3.5 h-3.5" />
            Keynote &amp; Resource Persons
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#f27238] uppercase tracking-wide">
            Distinguished Speakers
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Distinguished International &amp; National Academic Leaders Confirmed for the 2nd International Conference (ICSG 2027)
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {speakers.map((speaker) => (
            <div
              key={speaker.sn}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-orange-200 transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3.5">
                {/* Top Row: Number, Country & Confirmed Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#fff4ed] text-[#f15a24] border border-orange-200/70 text-xs font-extrabold flex items-center justify-center shrink-0">
                      {String(speaker.sn).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                      <Globe2 className="w-3 h-3 text-[#f15a24]" />
                      {speaker.country}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    Confirmed
                  </span>
                </div>

                {/* Speaker Name & Primary Title */}
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {speaker.name}
                  </h3>
                  <p className="text-xs font-bold text-[#f15a24] mt-1">
                    {speaker.designation}
                  </p>
                </div>

                {/* Full Designation & Affiliation Details */}
                <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-600 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {speaker.details.map((line, i) => (
                        <div key={i} className={i === 0 ? 'font-semibold text-slate-800' : 'text-slate-600'}>
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer: Email ID */}
              <div className="pt-3 border-t border-slate-100">
                <a
                  href={`mailto:${speaker.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#f15a24] transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#f15a24] shrink-0" />
                  <span>{speaker.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
