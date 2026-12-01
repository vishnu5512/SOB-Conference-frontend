import React from 'react';
import { conferenceData } from '../data/conferenceData';

export default function Dates() {
  return (
    <section id="registration-dates" className="py-16 bg-slate-50 border-t border-slate-200/70 text-slate-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Title & Subtitle matching Reference Image 3 */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#f27238] uppercase tracking-wide">
            Registration Dates
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Early bird registration before: 01-02-2027
          </p>
        </div>

        {/* Registration Dates Table matching Reference Image 3 */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white max-w-5xl mx-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                <th className="py-3 sm:py-3.5 px-3 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 w-16 sm:w-24 text-center border-r border-slate-200">
                  Sr. No.
                </th>
                <th className="py-3 sm:py-3.5 px-3 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 border-r border-slate-200">
                  Category
                </th>
                <th className="py-3 sm:py-3.5 px-3 sm:px-6 text-xs sm:text-sm font-bold text-slate-900">
                  Dates
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {conferenceData.importantDates.map((item) => (
                <tr key={item.sn} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 sm:py-3.5 px-3 sm:px-6 text-center text-slate-500 border-r border-slate-200 font-medium">
                    {item.sn}
                  </td>
                  <td className="py-3 sm:py-3.5 px-3 sm:px-6 font-semibold text-slate-800 border-r border-slate-200">
                    {item.category}
                  </td>
                  <td className="py-3 sm:py-3.5 px-3 sm:px-6 font-bold text-slate-900">
                    {item.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
