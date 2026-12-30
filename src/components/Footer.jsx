import React from 'react';
import { ArrowUp, Mail, Phone, Lock } from 'lucide-react';
import { conferenceData } from '../data/conferenceData';

export default function Footer({ onOpenAdminModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/au-logo.webp"
                alt="Aditya University"
                className="h-10 w-auto bg-white p-1 rounded"
              />
              <span className="text-white font-bold text-sm tracking-wide">
                ADITYA UNIVERSITY
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              2nd International Conference on Sustainable Business Practices, Legal Frameworks and Corporate Governance (ICSG 2027), organized by School of Business, Aditya University.
            </p>
            <div className="text-[11px] text-slate-500">
              Surampalem, ADB Road, Kakinada District, Andhra Pradesh, India – 533437.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Navigation</h4>
            <ul className="space-y-1.5">
              <li><a href="#home" className="hover:text-[#f15a24] transition-colors">Home</a></li>
              <li><a href="#call-for-papers" className="hover:text-[#f15a24] transition-colors">Call For Papers</a></li>
              <li><a href="#submission-publication" className="hover:text-[#f15a24] transition-colors">Submissions &amp; Guidelines</a></li>
              <li><a href="#registration-fee" className="hover:text-[#f15a24] transition-colors">Registration &amp; Fees</a></li>
              <li><a href="#registration-dates" className="hover:text-[#f15a24] transition-colors">Important Dates</a></li>
              <li><a href="#speakers" className="hover:text-[#f15a24] transition-colors">Distinguished Speakers</a></li>
              <li><a href="#Committee" className="hover:text-[#f15a24] transition-colors">Committee</a></li>
              <li><a href="#cmt-acknowledgment" className="hover:text-[#f15a24] transition-colors">CMT Acknowledgment</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Secretariat</h4>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#f15a24]" />
                <a href={`mailto:${conferenceData.email}`} className="hover:underline break-all">{conferenceData.email}</a>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#f15a24]" />
                <span>+91 9682313881</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#f15a24]" />
                <span>+91 9908795983</span>
              </li>
              <li className="pt-2 text-slate-300 font-semibold">
                Mode: Hybrid Mode (2 April 2027)
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} School of Business, Aditya University. All rights reserved. (ICSG 2027)</span>
            <span>•</span>
            <button
              onClick={onOpenAdminModal}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#f15a24] font-semibold underline transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3 text-[#f15a24]" />
              <span>Admin Login</span>
            </button>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3 text-[#f15a24]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
