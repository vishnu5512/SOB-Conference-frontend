import React, { useState } from 'react';
import { Check } from 'lucide-react';

export default function Venue() {
  const routes = [
    {
      id: 'kkd-station',
      name: 'From KKD Station',
      icon: '🚆',
      mapUrl: 'https://maps.google.com/maps?saddr=Kakinada+Town+Railway+Station,+Kakinada&daddr=Aditya+Engineering+College,+Surampalem,+Andhra+Pradesh&output=embed'
    },
    {
      id: 'rjy-station',
      name: 'From RJY Station',
      icon: '🚆',
      mapUrl: 'https://maps.google.com/maps?saddr=Rajahmundry+Railway+Station,+Rajamahendravaram&daddr=Aditya+Engineering+College,+Surampalem,+Andhra+Pradesh&output=embed'
    },
    {
      id: 'rjy-airport',
      name: 'From RJY Airport',
      icon: '✈️',
      mapUrl: 'https://maps.google.com/maps?saddr=Rajahmundry+Airport,+Madhurapudi&daddr=Aditya+Engineering+College,+Surampalem,+Andhra+Pradesh&output=embed'
    },
    {
      id: 'vjw-airport',
      name: 'From VJW Airport',
      icon: '✈️',
      mapUrl: 'https://maps.google.com/maps?saddr=Vijayawada+International+Airport,+Gannavaram&daddr=Aditya+Engineering+College,+Surampalem,+Andhra+Pradesh&output=embed'
    }
  ];

  // Default selected to 'From VJW Airport' as shown in reference screenshot
  const [activeRoute, setActiveRoute] = useState(routes[3]);

  return (
    <section id="venue" className="py-14 sm:py-16 bg-slate-50 text-slate-800 border-t border-slate-200/70">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Venue Card Container - Exact match to Reference Screenshot */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-4">
          {/* Header */}
          <div className="text-center space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-[#f27238] tracking-wide">
              ADITYA UNIVERSITY, Surampalem | Venue
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Aditya Nagar, ADB Road, Surampalem, Kakinada District, Andhra Pradesh, INDIA. Pin: 533437
            </p>
          </div>

          <div className="border-b border-slate-200/80 my-3" />

          {/* Route Pill Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
            {routes.map((route) => {
              const isActive = activeRoute.id === route.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setActiveRoute(route)}
                  className={`px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#0066cc] text-white shadow-sm'
                      : 'bg-white border border-slate-300 text-slate-700 hover:border-blue-400 hover:text-blue-600 shadow-xs'
                  }`}
                >
                  <span>{route.name}</span>
                  <span className="text-sm">{route.icon}</span>
                  {isActive && <Check className="w-3.5 h-3.5 text-white ml-0.5 stroke-[3]" />}
                </button>
              );
            })}
          </div>

          {/* Embedded Google Maps Route Frame */}
          <div className="mt-4 rounded-xl border border-slate-200 overflow-hidden shadow-xs h-[380px] sm:h-[450px] lg:h-[500px] w-full bg-slate-100">
            <iframe
              key={activeRoute.id}
              title={`Route directions ${activeRoute.name}`}
              src={activeRoute.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
