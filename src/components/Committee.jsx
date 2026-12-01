import React from 'react';
import { User } from 'lucide-react';

export default function Committee() {
  const chiefPatrons = [
    {
      name: 'Dr. N. Sesha Reddy',
      role: 'Chancellor',
      org: 'Aditya University',
      image: '/images/chairman.webp'
    },
    {
      name: 'Dr. N. Satish Reddy',
      role: 'Pro-Chancellor',
      org: 'Aditya University',
      image: '/images/satishreddy.webp'
    }
  ];

  const patrons = [
    {
      name: 'Dr. M. Sreenivasa Reddy',
      role: 'Deputy Pro-Chancellor',
      org: 'Aditya University',
      image: '/images/dy-pro.jpg'
    },
    {
      name: 'Prof. M. B. Srinivas',
      role: 'Vice Chancellor',
      org: 'Aditya University',
      image: '/images/ad-vice.webp'
    }
  ];

  const coPatrons = [
    {
      name: 'Dr. S. Rama Sree',
      role: 'Pro-Vice Chancellor (Academics)',
      org: 'Aditya University',
      image: '/images/pro-vice-accadamic.jpg'
    },
    {
      name: 'Dr. A. Ramesh',
      role: 'Pro-Vice Chancellor (Engg & Sciences)',
      org: 'Aditya University',
      image: '/images/pro-vice-engg.jpeg'
    },
    {
      name: 'Dr. Ravi Thangjam',
      role: 'Pro-Vice Chancellor (S&P)',
      org: 'Aditya University',
      image: '/images/ravi-thangjam.jpg'
    },
    {
      name: 'Dr. G. Suresh',
      role: 'Registrar',
      org: 'Aditya University',
      image: '/images/registrar.webp'
    },
    {
      name: 'Dr. B. Sowjanya',
      role: 'Associate Dean, School of Business',
      org: 'Aditya University',
      image: '/images/sowjanya.webp'
    }
  ];

  const coordinators = [
    {
      name: 'Dr. Aarif Mohd Sheikh',
      role: 'Conference Coordinator',
      org: 'School of Business, Aditya University',
      image: null
    },
    {
      name: 'Dr. M. Sreerama Raju',
      role: 'Conference Coordinator',
      org: 'School of Business, Aditya University',
      image: '/images/sreeramaraju.webp'
    }
  ];

  const otherMembers = [
    {
      name: 'Dr. Shakir Ali',
      role: 'Committee Member / Invitee',
      org: 'School of Business, Aditya University',
      image: '/images/shakirali.jpg'
    }
  ];

  const renderPersonCard = (person, idx) => (
    <div key={idx} className="flex items-center gap-4 sm:gap-5">
      {/* Circle Photo or Placeholder */}
      {person.image ? (
        <img
          src={person.image}
          alt={person.name}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shrink-0 shadow-sm border border-slate-100"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '';
          }}
        />
      ) : (
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 text-slate-400 flex flex-col items-center justify-center shrink-0 shadow-xs">
          <User className="w-7 h-7 sm:w-8 sm:h-8 text-slate-300" />
        </div>
      )}

      {/* Info: Name on left, Role on right (Responsive stacked on mobile) */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3 border-b border-slate-200 pb-1.5">
          <h4 className="font-bold text-slate-900 text-sm sm:text-base">
            {person.name}
          </h4>
          <span className="text-xs sm:text-sm text-[#f15a24] sm:text-slate-600 font-semibold sm:font-medium">
            {person.role}
          </span>
        </div>
        <p className="text-xs text-slate-500 font-medium pt-1.5">
          {person.org}
        </p>
      </div>
    </div>
  );

  return (
    <section id="Committee" className="py-16 sm:py-20 bg-white text-slate-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#f27238] uppercase tracking-wide">
            Conference Committee and Organizing Team
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Distinguished Leadership &amp; Organizing Committee of ICSG 2027
          </p>
        </div>

        <div className="space-y-14 w-full">
          {/* 1. Chief Patrons (s) */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#f27238]">
              Chief Patrons (s)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 xl:gap-x-24 gap-y-8">
              {chiefPatrons.map(renderPersonCard)}
            </div>
          </div>

          {/* 2. Patrons (s) */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#f27238]">
              Patrons (s)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 xl:gap-x-24 gap-y-8">
              {patrons.map(renderPersonCard)}
            </div>
          </div>

          {/* 3. Co-Patron (s) */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#f27238]">
              Co-Patron (s)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 xl:gap-x-24 gap-y-8">
              {coPatrons.map(renderPersonCard)}
            </div>
          </div>

          {/* 4. Conference Coordinators */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#f27238]">
              Conference Coordinators
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 xl:gap-x-24 gap-y-8">
              {coordinators.map(renderPersonCard)}
            </div>
          </div>

          {/* 5. Other Committee Members / Invitees */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#f27238]">
              Other Committee Members / Invitees
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 xl:gap-x-24 gap-y-8">
              {otherMembers.map(renderPersonCard)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
