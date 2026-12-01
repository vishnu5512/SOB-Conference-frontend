import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { conferenceData } from '../data/conferenceData';
import { apiUrl } from '../config/api';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setErrorMsg(data.message || 'Failed to submit.');
      }
    } catch (err) {
      setErrorMsg('Could not reach backend server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-us" className="py-16 bg-white text-slate-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold text-[#f15a24] mb-2">
            Contact Us
          </h2>
          <p className="text-slate-600 text-sm">
            Reach out to the conference coordinators or submit your query below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Details (5 cols) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
              Conference Secretariat
            </h3>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-orange-100 text-[#f15a24]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block">Conference Email:</span>
                  <a href={`mailto:${conferenceData.email}`} className="font-bold text-[#f15a24] hover:underline text-sm break-all">
                    {conferenceData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-orange-100 text-[#f15a24]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block">Coordinators Contact:</span>
                  <div className="font-bold text-slate-900 space-y-0.5">
                    <div>Dr. Aarif Mohd Sheikh: <a href="tel:9682313881" className="text-[#f15a24] hover:underline">9682313881</a></div>
                    <div>Dr. M. Sreerama Raju: <a href="tel:9908795983" className="text-[#f15a24] hover:underline">9908795983</a></div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-orange-100 text-[#f15a24]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block">Venue &amp; Campus:</span>
                  <div className="font-bold text-slate-900 text-xs mt-0.5">
                    School of Business, Aditya University
                  </div>
                  <div className="text-slate-600 mt-0.5 leading-relaxed">
                    Surampalem, ADB Road, Kakinada District, Andhra Pradesh, India – 533437.
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://maps.google.com/?q=Aditya+University+Surampalem"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center py-2 bg-white border border-slate-300 rounded text-xs font-bold text-slate-700 hover:border-[#f15a24] hover:text-[#f15a24] transition-colors"
              >
                Open Campus Location on Google Maps
              </a>
            </div>
          </div>

          {/* Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-1">Send a Message / Inquiry</h3>
            <p className="text-xs text-slate-500 mb-4">
              Our organizing committee will reply to your registered email address.
            </p>

            {success ? (
              <div className="p-4 bg-emerald-50 border border-emerald-300 rounded text-center text-xs space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="font-bold text-emerald-900">Message Delivered Successfully!</div>
                <p className="text-slate-600">We will respond to your query shortly.</p>
                <button onClick={() => setSuccess(false)} className="text-[#f15a24] font-bold underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                {errorMsg && <div className="p-2 bg-red-50 text-red-700 rounded">{errorMsg}</div>}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Dr. Rajesh Kumar"
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-slate-900 focus:outline-none focus:border-[#f15a24]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rajesh@example.com"
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-slate-900 focus:outline-none focus:border-[#f15a24]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 9876543210"
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-slate-900 focus:outline-none focus:border-[#f15a24]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Paper Acceptance Query"
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-slate-900 focus:outline-none focus:border-[#f15a24]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Message *</label>
                  <textarea
                    rows="3"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message or questions here..."
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-slate-900 focus:outline-none focus:border-[#f15a24]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 bg-[#f15a24] text-white font-bold rounded hover:bg-[#d94e1d] transition-colors"
                >
                  {submitting ? 'Submitting...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
