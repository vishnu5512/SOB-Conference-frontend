import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Building, Copy, Check, Upload, ChevronRight, ChevronLeft } from 'lucide-react';
import { conferenceData } from '../data/conferenceData';
import SunBullet from './SunBullet';
import { apiUrl } from '../config/api';

export default function RegistrationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Participant Information
    fullName: '',
    gender: 'Male',
    nationality: 'Indian',
    registrationType: 'Poster Registration',
    category: 'Students / Scholars',
    institution: '',
    department: '',

    // Step 2: Contact Details
    email: '',
    phone: '',
    city: '',
    country: 'India',

    // Step 3: Poster Presentation Details
    paperTitle: '',
    presenterCount: 'Single Presenter',
    track: 'Track 1: Strategic Management, Ethics & Corporate Governance',
    presentationMode: 'Physical (On-site)',
    abstractText: '',
    originalWorkConsent: false,
    rulesConsent: false,

    // Step 4: Certification, Consent & Payment
    nameOnCertificate: '',
    hostelAccommodation: 'No',
    utrTransactionNumber: '',
    commConsent: false,
    recordConsent: false
  });

  const [receiptFile, setReceiptFile] = useState(null);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleResetAndClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFile(e.target.files[0]);
    }
  };

  // Fee calculation helper
  const calculateFee = () => {
    const isForeign = formData.nationality === 'Foreign';
    if (formData.presenterCount === '2 Authors presenting 1 poster') {
      return isForeign ? '$ 30 (USD)' : '₹ 2,000 (INR)';
    }

    if (formData.category === 'Students / Scholars') {
      return isForeign ? '$ 30 (USD)' : '₹ 1,000 (INR)';
    } else if (formData.category === 'Aditya University Faculty Members') {
      return isForeign ? '$ 35 (USD)' : '₹ 1,200 (INR)';
    } else if (formData.category === 'External Faculty Members') {
      return isForeign ? '$ 50 (USD)' : '₹ 1,800 (INR)';
    } else if (formData.category === 'External Participants (Industry)') {
      return isForeign ? '$ 70 (USD)' : '₹ 2,500 (INR)';
    }
    return isForeign ? '$ 30 (USD)' : '₹ 1,000 (INR)';
  };

  // Validation per step
  const validateStep1 = () => {
    if (!formData.fullName.trim()) return 'Please enter your Full Name.';
    if (!formData.institution.trim()) return 'Please enter your Institution Name.';
    if (!formData.department.trim()) return 'Please enter your Department / Discipline.';
    return null;
  };

  const validateStep2 = () => {
    if (!formData.email.trim() || !formData.email.includes('@')) return 'Please enter a valid Email ID.';
    if (!formData.phone.trim()) return 'Please enter your Mobile / WhatsApp Number.';
    if (!formData.city.trim()) return 'Please enter your City.';
    return null;
  };

  const validateStep3 = () => {
    if (!formData.paperTitle.trim()) return 'Please enter your Poster / Paper Title.';
    if (!formData.abstractText.trim()) return 'Please provide an Abstract for your presentation.';
    if (!formData.originalWorkConsent) return 'Please confirm that this work is original and unpublished.';
    if (!formData.rulesConsent) return 'Please agree to abide by the conference rules and guidelines.';
    return null;
  };

  const validateStep4 = () => {
    if (!formData.nameOnCertificate.trim()) return 'Please enter the Name to appear on your Certificate.';
    if (!formData.utrTransactionNumber.trim()) return 'Please enter your Bank Transfer UTR / Transaction Reference Number.';
    if (!receiptFile) return 'Please upload your Payment Receipt Screenshot or PDF.';
    if (!formData.commConsent) return 'Please agree to receive conference-related communication.';
    if (!formData.recordConsent) return 'Please consent to the use of your poster/paper details in conference records.';
    return null;
  };

  const handleNext = () => {
    setErrorMsg('');
    let error = null;
    if (step === 1) error = validateStep1();
    if (step === 2) error = validateStep2();
    if (step === 3) error = validateStep3();

    if (error) {
      setErrorMsg(error);
      return;
    }

    if (step === 1 && !formData.nameOnCertificate) {
      setFormData((prev) => ({ ...prev, nameOnCertificate: prev.fullName }));
    }

    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const error = validateStep4();
    if (error) {
      setErrorMsg(error);
      return;
    }

    setSubmitting(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });
      data.append('amountPaid', calculateFee());
      if (receiptFile) {
        data.append('paymentReceipt', receiptFile);
      }

      const res = await fetch(apiUrl('/api/registrations'), {
        method: 'POST',
        body: data
      });

      const result = await res.json();

      if (result.success) {
        setSubmittedData(result);
      } else {
        setErrorMsg(result.message || 'Registration submission failed. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Could not connect to the backend server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setStep(1);
    setSubmittedData(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn"
      onClick={handleResetAndClose}
    >
      {/* Modal Container */}
      <div
        className="relative w-full max-w-3xl max-h-[92vh] sm:max-h-[90vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. STICKY TOP HEADER */}
        <div className="shrink-0 p-4 sm:p-6 pb-3 sm:pb-4 border-b border-slate-200 bg-white">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 pr-2">
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#f27238] tracking-tight leading-tight">
                Conference Participation &amp; Registration
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                2nd International Conference on Sustainable Business Practices, Legal Frameworks and Corporate Governance (ICSG 2027)
              </p>
            </div>

            {/* Prominent Close Button */}
            <button
              type="button"
              onClick={handleResetAndClose}
              className="shrink-0 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 font-semibold text-xs flex items-center gap-1.5 border border-slate-300 transition-colors cursor-pointer shadow-xs"
              title="Close form (Esc)"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
          </div>

          {/* Stepper Progress Bar */}
          {!submittedData && (
            <div className="flex items-center justify-start gap-1.5 sm:gap-2 mt-4 text-[10px] sm:text-xs font-semibold overflow-x-auto pb-1">
              <span className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-colors ${step >= 1 ? 'bg-[#f27238] text-white shadow-xs' : 'bg-slate-100 text-slate-400'}`}>
                1. Information
              </span>
              <span className="text-slate-300">→</span>
              <span className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-colors ${step >= 2 ? 'bg-[#f27238] text-white shadow-xs' : 'bg-slate-100 text-slate-400'}`}>
                2. Contact
              </span>
              <span className="text-slate-300">→</span>
              <span className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-colors ${step >= 3 ? 'bg-[#f27238] text-white shadow-xs' : 'bg-slate-100 text-slate-400'}`}>
                3. Presentation
              </span>
              <span className="text-slate-300">→</span>
              <span className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-colors ${step >= 4 ? 'bg-[#f27238] text-white shadow-xs' : 'bg-slate-100 text-slate-400'}`}>
                4. Payment
              </span>
            </div>
          )}
        </div>

        {/* 2. SCROLLABLE FORM BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 sm:px-8 space-y-5">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {submittedData ? (
            /* Success Confirmation Screen */
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Registration Successful!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong className="text-slate-900">{submittedData.data.fullName}</strong>. Your registration and payment details have been recorded.
              </p>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl inline-block text-left text-xs space-y-1.5 my-2">
                <div>
                  <span className="text-slate-500">Registration ID:</span>{' '}
                  <span className="font-mono font-bold text-[#f27238] text-sm">{submittedData.registrationId}</span>
                </div>
                <div>
                  <span className="text-slate-500">Category:</span>{' '}
                  <span className="font-semibold text-slate-800">{submittedData.data.category}</span>
                </div>
                <div>
                  <span className="text-slate-500">UTR / Ref:</span>{' '}
                  <span className="font-mono font-semibold text-slate-800">{submittedData.data.utrTransactionNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500">Amount:</span>{' '}
                  <span className="font-bold text-emerald-700">{submittedData.data.amountPaid}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-2.5 bg-[#f27238] text-white font-bold text-xs rounded-lg hover:bg-[#d94e1d] transition-colors shadow-sm cursor-pointer"
                >
                  Done &amp; Close Form
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* STEP 1: Participant Information */}
              {step === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base sm:text-lg font-bold text-[#1e3a5f] border-b border-slate-200 pb-2">
                    Participant Information
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    This registration form is for participants who wish to <strong>participate, present a poster, or submit a paper</strong> at the <strong>2nd International Conference on Sustainable Business Practices, Legal Frameworks and Corporate Governance (ICSG 2027)</strong> organized by the <strong>School of Business, Aditya University</strong>.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Dr. K. Ramesh"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Gender *</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Nationality *</label>
                      <select
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      >
                        <option value="Indian">Indian</option>
                        <option value="Foreign">Foreign</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Registration Type *</label>
                      <select
                        name="registrationType"
                        value={formData.registrationType}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      >
                        <option value="Poster Registration">Poster Registration</option>
                        <option value="Conference Participation">Conference Participation</option>
                        <option value="Full Paper Author">Full Paper Author</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Category *</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      >
                        <option value="Students / Scholars">Students / Scholars</option>
                        <option value="Aditya University Faculty Members">Aditya University Faculty Members</option>
                        <option value="External Faculty Members">External Faculty Members</option>
                        <option value="External Participants (Industry)">External Participants (Industry)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Institution Name *</label>
                      <input
                        type="text"
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        placeholder="e.g. Aditya University"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="text-xs">
                    <label className="block font-semibold text-slate-700 mb-1">Department / Discipline *</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      placeholder="e.g. School of Business / Management Studies"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Contact Details */}
              {step === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base sm:text-lg font-bold text-[#1e3a5f] border-b border-slate-200 pb-2">
                    Contact Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Email ID *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 9876543210"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="e.g. Kakinada / Hyderabad"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Country *</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        placeholder="e.g. India"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Poster Presentation Details */}
              {step === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base sm:text-lg font-bold text-[#1e3a5f] border-b border-slate-200 pb-2">
                    Poster Presentation Details
                  </h3>

                  {/* Presentation Guidelines Box */}
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
                    <h4 className="font-bold text-slate-800">
                      Presentation Guidelines
                    </h4>
                    <p className="text-[11px] font-semibold text-[#f27238]">
                      2nd International Conference on Sustainable Business Practices, Legal Frameworks and Corporate Governance (ICSG 2027)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Guidelines apply to both <strong>Physical (On-site)</strong> and <strong>Online</strong> Presentation modes.
                    </p>
                    <ul className="space-y-1 text-[11px] text-slate-600 pt-1">
                      <li className="flex items-start gap-1.5"><SunBullet className="w-3 h-3 shrink-0 mt-0.5 object-contain" /><span>Students / Scholars: ₹ 1,000 / $ 30</span></li>
                      <li className="flex items-start gap-1.5"><SunBullet className="w-3 h-3 shrink-0 mt-0.5 object-contain" /><span>2 Authors presenting 1 poster: ₹ 2,000 / $ 30 (Single registration pays for both authors)</span></li>
                      <li className="flex items-start gap-1.5"><SunBullet className="w-3 h-3 shrink-0 mt-0.5 object-contain" /><span>AU Faculty: ₹ 1,200 | External Faculty: ₹ 1,800 | Industry: ₹ 2,500</span></li>
                      <li className="flex items-start gap-1.5"><SunBullet className="w-3 h-3 shrink-0 mt-0.5 object-contain" /><span>Poster Size: 2 ft (Length) × 3 ft (Width), Horizontal / Landscape orientation</span></li>
                    </ul>
                  </div>

                  <div className="text-xs">
                    <label className="block font-semibold text-slate-700 mb-1">Poster Title *</label>
                    <input
                      type="text"
                      name="paperTitle"
                      value={formData.paperTitle}
                      onChange={handleChange}
                      placeholder="Enter your poster title"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                    />
                    <p className="text-[10px] text-slate-500 mt-1">
                      If two authors are presenting the same poster, both registrations must use the <strong>exact same poster title</strong>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Number of Presenters for Poster *</label>
                      <select
                        name="presenterCount"
                        value={formData.presenterCount}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      >
                        <option value="Single Presenter">Single Presenter (₹ 1,000 / $ 30)</option>
                        <option value="2 Authors presenting 1 poster">2 Authors presenting 1 poster (₹ 2,000 / $ 30)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Presentation Mode *</label>
                      <select
                        name="presentationMode"
                        value={formData.presentationMode}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      >
                        <option value="Physical (On-site)">Physical (On-site)</option>
                        <option value="Online / Virtual Presentation">Online / Virtual Presentation</option>
                      </select>
                    </div>
                  </div>

                  <div className="text-xs">
                    <label className="block font-semibold text-slate-700 mb-1">Broad Area / Track *</label>
                    <select
                      name="track"
                      value={formData.track}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                    >
                      {conferenceData.tracks.map((t) => (
                        <option key={t.id} value={`Track ${t.number}: ${t.title}`}>
                          Track {t.number}: {t.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="text-xs">
                    <label className="block font-semibold text-slate-700 mb-1">Abstract (Max 300 words) *</label>
                    <textarea
                      name="abstractText"
                      rows={3}
                      value={formData.abstractText}
                      onChange={handleChange}
                      placeholder="Briefly state objectives, methodology, key findings, and business implications..."
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1.5 pt-1 text-xs">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="originalWorkConsent"
                        checked={formData.originalWorkConsent}
                        onChange={handleChange}
                        className="mt-0.5 rounded text-[#f27238] focus:ring-[#f27238]"
                      />
                      <span className="text-slate-700">
                        I confirm that this work is original, unpublished, and has not been presented elsewhere.
                      </span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="rulesConsent"
                        checked={formData.rulesConsent}
                        onChange={handleChange}
                        className="mt-0.5 rounded text-[#f27238] focus:ring-[#f27238]"
                      />
                      <span className="text-slate-700">
                        I agree to abide by the conference rules and guidelines.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 4: Certification, Consent & Payment */}
              {step === 4 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base sm:text-lg font-bold text-[#1e3a5f] border-b border-slate-200 pb-2">
                    Certification, Consent &amp; Payment
                  </h3>

                  {/* Fee Breakdown Box */}
                  <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl space-y-1.5 text-xs">
                    <h4 className="font-bold text-blue-900">Fee Breakdown</h4>
                    <div className="text-slate-600 space-y-0.5 text-[11px]">
                      <div><strong>Plan:</strong> {formData.registrationType} • {formData.presenterCount}</div>
                      <div><strong>Category:</strong> {formData.category} ({formData.nationality})</div>
                      <div><strong>Base Fee:</strong> {calculateFee()}</div>
                    </div>
                    <div className="pt-2 border-t border-blue-200 flex items-center justify-between text-sm sm:text-base font-extrabold text-[#f27238]">
                      <span>Total Amount to Pay:</span>
                      <span>{calculateFee()}</span>
                    </div>
                  </div>

                  {/* Bank Details Note for Payment */}
                  <div className="p-3.5 bg-orange-50/70 border border-orange-200 rounded-xl space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-orange-950 font-bold">
                      <Building className="w-4 h-4 text-[#f27238]" />
                      <span>Transfer to Aditya University Official Account</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] bg-white p-3 rounded-lg border border-orange-100">
                      <div>
                        <span className="text-slate-500 block">Account Name:</span>
                        <strong className="text-slate-900">{conferenceData.bankDetails.accountName}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Account Number:</span>
                        <strong className="text-[#f27238] font-mono text-xs">{conferenceData.bankDetails.accountNumber}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">IFSC Code:</span>
                        <strong className="text-slate-900 font-mono">{conferenceData.bankDetails.ifscCode}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Bank &amp; Branch:</span>
                        <strong className="text-slate-900">{conferenceData.bankDetails.bankName}, SURAMPALEM</strong>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 italic">
                      Please make the payment using NEFT / RTGS / UPI to the account above, note the UTR number, and upload the screenshot below.
                    </p>
                  </div>

                  {/* Name on Certificate & Hostel Option */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Name on Certificate *</label>
                      <input
                        type="text"
                        name="nameOnCertificate"
                        value={formData.nameOnCertificate}
                        onChange={handleChange}
                        placeholder="Name exactly as to appear on certificate"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Hostel Accommodation Needed? *</label>
                      <select
                        name="hostelAccommodation"
                        value={formData.hostelAccommodation}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      >
                        <option value="No">No</option>
                        <option value="Yes">Yes (₹ 400/- per day sharing basis - paid at hostel)</option>
                      </select>
                    </div>
                  </div>

                  {/* UTR Reference & Receipt Upload */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Bank Transfer UTR / Transaction ID *
                      </label>
                      <input
                        type="text"
                        name="utrTransactionNumber"
                        value={formData.utrTransactionNumber}
                        onChange={handleChange}
                        placeholder="e.g. CNRB123456789 or UPI Ref"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#f27238] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Payment Receipt (Screenshot / PDF) *
                      </label>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFileChange}
                        className="w-full text-[11px] text-slate-500 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-orange-100 file:text-[#f27238] file:font-bold"
                      />
                    </div>
                  </div>

                  {/* Consents */}
                  <div className="space-y-1.5 pt-1 text-xs">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="commConsent"
                        checked={formData.commConsent}
                        onChange={handleChange}
                        className="mt-0.5 rounded text-[#f27238] focus:ring-[#f27238]"
                      />
                      <span className="text-slate-700">
                        I agree to receive conference-related communication via email/WhatsApp.
                      </span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="recordConsent"
                        checked={formData.recordConsent}
                        onChange={handleChange}
                        className="mt-0.5 rounded text-[#f27238] focus:ring-[#f27238]"
                      />
                      <span className="text-slate-700">
                        I consent to the use of my poster/paper title and name in conference records.
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 3. STICKY BOTTOM FOOTER (Never scrolls away!) */}
        {!submittedData && (
          <div className="shrink-0 p-3.5 sm:p-4 px-4 sm:px-8 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
            {step === 1 ? (
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold rounded-lg transition-colors text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <X className="w-4 h-4 text-slate-500" />
                <span>Cancel / Close</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold rounded-lg transition-colors text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <ChevronLeft className="w-4 h-4 text-slate-500" />
                <span>Back</span>
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2 bg-[#f27238] hover:bg-[#d94e1d] text-white font-bold rounded-lg transition-colors shadow-sm text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="px-6 py-2 bg-[#f27238] hover:bg-[#d94e1d] text-white font-bold rounded-lg transition-colors shadow-sm text-xs disabled:opacity-50 tracking-wide cursor-pointer"
              >
                {submitting ? 'Submitting...' : `Pay ${calculateFee()} & Complete`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
