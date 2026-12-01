import React, { useState } from 'react';
import { Building, Copy, Check, ArrowRight } from 'lucide-react';
import { conferenceData } from '../data/conferenceData';

export default function Registration({ onOpenRegisterModal }) {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section id="registration-fee" className="py-16 bg-slate-50 border-t border-slate-200 text-slate-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Section Title & Subtitle (Exact Match to Reference Image 1) */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#f27238] uppercase tracking-wide">
            Registration Fees
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Early bird registration before: 01-02-2027
          </p>
        </div>

        {/* Two Registration Action Cards (Exact Match to Reference Image 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Card 1: Payment Through Bank Details */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col items-center text-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-2 w-full">
              <h3 className="text-base sm:text-lg font-bold text-[#f27238]">
                Register for Participation &amp; Poster Presentation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Payment Through Bank Details
              </p>
            </div>

            <div className="py-4 my-auto">
              <button
                type="button"
                onClick={onOpenRegisterModal}
                className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs inline-block hover:border-[#f27238] transition-colors cursor-pointer group"
                title="Click to open Registration Form"
              >
                <img
                  src="/images/register-qr.png"
                  alt="Registration QR Code"
                  className="w-48 h-48 sm:w-56 sm:h-56 object-contain mx-auto group-hover:scale-[1.02] transition-transform"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="text-blue-600 text-xs sm:text-sm font-semibold hover:underline cursor-pointer"
            >
              Registration Form
            </button>
          </div>

          {/* Card 2: Payment Through Digital Platform */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col items-center text-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-3 w-full">
              <h3 className="text-base sm:text-lg font-bold text-[#f27238]">
                Register for Participation &amp; Poster Presentation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed px-2">
                Payment Through Digital Platform
                <br />
                <span className="text-slate-500 text-[11px] sm:text-xs">
                  ( UPI, Credit/Debit Card, Netbanking Payments )
                </span>
              </p>
            </div>

            <div className="my-auto py-8">
              <div className="p-4 bg-orange-50/60 rounded-xl border border-orange-100 max-w-xs text-center text-xs text-slate-600">
                <p className="font-semibold text-slate-800 mb-1">Online Gateway Note</p>
                <p className="text-[11px] text-slate-500">
                  Digital gateway integration is in progress. Please use Bank Details (NEFT/RTGS) to complete your fee payment.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="w-full max-w-xs py-2.5 px-6 bg-[#f27238] text-white font-bold rounded-lg hover:bg-[#d94e1d] transition-colors shadow-sm tracking-wide text-sm cursor-pointer"
            >
              Register
            </button>
          </div>
        </div>

        {/* Registration Fees Table (Exact Match to Reference Image 2) */}
        <div className="space-y-4 pt-4">
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white max-w-5xl mx-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-3 sm:py-3.5 px-3 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 w-16 sm:w-20 text-center border-r border-slate-200">
                    Sr. No.
                  </th>
                  <th className="py-3 sm:py-3.5 px-3 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 border-r border-slate-200">
                    Category
                  </th>
                  <th className="py-3 sm:py-3.5 px-3 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 text-center border-r border-slate-200">
                    Regular
                    <br />
                    <span className="text-[10px] sm:text-[11px] font-normal text-slate-500">
                      (On or before 01-02-2027)
                    </span>
                  </th>
                  <th className="py-3 sm:py-3.5 px-3 sm:px-6 text-xs sm:text-sm font-bold text-slate-900 text-center">
                    Late
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {conferenceData.registrationFeesTable.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 sm:py-3.5 px-3 sm:px-6 text-center text-slate-500 border-r border-slate-200 font-medium">
                      {row.id}
                    </td>
                    <td className="py-3 sm:py-3.5 px-3 sm:px-6 font-semibold text-slate-800 border-r border-slate-200">
                      {row.category}
                    </td>
                    <td className="py-3 sm:py-3.5 px-3 sm:px-6 text-center font-bold text-slate-900 border-r border-slate-200">
                      {row.regular}
                    </td>
                    <td className="py-3 sm:py-3.5 px-3 sm:px-6 text-center font-bold text-slate-700">
                      {row.late}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment / Bank Account Details Card */}
        <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-[#f27238]" />
                <span>Payment / Bank Account Details</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Official Aditya University bank credentials for RTGS / NEFT / IMPS transfers
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f27238] text-white font-bold text-xs rounded-lg hover:bg-[#d94e1d] transition-colors shadow-sm self-start sm:self-auto cursor-pointer"
            >
              <span>Open Registration Form</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Account Name</span>
                <span className="font-bold text-slate-900 text-sm">{conferenceData.bankDetails.accountName}</span>
              </div>
              <button
                onClick={() => handleCopy(conferenceData.bankDetails.accountName, 'accName')}
                className="p-1.5 text-slate-500 hover:text-[#f27238] transition-colors rounded hover:bg-white cursor-pointer"
                title="Copy Account Name"
              >
                {copiedField === 'accName' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Account Number</span>
                <span className="font-mono font-extrabold text-[#f27238] text-base">{conferenceData.bankDetails.accountNumber}</span>
              </div>
              <button
                onClick={() => handleCopy(conferenceData.bankDetails.accountNumber, 'accNo')}
                className="p-1.5 text-slate-500 hover:text-[#f27238] transition-colors rounded hover:bg-white cursor-pointer"
                title="Copy Account Number"
              >
                {copiedField === 'accNo' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">IFSC Code</span>
                <span className="font-mono font-bold text-slate-900 text-sm">{conferenceData.bankDetails.ifscCode}</span>
              </div>
              <button
                onClick={() => handleCopy(conferenceData.bankDetails.ifscCode, 'ifsc')}
                className="p-1.5 text-slate-500 hover:text-[#f27238] transition-colors rounded hover:bg-white cursor-pointer"
                title="Copy IFSC Code"
              >
                {copiedField === 'ifsc' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">MICR Code</span>
                <span className="font-semibold text-slate-800 text-sm">{conferenceData.bankDetails.micrCode}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Bank Name</span>
              <span className="font-semibold text-slate-800 text-sm">{conferenceData.bankDetails.bankName}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Branch Address</span>
              <span className="font-semibold text-slate-800 text-sm">{conferenceData.bankDetails.branch}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Type of Account</span>
              <span className="font-semibold text-slate-800 text-sm">{conferenceData.bankDetails.accountType}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[10px] uppercase font-bold tracking-wider">Type of Payment</span>
              <span className="font-semibold text-slate-800 text-sm">{conferenceData.bankDetails.paymentType}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
