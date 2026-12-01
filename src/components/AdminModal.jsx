import React, { useState, useEffect } from 'react';
import { X, RefreshCw, FileText, Users, Download, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { apiUrl } from '../config/api';

export default function AdminModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('registrations');
  const [registrations, setRegistrations] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [regRes, subRes] = await Promise.all([
        fetch(apiUrl('/api/registrations')),
        fetch(apiUrl('/api/submissions'))
      ]);
      const regData = await regRes.json();
      const subData = await subRes.json();

      if (regData.success) setRegistrations(regData.data);
      if (subData.success) setSubmissions(subData.data);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Organizer Administration Portal</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Live Backend API
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                View real-time delegate registrations and submitted research manuscripts
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchData}
              disabled={loading}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Refresh Records"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-3 my-4">
          <button
            onClick={() => setActiveTab('registrations')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'registrations'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-950 border border-slate-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Registrations ({registrations.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('submissions')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'submissions'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-950 border border-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Paper Submissions ({submissions.length})</span>
          </button>
        </div>

        {/* Content Table / List */}
        <div className="flex-1 overflow-y-auto pr-1">
          {activeTab === 'registrations' ? (
            registrations.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-xs">
                No delegate registrations received yet. Test by submitting via the Registration form.
              </div>
            ) : (
              <div className="space-y-3">
                {registrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-amber-400">{reg.id}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">
                          {reg.category}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px]">
                          {reg.presentationMode}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{reg.fullName}</h4>
                      <p className="text-slate-400 text-[11px]">
                        {reg.designation} • {reg.institution} • {reg.email} • {reg.phone}
                      </p>
                      {reg.paperTitle !== 'N/A (Attendee)' && (
                        <p className="text-amber-300/80 text-[11px] mt-1">
                          Paper: {reg.paperTitle} {reg.paperId ? `(${reg.paperId})` : ''}
                        </p>
                      )}
                    </div>

                    <div className="text-right flex md:flex-col items-center md:items-end justify-between gap-2 border-t md:border-t-0 pt-2 md:pt-0 border-slate-800">
                      <div>
                        <div className="text-slate-400 text-[10px]">UTR / Ref:</div>
                        <div className="font-mono font-semibold text-slate-200">{reg.utrTransactionNumber}</div>
                      </div>
                      {reg.receiptUrl && (
                        <a
                          href={apiUrl(reg.receiptUrl)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>View Receipt</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            submissions.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-xs">
                No papers submitted yet. Click "Submit Paper" on the site to submit an abstract/paper.
              </div>
            ) : (
              <div className="space-y-3">
                {submissions.map((sub) => (
                  <div
                    key={sub.paperId}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-amber-400">{sub.paperId}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px]">
                          {sub.status}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">
                          {sub.presentationType}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{sub.title}</h4>
                      <p className="text-amber-300 text-[11px] font-medium">{sub.track}</p>
                      <p className="text-slate-400 text-[11px]">
                        Author: {sub.authorName} ({sub.authorEmail}) • {sub.institution}
                        {sub.coAuthors ? ` • Co-Authors: ${sub.coAuthors}` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      {sub.fileUrl ? (
                        <a
                          href={apiUrl(sub.fileUrl)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-medium"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Paper</span>
                        </a>
                      ) : (
                        <span className="text-[11px] text-slate-500">No file attached</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
