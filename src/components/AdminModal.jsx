import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  X,
  RefreshCw,
  FileText,
  Users,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Search,
  FileSpreadsheet,
  MessageSquare,
  AlertCircle,
  LayoutDashboard,
  BarChart3,
  Menu,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  User,
  ShieldCheck
} from 'lucide-react';
import { apiUrl } from '../config/api';

const TOKEN_KEY = 'icsg_admin_token';

export default function AdminModal({ isOpen, onClose }) {
  const [token, setToken] = useState(() =>
    typeof window !== 'undefined' ? sessionStorage.getItem(TOKEN_KEY) || '' : ''
  );
  const [adminUser, setAdminUser] = useState('');

  // Login Form State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Dashboard State
  const [activeNav, setActiveNav] = useState('overview'); // overview | registrations | submissions | contacts | reports
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  // Filters & Export State
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [modeFilter, setModeFilter] = useState('ALL');
  const [exporting, setExporting] = useState('');

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setAdminUser('');
    setRegistrations([]);
    setSubmissions([]);
    setContacts([]);
    setPassword('');
    setAuthError('');
    setActiveNav('overview');
  }, []);

  const fetchData = useCallback(async (activeToken) => {
    const authToken = activeToken || token;
    if (!authToken) return;

    setLoading(true);
    setDataError('');
    try {
      const headers = { Authorization: `Bearer ${authToken}` };
      const [verifyRes, regRes, subRes, conRes] = await Promise.all([
        fetch(apiUrl('/api/admin/verify'), { headers }),
        fetch(apiUrl('/api/registrations'), { headers }),
        fetch(apiUrl('/api/submissions'), { headers }),
        fetch(apiUrl('/api/contact'), { headers })
      ]);

      if (verifyRes.status === 401 || regRes.status === 401) {
        handleLogout();
        setAuthError('Session expired. Please sign in again.');
        return;
      }

      const [verifyData, regData, subData, conData] = await Promise.all([
        verifyRes.json(),
        regRes.json(),
        subRes.json(),
        conRes.json()
      ]);

      if (verifyData.success) setAdminUser(verifyData.user?.username || 'admin');
      if (regData.success) setRegistrations(regData.data || []);
      if (subData.success) setSubmissions(subData.data || []);
      if (conData.success) setContacts(conData.data || []);
    } catch {
      setDataError('Failed to connect to backend server.');
    } finally {
      setLoading(false);
    }
  }, [token, handleLogout]);

  useEffect(() => {
    if (isOpen && token) {
      fetchData(token);
    }
  }, [isOpen, token, fetchData]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (sidebarOpen) setSidebarOpen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, sidebarOpen, onClose]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      const res = await fetch(apiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password })
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setAuthError(data.message || 'Invalid credentials.');
        return;
      }

      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setAdminUser(data.user?.username || 'admin');
      setPassword('');
    } catch {
      setAuthError('Unable to reach server. Please ensure backend is running.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleDownloadReport = async (reportType, format, useFilters = false) => {
    if (!token) return;
    const exportKey = `${reportType}-${format}`;
    setExporting(exportKey);
    setDataError('');

    try {
      const params = new URLSearchParams();
      if (useFilters) {
        if (searchTerm.trim()) params.set('search', searchTerm.trim());
        if (reportType === 'registrations') {
          if (categoryFilter !== 'ALL') params.set('category', categoryFilter);
          if (modeFilter !== 'ALL') params.set('mode', modeFilter);
        }
      }

      const qs = params.toString();
      const url = apiUrl(`/api/admin/export/${reportType}/${format}${qs ? `?${qs}` : ''}`);
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.status === 401) {
        handleLogout();
        setAuthError('Session expired. Please sign in again.');
        return;
      }

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.message || 'Failed to download report.');
      }

      const blob = await res.blob();
      const ext = format === 'excel' ? 'xlsx' : 'pdf';
      const dateSlug = new Date().toISOString().slice(0, 10);
      const filename = `ICSG2027_${reportType}_report_${dateSlug}.${ext}`;

      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      setDataError(err.message || 'Could not download report.');
    } finally {
      setExporting('');
    }
  };

  const uniqueCategories = useMemo(() => {
    const set = new Set(registrations.map((r) => r.category).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [registrations]);

  const uniqueModes = useMemo(() => {
    const set = new Set(registrations.map((r) => r.presentationMode).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [registrations]);

  const filteredRegistrations = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return registrations.filter((r) => {
      if (categoryFilter !== 'ALL' && r.category !== categoryFilter) return false;
      if (modeFilter !== 'ALL' && r.presentationMode !== modeFilter) return false;
      if (!term) return true;
      return [r.id, r.fullName, r.email, r.phone, r.institution, r.department, r.utrTransactionNumber, r.paperTitle]
        .some((v) => v && String(v).toLowerCase().includes(term));
    });
  }, [registrations, searchTerm, categoryFilter, modeFilter]);

  const filteredSubmissions = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return submissions;
    return submissions.filter((s) =>
      [s.submissionId, s.paperId, s.title, s.track, s.authorName, s.authorEmail, s.institution]
        .some((v) => v && String(v).toLowerCase().includes(term))
    );
  }, [submissions, searchTerm]);

  const filteredContacts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return contacts;
    return contacts.filter((c) =>
      [c.name, c.email, c.phone, c.subject, c.message]
        .some((v) => v && String(v).toLowerCase().includes(term))
    );
  }, [contacts, searchTerm]);

  const categoryStats = useMemo(() => {
    const counts = {};
    registrations.forEach((r) => {
      const key = r.category || 'Other';
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts);
  }, [registrations]);

  const physicalCount = useMemo(
    () => registrations.filter((r) => (r.presentationMode || '').toLowerCase().includes('physical')).length,
    [registrations]
  );

  if (!isOpen) return null;

  /* ================= 1. EXECUTIVE WHITE THEME SPLIT-WAVE ADMIN LOGIN ================= */
  if (!token) {
    return (
      <div className="fixed inset-0 z-[9999] bg-slate-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Subtle Background Decorative Waves */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 1440 320"
            className="absolute bottom-0 left-0 w-full h-52 sm:h-64 text-orange-100/70 fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,192 C320,280 560,80 920,176 C1180,245 1320,120 1440,160 L1440,320 L0,320 Z" />
          </svg>
          <svg
            viewBox="0 0 1440 320"
            className="absolute bottom-0 left-0 w-full h-36 sm:h-44 text-[#f15a24]/10 fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,224 C380,110 720,290 1120,192 C1280,152 1380,190 1440,210 L1440,320 L0,320 Z" />
          </svg>
        </div>

        {/* Main Split-Screen Card */}
        <div className="relative z-10 w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12 my-auto">
          {/* Left Executive Brand Panel with Layered Waves (Desktop / Tablet) */}
          <div className="relative md:col-span-5 bg-gradient-to-br from-[#f15a24] via-[#f27238] to-amber-500 p-7 sm:p-8 text-white flex flex-col justify-between overflow-hidden">
            {/* Top-Right Ambient Glow */}
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/15 blur-xl pointer-events-none" />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2.5 bg-white px-3.5 py-2 rounded-2xl shadow-md">
                <img src="/images/au-logo.webp" alt="Aditya University" className="h-8 w-auto object-contain" />
                <div className="text-left border-l border-slate-200 pl-2.5">
                  <div className="text-[11px] font-extrabold text-slate-900 leading-tight">ADITYA UNIVERSITY</div>
                  <div className="text-[10px] font-bold text-[#f15a24]">School of Business</div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Restricted Access
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight leading-snug">
                  ICSG 2027 Admin &amp; Reports Console
                </h2>
                <p className="text-xs text-white/90 leading-relaxed">
                  2nd International Conference on Sustainable Business Practices, Legal Frameworks &amp; Corporate Governance.
                </p>
              </div>
            </div>

            {/* Security & Export Highlights */}
            <div className="relative z-10 space-y-2 pt-6 pb-8 md:pb-12 text-xs">
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-xs rounded-xl px-3 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />
                <span className="font-medium">Live Registration &amp; UTR Verification</span>
              </div>
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-xs rounded-xl px-3 py-2">
                <FileSpreadsheet className="w-4 h-4 shrink-0 text-white" />
                <span className="font-medium">Instant Excel (.xlsx) &amp; PDF Reports</span>
              </div>
            </div>

            {/* Bottom Layered SVG Waves */}
            <svg
              viewBox="0 0 1440 160"
              className="absolute bottom-0 left-0 w-full h-14 text-white/20 fill-current pointer-events-none"
              preserveAspectRatio="none"
            >
              <path d="M0,48 C280,140 520,0 860,88 C1140,155 1300,40 1440,80 L1440,160 L0,160 Z" />
            </svg>
            <svg
              viewBox="0 0 1440 120"
              className="absolute bottom-0 left-0 w-full h-7 text-white/30 fill-current pointer-events-none md:hidden"
              preserveAspectRatio="none"
            >
              <path d="M0,64 C320,120 420,10 720,64 C1020,118 1180,20 1440,64 L1440,120 L0,120 Z" />
            </svg>
          </div>

          {/* Right Clean White Login Form Panel */}
          <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="max-w-sm w-full mx-auto space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#f15a24] bg-orange-50 px-3 py-1 rounded-full border border-orange-200/70 mb-2">
                  <Lock className="w-3 h-3" />
                  <span>Organizer Authentication</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Sign in to Dashboard
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Enter your administrator credentials to manage registrations and download reports.
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Admin Username
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      autoFocus
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter admin username"
                      className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#f15a24]/20 focus:border-[#f15a24] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#f15a24]/20 focus:border-[#f15a24] focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#f15a24] to-[#f27238] hover:from-[#d94e1d] hover:to-[#e05b22] text-white font-bold text-xs tracking-wide transition-all disabled:opacity-50 cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{authLoading ? 'Verifying Credentials...' : 'Sign In to Dashboard'}</span>
                </button>
              </form>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-slate-500 hover:text-[#f15a24] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Website</span>
                </button>
                <span className="text-[11px] text-slate-400 font-medium">ICSG 2027 Secure Portal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ================= 2. FULL WHITE THEME SIDEBAR DASHBOARD ================= */
  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'registrations', label: 'Registrations', icon: Users, badge: registrations.length },
    { id: 'submissions', label: 'Paper Submissions', icon: FileText, badge: submissions.length },
    { id: 'contacts', label: 'Inquiries', icon: MessageSquare, badge: contacts.length },
    { id: 'reports', label: 'Reports & Export', icon: BarChart3 }
  ];

  const pageTitles = {
    overview: 'Executive Dashboard Overview',
    registrations: 'Delegate Registrations',
    submissions: 'Submitted Manuscripts',
    contacts: 'Contact Inquiries',
    reports: 'Reports Center (Excel & PDF)'
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-50 text-slate-800 flex overflow-hidden">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= LEFT SIDEBAR (CLEAN WHITE) ================= */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img src="/images/au-logo.webp" alt="Aditya University" className="h-9 w-auto object-contain" />
              <div>
                <div className="text-xs font-extrabold text-slate-900 tracking-tight">ICSG 2027</div>
                <div className="text-[10px] font-semibold text-[#f15a24]">Admin Console</div>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3.5 space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Management
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#fff4ed] text-[#f15a24] border border-orange-200/80 shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#f15a24]' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-[#f15a24] text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Quick Export Box */}
          <div className="mx-3.5 mt-4 p-4 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50/70 border border-orange-200/70 space-y-2.5">
            <div className="text-xs font-bold text-slate-800">Quick Reg. Export</div>
            <p className="text-[11px] text-slate-500 leading-snug">
              Download all delegate registration records instantly.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={exporting !== ''}
                onClick={() => handleDownloadReport('registrations', 'excel', false)}
                className="py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-xs cursor-pointer disabled:opacity-50"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Excel</span>
              </button>
              <button
                type="button"
                disabled={exporting !== ''}
                onClick={() => handleDownloadReport('registrations', 'pdf', false)}
                className="py-1.5 px-2 rounded-lg bg-[#f15a24] hover:bg-[#d94e1d] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-xs cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Bottom User & Logout */}
        <div className="p-3.5 border-t border-slate-100 space-y-2">
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/70">
            <div className="w-8 h-8 rounded-full bg-[#f15a24] text-white font-bold text-xs flex items-center justify-center uppercase shrink-0">
              {(adminUser || 'A')[0]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-slate-800 truncate">{adminUser || 'admin'}</div>
              <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                Active Session
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Website</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="py-2 px-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200/80 text-red-700 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ================= MAIN CONTENT AREA ================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-extrabold text-slate-900 truncate">
                {pageTitles[activeNav]}
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Aditya University • School of Business (2 April 2027)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => fetchData(token)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#f15a24]' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
              title="Close Admin Dashboard"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {dataError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{dataError}</span>
            </div>
          )}

          {/* ---------- TAB 1: DASHBOARD OVERVIEW (WITH EXECUTIVE WAVE BANNER) ---------- */}
          {activeNav === 'overview' && (
            <div className="space-y-6">
              {/* Professional Wave Banner Card */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#f15a24] via-[#f27238] to-amber-500 text-white shadow-lg">
                <div className="relative z-10 p-6 sm:p-8 pb-14 sm:pb-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-bold tracking-wide">
                      <Calendar className="w-3.5 h-3.5" />
                      Conference Date: 2 April 2027 • Hybrid Mode
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                      Welcome to ICSG 2027 Registration &amp; Reports Dashboard
                    </h2>
                    <p className="text-xs sm:text-sm text-white/90">
                      Monitor live delegate registrations, verify UTR payment receipts, and export official Excel or PDF reports in one click.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      disabled={exporting !== ''}
                      onClick={() => handleDownloadReport('registrations', 'excel', false)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 font-bold text-xs shadow-md transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                      <span>{exporting === 'registrations-excel' ? 'Downloading...' : 'Download Excel (.xlsx)'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={exporting !== ''}
                      onClick={() => handleDownloadReport('registrations', 'pdf', false)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Download className="w-4 h-4" />
                      <span>{exporting === 'registrations-pdf' ? 'Downloading...' : 'Download PDF (.pdf)'}</span>
                    </button>
                  </div>
                </div>

                {/* Layered Decorative SVG Waves */}
                <svg
                  viewBox="0 0 1440 160"
                  className="absolute bottom-0 left-0 w-full h-14 sm:h-16 text-white/20 fill-current pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <path d="M0,48 C280,140 520,0 860,88 C1140,155 1300,40 1440,80 L1440,160 L0,160 Z" />
                </svg>
                <svg
                  viewBox="0 0 1440 120"
                  className="absolute bottom-0 left-0 w-full h-9 sm:h-11 text-slate-50 fill-current pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <path d="M0,72 C360,12 660,125 1020,56 C1220,18 1350,60 1440,78 L1440,120 L0,120 Z" />
                </svg>
              </div>

              {/* 4 KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div
                  onClick={() => setActiveNav('registrations')}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-orange-200 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Total Registrations</span>
                    <div className="p-2 rounded-xl bg-orange-50 text-[#f15a24]">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-slate-900 mt-3">{registrations.length}</div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-1">
                    {physicalCount} Physical • {Math.max(0, registrations.length - physicalCount)} Online
                  </div>
                </div>

                <div
                  onClick={() => setActiveNav('submissions')}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Paper Submissions</span>
                    <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                      <FileText className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-slate-900 mt-3">{submissions.length}</div>
                  <div className="text-[11px] text-slate-500 mt-1">Manuscripts uploaded</div>
                </div>

                <div
                  onClick={() => setActiveNav('contacts')}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-violet-200 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Contact Inquiries</span>
                    <div className="p-2 rounded-xl bg-violet-50 text-violet-600">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-slate-900 mt-3">{contacts.length}</div>
                  <div className="text-[11px] text-slate-500 mt-1">Support &amp; questions</div>
                </div>

                <div
                  onClick={() => setActiveNav('reports')}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Reports Ready</span>
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-xl font-extrabold text-slate-900 mt-3">Excel &amp; PDF</div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-1">Live MongoDB Synced</div>
                </div>
              </div>

              {/* Recent Registrations + Category Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Registrations (2 cols) */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Recent Registrations</h3>
                    <button
                      type="button"
                      onClick={() => setActiveNav('registrations')}
                      className="text-xs font-semibold text-[#f15a24] hover:underline cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>
                  {registrations.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-400">
                      No delegate registrations yet.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {registrations.slice(0, 5).map((reg) => (
                        <div key={reg.id || reg._id} className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] font-bold text-[#f15a24]">{reg.id}</span>
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-medium">
                                {reg.category}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-slate-900 mt-0.5 truncate">{reg.fullName}</div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {reg.institution} • {reg.email}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-xs font-bold text-emerald-700">{reg.amountPaid}</div>
                            <div className="text-[10px] font-mono text-slate-500">UTR: {reg.utrTransactionNumber}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Category Distribution (1 col) */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Category Breakdown</h3>
                  {categoryStats.length === 0 ? (
                    <p className="text-xs text-slate-400">No registration data yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {categoryStats.map(([cat, count]) => {
                        const pct = registrations.length ? Math.round((count / registrations.length) * 100) : 0;
                        return (
                          <div key={cat} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-medium text-slate-700 truncate pr-2">{cat}</span>
                              <span className="font-bold text-slate-900 shrink-0">{count} ({pct}%)</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#f15a24] to-amber-500"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ---------- TAB 2: REGISTRATIONS TABLE & REPORTS ---------- */}
          {activeNav === 'registrations' && (
            <div className="space-y-4">
              {/* Filter & Download Bar */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search name, email, phone, UTR, institution, or ID..."
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#f15a24] focus:bg-white"
                    />
                  </div>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-[#f15a24]"
                  >
                    {uniqueCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat === 'ALL' ? 'All Categories' : cat}
                      </option>
                    ))}
                  </select>
                  <select
                    value={modeFilter}
                    onChange={(e) => setModeFilter(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-[#f15a24]"
                  >
                    {uniqueModes.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode === 'ALL' ? 'All Modes' : mode}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={exporting !== ''}
                    onClick={() => handleDownloadReport('registrations', 'excel', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>{exporting === 'registrations-excel' ? 'Generating...' : 'Download Excel (.xlsx)'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={exporting !== ''}
                    onClick={() => handleDownloadReport('registrations', 'pdf', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f15a24] hover:bg-[#d94e1d] text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>{exporting === 'registrations-pdf' ? 'Generating...' : 'Download PDF (.pdf)'}</span>
                  </button>
                </div>
              </div>

              {/* Mobile Card List (Clean Mobile View) */}
              <div className="md:hidden space-y-3">
                {filteredRegistrations.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center text-xs text-slate-400">
                    No registration records match your search/filters.
                  </div>
                ) : (
                  filteredRegistrations.map((reg) => (
                    <div
                      key={reg.id || reg._id}
                      className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs space-y-2.5 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono font-bold text-[#f15a24]">{reg.id}</span>
                        <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 text-[11px]">
                          {reg.amountPaid}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{reg.fullName}</div>
                        <div className="text-[11px] text-slate-500 break-all">{reg.email} • {reg.phone}</div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[10px]">
                          {reg.category}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-semibold text-[10px]">
                          {reg.presentationMode}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600">
                        <strong>{reg.institution}</strong> ({reg.department || reg.designation || reg.registrationType})
                      </div>
                      {reg.paperTitle && reg.paperTitle !== 'N/A' && reg.paperTitle !== 'N/A (Attendee)' && (
                        <div className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <strong>Title:</strong> {reg.paperTitle}
                        </div>
                      )}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="text-[11px] text-slate-500">
                          UTR: <span className="font-mono font-semibold text-slate-800">{reg.utrTransactionNumber}</span>
                        </div>
                        {reg.receiptUrl ? (
                          <a
                            href={apiUrl(reg.receiptUrl)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#f15a24] font-semibold text-[11px] border border-orange-200/70"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>View Receipt</span>
                          </a>
                        ) : (
                          <span className="text-[11px] text-slate-400">No Receipt</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Clean White Registrations Table (Desktop & Tablet) */}
              <div className="hidden md:block bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                        <th className="py-3.5 px-4">Reg ID</th>
                        <th className="py-3.5 px-4">Participant</th>
                        <th className="py-3.5 px-4">Category &amp; Mode</th>
                        <th className="py-3.5 px-4">Institution / Dept</th>
                        <th className="py-3.5 px-4">Paper / Poster Title</th>
                        <th className="py-3.5 px-4">Payment &amp; UTR</th>
                        <th className="py-3.5 px-4 text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRegistrations.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-slate-400">
                            No registration records match your search/filters.
                          </td>
                        </tr>
                      ) : (
                        filteredRegistrations.map((reg) => (
                          <tr key={reg.id || reg._id} className="hover:bg-orange-50/30 transition-colors">
                            <td className="py-3.5 px-4 font-mono font-bold text-[#f15a24] whitespace-nowrap align-top">
                              {reg.id}
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <div className="font-bold text-slate-900">{reg.fullName}</div>
                              <div className="text-[11px] text-slate-500">{reg.email}</div>
                              <div className="text-[11px] text-slate-500">{reg.phone}</div>
                            </td>
                            <td className="py-3.5 px-4 align-top space-y-1">
                              <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[10px]">
                                {reg.category}
                              </span>
                              <div className="text-[11px] text-blue-600 font-medium">{reg.presentationMode}</div>
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <div className="font-semibold text-slate-800">{reg.institution}</div>
                              <div className="text-[11px] text-slate-500">
                                {reg.department || reg.designation || reg.registrationType}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 align-top max-w-xs text-slate-600">
                              {reg.paperTitle && reg.paperTitle !== 'N/A' && reg.paperTitle !== 'N/A (Attendee)'
                                ? reg.paperTitle
                                : '—'}
                            </td>
                            <td className="py-3.5 px-4 align-top whitespace-nowrap">
                              <div className="font-bold text-emerald-700">{reg.amountPaid}</div>
                              <div className="font-mono text-[11px] text-slate-600">{reg.utrTransactionNumber}</div>
                            </td>
                            <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                              {reg.receiptUrl ? (
                                <a
                                  href={apiUrl(reg.receiptUrl)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#f15a24] font-semibold text-[11px] border border-orange-200/70"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  <span>View</span>
                                </a>
                              ) : (
                                <span className="text-[11px] text-slate-400">N/A</span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ---------- TAB 3: PAPER SUBMISSIONS ---------- */}
          {activeNav === 'submissions' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search paper title, track, author, or submission ID..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#f15a24] focus:bg-white"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={exporting !== ''}
                    onClick={() => handleDownloadReport('submissions', 'excel', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>{exporting === 'submissions-excel' ? 'Generating...' : 'Download Excel (.xlsx)'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={exporting !== ''}
                    onClick={() => handleDownloadReport('submissions', 'pdf', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f15a24] hover:bg-[#d94e1d] text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>{exporting === 'submissions-pdf' ? 'Generating...' : 'Download PDF (.pdf)'}</span>
                  </button>
                </div>
              </div>

              {filteredSubmissions.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center text-xs text-slate-400">
                  No paper submissions found.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredSubmissions.map((sub) => {
                    const paperId = sub.submissionId || sub.paperId;
                    const paperUrl = sub.paperFilePath || sub.fileUrl;
                    return (
                      <div
                        key={paperId || sub._id}
                        className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono font-bold text-[#f15a24]">{paperId}</span>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">
                              {sub.status}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-medium">
                              {sub.presentationType}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-slate-900">{sub.title}</h4>
                          <p className="text-[#f15a24] text-[11px] font-semibold">{sub.track}</p>
                          <p className="text-slate-500 text-[11px]">
                            Author: <strong className="text-slate-700">{sub.authorName}</strong> ({sub.authorEmail}) • {sub.institution}
                            {sub.coAuthors ? ` • Co-Authors: ${sub.coAuthors}` : ''}
                          </p>
                        </div>

                        <div className="shrink-0">
                          {paperUrl ? (
                            <a
                              href={apiUrl(paperUrl)}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#f15a24] border border-orange-200 text-xs font-bold"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download Paper</span>
                            </a>
                          ) : (
                            <span className="text-[11px] text-slate-400">No file attached</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ---------- TAB 4: CONTACT INQUIRIES ---------- */}
          {activeNav === 'contacts' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search inquiries by name, email, subject, or message..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#f15a24] focus:bg-white"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={exporting !== ''}
                    onClick={() => handleDownloadReport('contacts', 'excel', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>{exporting === 'contacts-excel' ? 'Generating...' : 'Download Excel (.xlsx)'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={exporting !== ''}
                    onClick={() => handleDownloadReport('contacts', 'pdf', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f15a24] hover:bg-[#d94e1d] text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>{exporting === 'contacts-pdf' ? 'Generating...' : 'Download PDF (.pdf)'}</span>
                  </button>
                </div>
              </div>

              {filteredContacts.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center text-xs text-slate-400">
                  No contact inquiries received yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredContacts.map((con, idx) => (
                    <div
                      key={con.id || con._id || idx}
                      className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900">{con.name}</h4>
                        <span className="text-[11px] text-slate-500 text-right">
                          {con.email}{con.phone ? ` • ${con.phone}` : ''}
                        </span>
                      </div>
                      {con.subject && (
                        <div className="text-[#f15a24] text-[11px] font-semibold">
                          Subject: {con.subject}
                        </div>
                      )}
                      <p className="text-slate-600 text-xs leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                        {con.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ---------- TAB 5: DEDICATED REPORTS CENTER ---------- */}
          {activeNav === 'reports' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  type: 'registrations',
                  title: 'Form Registration Report',
                  desc: 'Complete delegate details, UTR transaction IDs, fees paid, categories, modes & hostel options.',
                  count: registrations.length,
                  icon: Users,
                  accent: 'text-[#f15a24] bg-orange-50'
                },
                {
                  type: 'submissions',
                  title: 'Paper Submissions Report',
                  desc: 'Manuscript IDs, paper titles, selected conference tracks, authors & presentation formats.',
                  count: submissions.length,
                  icon: FileText,
                  accent: 'text-blue-600 bg-blue-50'
                },
                {
                  type: 'contacts',
                  title: 'Contact Inquiries Report',
                  desc: 'All queries submitted through the conference website contact desk with timestamps.',
                  count: contacts.length,
                  icon: MessageSquare,
                  accent: 'text-violet-600 bg-violet-50'
                }
              ].map((rep) => {
                const Icon = rep.icon;
                return (
                  <div
                    key={rep.type}
                    className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className={`p-3 rounded-xl ${rep.accent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                          {rep.count} Records
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900">{rep.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{rep.desc}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        disabled={exporting !== ''}
                        onClick={() => handleDownloadReport(rep.type, 'excel', false)}
                        className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
                      >
                        <FileSpreadsheet className="w-4 h-4" />
                        <span>Excel (.xlsx)</span>
                      </button>
                      <button
                        type="button"
                        disabled={exporting !== ''}
                        onClick={() => handleDownloadReport(rep.type, 'pdf', false)}
                        className="py-2.5 px-3 rounded-xl bg-[#f15a24] hover:bg-[#d94e1d] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
                      >
                        <Download className="w-4 h-4" />
                        <span>PDF (.pdf)</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
