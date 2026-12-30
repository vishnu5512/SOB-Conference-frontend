import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Tracks from './components/Tracks';
import Guidelines from './components/Guidelines';
import Dates from './components/Dates';
import Speakers from './components/Speakers';
import Registration from './components/Registration';
import Partners from './components/Partners';
import Committee from './components/Committee';
import Tourism from './components/Tourism';
import Venue from './components/Venue';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PaperSubmissionModal from './components/PaperSubmissionModal';
import RegistrationModal from './components/RegistrationModal';
import AdminModal from './components/AdminModal';

export default function App() {
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname === '/admin' || window.location.hash === '#admin';
    }
    return false;
  });
  const [selectedTrack, setSelectedTrack] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin' || window.location.pathname === '/admin') {
        setIsAdminModalOpen(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleCloseAdminModal = () => {
    setIsAdminModalOpen(false);
    if (window.location.pathname === '/admin' || window.location.hash === '#admin') {
      window.history.replaceState(null, '', '/');
    }
  };

  const handleOpenSubmitModal = (trackName = '') => {
    setSelectedTrack(trackName);
    setIsSubmitModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-[#f15a24] selection:text-white">
      {/* 1. Header / Navbar with official AU Logo and Navigation (Exact match to Image 1) */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Exact Hero matching Image 1 */}
        <Hero />

        {/* 1, 2, 3: About Conference, University, School of Business */}
        <About />

        {/* 4. Call For Papers with theme icons & points with dedicated logos */}
        <Tracks />

        {/* 5, 6, 7, 8: Submission, Guidelines, Posters & Paper Download */}
        <Guidelines onOpenSubmitModal={() => handleOpenSubmitModal()} />

        {/* 10. Registration Fees, Bank Details, QR & Registration Form */}
        <Registration onOpenRegisterModal={() => setIsRegisterModalOpen(true)} />

        {/* 11. Registration Dates */}
        <Dates />

        {/* Distinguished Speakers */}
        <Speakers />

        {/* 12. Collaborators & Partners */}
        <Partners />

        {/* 13. Committee with real photos */}
        <Committee />

        {/* 14. Venue & Interactive Route Map */}
        <Venue />

        {/* 15. Places Near Kakinada & Rajahmundry */}
        <Tourism />

        {/* 16. Contact Us */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenAdminModal={() => setIsAdminModalOpen(true)} />

      {/* Modals */}
      <RegistrationModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
      />

      <PaperSubmissionModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        preselectedTrack={selectedTrack}
      />

      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={handleCloseAdminModal}
      />
    </div>
  );
}
