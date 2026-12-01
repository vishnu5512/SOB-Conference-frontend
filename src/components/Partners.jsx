import React from 'react';

// Authentic Vector Logos for Corporate Partners
const PartnerLogos = {
  deloitte: () => (
    <svg viewBox="0 0 160 40" className="h-9 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="28" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="26" fontWeight="800" fill="#000000" letterSpacing="-0.5">
        Deloitte<tspan fill="#86BC25">.</tspan>
      </text>
    </svg>
  ),
  pwc: () => (
    <svg viewBox="0 0 160 45" className="h-10 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="8" width="15" height="15" fill="#D04A02" rx="2" />
      <rect x="22" y="16" width="15" height="15" fill="#EB8C00" rx="2" />
      <rect x="16" y="4" width="14" height="14" fill="#E0301E" rx="2" />
      <text x="48" y="30" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="28" fontWeight="800" fill="#2D2D2D" letterSpacing="-1">
        pwc
      </text>
    </svg>
  ),
  ey: () => (
    <svg viewBox="0 0 150 45" className="h-10 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="12,6 38,6 26,13 8,13" fill="#FFE600" />
      <text x="12" y="36" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="32" fontWeight="900" fill="#2E2E38" letterSpacing="-0.5">
        EY
      </text>
      <text x="64" y="23" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="8" fontWeight="600" fill="#747480">
        Building a better
      </text>
      <text x="64" y="34" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="8" fontWeight="600" fill="#747480">
        working world
      </text>
    </svg>
  ),
  kpmg: () => (
    <svg viewBox="0 0 150 45" className="h-10 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="5" width="130" height="34" rx="5" fill="#00338D" />
      <text x="75" y="29" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="22" fontWeight="900" fill="#FFFFFF" textAnchor="middle" letterSpacing="4">
        KPMG
      </text>
    </svg>
  ),
  aima: () => (
    <svg viewBox="0 0 160 45" className="h-10 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="22" r="16" fill="#003B73" />
      <circle cx="22" cy="22" r="13" stroke="#F15A24" strokeWidth="1.5" fill="none" />
      <text x="22" y="27" fontFamily="serif" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">A</text>
      <text x="46" y="24" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="18" fontWeight="800" fill="#003B73" letterSpacing="1">
        AIMA
      </text>
      <text x="46" y="34" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="6.5" fontWeight="700" fill="#64748b" letterSpacing="0.2">
        ALL INDIA MANAGEMENT ASSOC.
      </text>
    </svg>
  ),
  cii: () => (
    <svg viewBox="0 0 160 45" className="h-10 w-auto max-w-[135px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="6" width="32" height="32" rx="6" fill="#005A9C" />
      <text x="24" y="28" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="15" fontWeight="900" fill="#FFFFFF" textAnchor="middle">
        CII
      </text>
      <text x="48" y="21" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="11.5" fontWeight="800" fill="#005A9C" letterSpacing="0.4">
        Confederation of
      </text>
      <text x="48" y="33" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="11.5" fontWeight="800" fill="#005A9C" letterSpacing="0.4">
        Indian Industry
      </text>
    </svg>
  ),
  harvard: () => (
    <svg viewBox="0 0 170 45" className="h-10 w-auto max-w-[140px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 7 C12 7 28 7 28 7 C28 20 20 28 20 33 C20 28 12 20 12 7 Z" fill="#A51C30" />
      <text x="20" y="19" fontFamily="serif" fontSize="7.5" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">VERI</text>
      <text x="20" y="26" fontFamily="serif" fontSize="6.5" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">TAS</text>
      <text x="36" y="21" fontFamily="serif" fontSize="13.5" fontWeight="bold" fill="#A51C30" letterSpacing="0.5">
        HARVARD
      </text>
      <text x="36" y="32" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="7" fontWeight="700" fill="#2E2E38" letterSpacing="0.6">
        BUSINESS PUBLISHING
      </text>
    </svg>
  ),
  nse: () => (
    <svg viewBox="0 0 160 45" className="h-10 w-auto max-w-[130px]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 26 C12 16 20 10 28 12 C24 16 20 22 22 28 Z" fill="#003366" />
      <path d="M26 14 C32 18 34 26 26 32 C26 26 24 20 26 14 Z" fill="#F58220" />
      <text x="42" y="24" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="18" fontWeight="900" fill="#003366" letterSpacing="1">
        NSE
      </text>
      <text x="42" y="34" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" fontSize="8" fontWeight="700" fill="#F58220" letterSpacing="0.5">
        Academy
      </text>
    </svg>
  )
};

const partnersList = [
  {
    name: 'Deloitte',
    type: 'Big 4 Academic Partner',
    logoKey: 'deloitte',
    accentColor: '#86BC25'
  },
  {
    name: 'PwC',
    type: 'Big 4 Academic Partner',
    logoKey: 'pwc',
    accentColor: '#D04A02'
  },
  {
    name: 'EY',
    type: 'Big 4 Academic Partner',
    logoKey: 'ey',
    accentColor: '#FFE600'
  },
  {
    name: 'KPMG',
    type: 'Big 4 Academic Partner',
    logoKey: 'kpmg',
    accentColor: '#00338D'
  },
  {
    name: 'AIMA',
    type: 'Institutional Member',
    logoKey: 'aima',
    accentColor: '#003B73'
  },
  {
    name: 'CII',
    type: 'Industry Network Partner',
    logoKey: 'cii',
    accentColor: '#005A9C'
  },
  {
    name: 'Harvard Business Publishing',
    type: 'Pedagogy Collaborator',
    logoKey: 'harvard',
    accentColor: '#A51C30'
  },
  {
    name: 'NSE Academy',
    type: 'Financial Lab Partner',
    logoKey: 'nse',
    accentColor: '#F58220'
  }
];

export default function Partners() {
  return (
    <section id="collaborations" className="py-16 sm:py-20 bg-slate-50 border-t border-b border-slate-200/80">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#f27238] uppercase tracking-wide">
            Collaborations / Acknowledged Partners
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            School of Business, Aditya University Collaborations with Global Big 4 Firms and Industry Leaders
          </p>
        </div>

        {/* 4x2 Grid of Attractive Partner Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partnersList.map((partner, idx) => {
            const LogoComponent = PartnerLogos[partner.logoKey];
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-xl hover:border-orange-300 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-between text-center group"
              >
                {/* Brand Logo Container */}
                <div className="w-full h-20 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-center p-3 group-hover:bg-orange-50/40 transition-colors">
                  {LogoComponent && <LogoComponent />}
                </div>

                {/* Partner Details */}
                <div className="mt-4 flex flex-col items-center flex-1 justify-between w-full">
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                    {partner.name}
                  </h3>
                  
                  <span className="mt-2 text-[11px] font-semibold text-[#f15a24] bg-orange-50 px-3 py-1 rounded-full border border-orange-200/70 inline-block shadow-2xs">
                    {partner.type}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
