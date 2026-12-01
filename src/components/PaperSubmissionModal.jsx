import React, { useState } from 'react';
import { X, Upload, CheckCircle2, AlertCircle, FileText, Send, Sparkles } from 'lucide-react';
import { conferenceData } from '../data/conferenceData';
import { apiUrl } from '../config/api';

export default function PaperSubmissionModal({ isOpen, onClose, preselectedTrack }) {
  const [formData, setFormData] = useState({
    title: '',
    track: preselectedTrack || conferenceData.tracks[0].title,
    presentationType: 'Oral Presentation',
    authorName: '',
    authorEmail: '',
    authorPhone: '',
    institution: '',
    coAuthors: '',
    abstractText: ''
  });

  const [paperFile, setPaperFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPaperFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      if (paperFile) {
        data.append('paperFile', paperFile);
      }

      const res = await fetch(apiUrl('/api/submissions'), {
        method: 'POST',
        body: data
      });

      const resJson = await res.json();

      if (resJson.success) {
        setResult(resJson);
      } else {
        setErrorMsg(resJson.message || 'Paper submission failed. Please check required fields.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to connect to backend server. Please verify backend is running on port 5000.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {result ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">Paper Submitted Successfully!</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Your paper has been queued for review by the School of Business Review Committee.
            </p>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 inline-block">
              <span className="text-xs text-slate-400 block mb-1">Assigned Paper Reference ID</span>
              <span className="text-xl font-mono font-extrabold text-amber-400">{result.paperId}</span>
            </div>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Keep this Paper ID safe. Once the review committee accepts your manuscript, you will receive an acceptance notification to complete your registration.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={() => {
                  setResult(null);
                  onClose();
                }}
                className="px-6 py-2.5 bg-amber-400 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-300 transition-colors"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                Online Paper Submission Portal
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">
                Submit Abstract / Full Paper (ICSG 2027)
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Submissions are published in official ISBN Conference Proceedings upon review acceptance.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 bg-red-950/50 border border-red-500/50 rounded-xl text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Title of the Paper <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Assessing ESG Metrics on Long-term Organizational Performance"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Select Track <span className="text-amber-400">*</span>
                  </label>
                  <select
                    name="track"
                    value={formData.track}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    {conferenceData.tracks.map((t) => (
                      <option key={t.id} value={t.title}>
                        Track {t.number}: {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Presentation Category <span className="text-amber-400">*</span>
                  </label>
                  <select
                    name="presentationType"
                    value={formData.presentationType}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Oral Presentation">Oral Research Paper Presentation</option>
                    <option value="Poster Presentation">Poster Presentation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Corresponding Author Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="authorName"
                    required
                    value={formData.authorName}
                    onChange={handleChange}
                    placeholder="Full name of corresponding author"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Author Email <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="authorEmail"
                    required
                    value={formData.authorEmail}
                    onChange={handleChange}
                    placeholder="author@institution.edu"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Mobile / Contact Number
                  </label>
                  <input
                    type="tel"
                    name="authorPhone"
                    value={formData.authorPhone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Affiliation / Institution
                  </label>
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    placeholder="e.g. School of Business, Aditya University"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Co-Authors (If any)
                </label>
                <input
                  type="text"
                  name="coAuthors"
                  value={formData.coAuthors}
                  onChange={handleChange}
                  placeholder="e.g. Dr. A. Sharma, Prof. B. Patel"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Abstract Summary (Max 250 words)
                </label>
                <textarea
                  rows="3"
                  name="abstractText"
                  value={formData.abstractText}
                  onChange={handleChange}
                  placeholder="Paste brief abstract summarizing research objectives, methods, and implications..."
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Upload Paper File (.pdf, .doc, .docx - Max 25MB)
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-500/20 file:text-amber-300 hover:file:bg-amber-500/30"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-xl hover:from-amber-300 hover:to-yellow-400 transition-all disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Uploading Paper...' : 'Submit Manuscript'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
