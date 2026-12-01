import React from 'react';
import { QrCode } from 'lucide-react';
import { conferenceData } from '../data/conferenceData';
import SunBullet from './SunBullet';

function BulletItem({ children, className = "text-xs sm:text-sm text-slate-600 leading-relaxed" }) {
  return (
    <li className={`flex items-start gap-2.5 ${className}`}>
      <SunBullet className="w-3.5 h-3.5 shrink-0 mt-1 object-contain" />
      <span>{children}</span>
    </li>
  );
}

export default function Guidelines({ onOpenSubmitModal }) {
  return (
    <section id="submission-publication" className="py-16 sm:py-20 bg-white text-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">

        {/* Section Heading & 3 Key Points */}
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f27238]">
              Submission &amp; Publication of Papers
            </h2>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed max-w-2xl mx-auto">
            <BulletItem className="text-xs sm:text-sm text-slate-700">
              All selected papers will be published in ISBN proceedings.
            </BulletItem>
            <BulletItem className="text-xs sm:text-sm text-slate-700">
              All papers must be submitted via email to:{' '}
              <a
                href="mailto:icsbsob2026@adityauniversity.in"
                className="text-slate-800 font-semibold hover:underline"
              >
                icsbsob2026@adityauniversity.in
              </a>
            </BulletItem>
            <BulletItem className="text-xs sm:text-sm text-slate-700">
              <strong className="text-slate-900 font-bold">Important Note:</strong> Registration will be completed only after acceptance of the paper by the Review Committee.
            </BulletItem>
          </ul>
        </div>

        {/* 1. Author Guidelines */}
        <div className="space-y-3.5 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            Author Guidelines
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <BulletItem>Authors should submit Full papers, not just an Abstract.</BulletItem>
            <BulletItem>Papers must be submitted by email to icsbsob2026@adityauniversity.in.</BulletItem>
            <BulletItem>Paper Formatting and Margins: Please carefully follow the template for specifications.</BulletItem>
            <BulletItem>No page numbers please. The same will be inserted during proceedings.</BulletItem>
            <BulletItem>Restrict the Similarity Index below 10%.</BulletItem>
            <BulletItem>Please ensure that all the figures are of 300 DPI resolutions.</BulletItem>
            <BulletItem>For Latex users: LaTeX users need not submit an MS word file. Instead, they need to include the source files in a folder and include this folder in the camera-ready zip file submitted.</BulletItem>
            <BulletItem>Please refer to the author templates given below.</BulletItem>
          </ul>
        </div>

        {/* 2. Paper Submission Guidelines */}
        <div className="space-y-3.5 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            Paper Submission Guidelines
          </h3>
          <div className="space-y-1">
            <p className="text-xs sm:text-sm">
              <strong className="text-slate-800 font-bold">Camera Ready Submission:</strong>{' '}
              <span className="text-[#f59e0b] font-semibold">Paper Format</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              Following documents are required through mail on{' '}
              <a
                href="mailto:icsbsob2026@adityauniversity.in"
                className="text-slate-800 font-normal hover:underline"
              >
                icsbsob2026@adityauniversity.in
              </a>
            </p>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <BulletItem>Camera ready copy of the manuscript, duly modified as per review comments.</BulletItem>
            <BulletItem>Encouraged authors of proceedings to include their ORCIDs in the proceedings.</BulletItem>
            <BulletItem>Fee deposit receipt (Screenshot/pdf) where transaction ID is clearly mentioned.</BulletItem>
            <BulletItem>Authors are required to mail the manually signed scan copy of this filled word template as per the camera-ready copy.</BulletItem>
          </ul>
        </div>

        {/* 3. General Instructions */}
        <div className="space-y-3.5 pt-2">
          <h4 className="text-sm sm:text-base font-bold text-slate-700">
            General Instructions:
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <BulletItem>The Plagiarism checking process will be done after receiving the papers and plagiarized content should be less than 10%.</BulletItem>
            <BulletItem>Submit the final Camera-Ready paper before the deadline as per the proceeding template.</BulletItem>
            <BulletItem>The copyright form with the due signature of all authors must be submitted along with the registration form. You can send its scanned copy by mail. However, it would be necessary to submit a hard copy of the same during the registration at the venue.</BulletItem>
            <BulletItem>All documents &amp; other information should be sent in a single e-mail as per the deadlines.</BulletItem>
          </ul>
        </div>

        {/* 4. How To Submit & Scanner / QR Code Placeholder Space */}
        <div className="text-center space-y-4 pt-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#f27238]">
            How To Submit
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 font-medium">
            Papers must be submitted by email to{' '}
            <a
              href="mailto:icsbsob2026@adityauniversity.in"
              className="text-[#f27238] font-bold hover:underline"
            >
              icsbsob2026@adityauniversity.in
            </a>
          </p>

          {/* QR Code / Scanner Placeholder Card */}
          <div className="pt-2 flex flex-col items-center">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 w-52 sm:w-56 flex flex-col items-center text-center">
              {/* QR Box Frame */}
              <div className="w-36 h-36 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center p-3 text-slate-400">
                <QrCode className="w-12 h-12 text-slate-300 mb-1.5" />
                <span className="text-[11px] text-slate-500 font-semibold">QR Code</span>
                <span className="text-[10px] text-slate-400">(Will be updated)</span>
              </div>
              <div className="mt-3 bg-[#f27238] text-white text-xs font-bold px-4 py-1 rounded shadow-sm tracking-wide">
                Scan to Submit
              </div>
            </div>

            <p className="mt-3 text-xs sm:text-sm font-medium text-blue-600 hover:underline">
              <a href="mailto:icsbsob2026@adityauniversity.in">
                icsbsob2026@adityauniversity.in
              </a>
            </p>
          </div>
        </div>

        {/* 5. POSTER PRESENTATION Table Section (With all 10 Business Tracks) */}
        <div className="pt-10 space-y-6">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#f27238] tracking-wider uppercase">
              POSTER PRESENTATION
            </h3>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-xs sm:text-sm font-bold text-[#f27238] border-r border-slate-200 w-24 sm:w-36">
                    Track
                  </th>
                  <th className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-xs sm:text-sm font-bold text-[#f27238] border-r border-slate-200 w-52 sm:w-72">
                    Theme
                  </th>
                  <th className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-xs sm:text-sm font-bold text-[#f27238]">
                    Areas Covered
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {conferenceData.tracks.map((track) => (
                  <tr key={track.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 sm:py-4 px-3.5 sm:px-6 border-r border-slate-200 align-top">
                      <span className="inline-block px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-md text-[11px] sm:text-xs font-semibold bg-[#fff4ed] text-[#f27238] border border-[#ffe0cc] whitespace-nowrap">
                        Track {track.number}
                      </span>
                    </td>
                    <td className="py-3 sm:py-4 px-3.5 sm:px-6 border-r border-slate-200 font-bold text-slate-800 align-top text-xs sm:text-sm">
                      {track.title}
                    </td>
                    <td className="py-3 sm:py-4 px-3.5 sm:px-6 text-slate-600 leading-relaxed align-top text-xs sm:text-sm">
                      {track.topics.join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6. POSTER PRESENTATION GUIDELINES (Exact match to Reference Image) */}
        <div className="pt-12 space-y-8">
          {/* Main Title & Subtitle */}
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#f27238] uppercase tracking-wide">
              POSTER PRESENTATION GUIDELINES
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
              These guidelines apply to Poster Presentation (Physical &amp; Online Mode). Participants are requested to strictly adhere to the following specifications.
            </p>
          </div>

          {/* A. Physical Poster Presentation Guidelines */}
          <div className="space-y-6">
            <h4 className="text-sm sm:text-base font-bold text-[#f27238] uppercase tracking-wide">
              A. PHYSICAL POSTER PRESENTATION GUIDELINES
            </h4>

            {/* 1. Poster Size & Orientation */}
            <div className="space-y-2">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                1. Poster Size &amp; Orientation
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Recommended Size: 2 ft (Length) × 3 ft (Width)</BulletItem>
                <BulletItem>Dimensions: 2 x 3 feet</BulletItem>
                <BulletItem>Orientation: Horizontal (Landscape) – Preferable</BulletItem>
                <BulletItem>Posters not conforming to the above size may not be displayed.</BulletItem>
              </ul>
            </div>

            {/* 2. Poster Layout (Suggested Order) */}
            <div className="space-y-2 pt-1">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                2. Poster Layout (Suggested Order)
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Title of the Poster</BulletItem>
                <BulletItem>Author(s) Name(s)</BulletItem>
                <BulletItem>Affiliation(s) with Institution Name</BulletItem>
                <BulletItem>Introduction / Background</BulletItem>
                <BulletItem>Objectives</BulletItem>
                <BulletItem>Materials &amp; Methods / Methodology</BulletItem>
                <BulletItem>Results &amp; Discussion</BulletItem>
                <BulletItem>Conclusion</BulletItem>
                <BulletItem>References (limited)</BulletItem>
                <BulletItem>Acknowledgement (optional)</BulletItem>
              </ul>
            </div>

            {/* 3. Font Type & Size */}
            <div className="space-y-2 pt-1">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                3. Font Type &amp; Size
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Font Type: Arial / Calibri / Times New Roman</BulletItem>
                <BulletItem>Title: 80–100 pt</BulletItem>
                <BulletItem>Author Names: 50–60 pt</BulletItem>
                <BulletItem>Section Headings: 40–50 pt</BulletItem>
                <BulletItem>Body Text: 28–34 pt</BulletItem>
                <BulletItem>References: 20–24 pt</BulletItem>
                <BulletItem>Use bold fonts for headings</BulletItem>
                <BulletItem>Maintain consistent font style throughout the poster</BulletItem>
              </ul>
            </div>

            {/* 4. Design & Readability */}
            <div className="space-y-2 pt-1">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                4. Design &amp; Readability
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Use light background with dark text for maximum visibility</BulletItem>
                <BulletItem>Avoid overcrowding the poster with excessive text</BulletItem>
                <BulletItem>Prefer bullet points over paragraphs</BulletItem>
                <BulletItem>Include high-resolution images, charts, and graphs</BulletItem>
                <BulletItem>All text should be readable from 1–2 meters distance</BulletItem>
              </ul>
            </div>

            {/* 5. Printing, Charges & Display */}
            <div className="space-y-2 pt-1">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                5. Printing, Charges &amp; Display
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Posters will be printed by organisers only</BulletItem>
                <BulletItem>Participants will be given posters on the day of presentation</BulletItem>
                <BulletItem>Poster mounting materials will be provided by organizers</BulletItem>
                <BulletItem>Printing Charges for Physical poster presentation(Students): ₹300</BulletItem>
              </ul>
            </div>

            {/* Important Dates */}
            <div className="space-y-2 pt-1">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                Important Dates
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Registration Starts: 01.01.2027</BulletItem>
                <BulletItem>Last Date for Poster Abstract Submission: 31.01.2027</BulletItem>
                <BulletItem>Acceptance Notification: 12.02.2027</BulletItem>
                <BulletItem>Last Date for Registration &amp; Payment: 20.02.2027</BulletItem>
                <BulletItem>Poster Presentation Date (Online): 02 April, 2027</BulletItem>
                <BulletItem>Poster Presentation Date (Offline): 02 April, 2027</BulletItem>
              </ul>
            </div>
          </div>

          {/* B. ONLINE / VIRTUAL POSTER PRESENTATION GUIDELINES */}
          <div className="space-y-6 pt-4 border-t border-slate-100">
            <h4 className="text-sm sm:text-base font-bold text-[#f27238] uppercase tracking-wide">
              B. ONLINE / VIRTUAL POSTER PRESENTATION GUIDELINES
            </h4>

            {/* 1. Poster File Specifications */}
            <div className="space-y-2">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                1. Poster File Specifications
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Poster Size: 2 ft × 3 ft (same as physical poster)</BulletItem>
                <BulletItem>File Format: PDF / JPEG / PNG</BulletItem>
                <BulletItem>File Size: Not exceeding 10 MB</BulletItem>
                <BulletItem>File Name Format: ICSG2027_PosterName_FirstAuthorName</BulletItem>
              </ul>
            </div>

            {/* 2. Online Presentation Protocol */}
            <div className="space-y-2 pt-1">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                2. Online Presentation Protocol
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>Online Poster Presentation Date: 02 April, 2027.</BulletItem>
                <BulletItem>Participants must be available online during the scheduled poster session.</BulletItem>
                <BulletItem>Interaction with reviewers/judges may be conducted via live Q&amp;A.</BulletItem>
                <BulletItem>Failure to attend the online poster session may result in non-consideration for awards/certificates.</BulletItem>
              </ul>
            </div>
          </div>

          {/* C. EVALUATION CRITERIA */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-sm sm:text-base font-bold text-[#f27238] uppercase tracking-wide">
              C. EVALUATION CRITERIA
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <BulletItem>Originality and relevance of the topic</BulletItem>
              <BulletItem>Scientific content and methodology</BulletItem>
              <BulletItem>Clarity of presentation</BulletItem>
              <BulletItem>Visual appeal and organization</BulletItem>
              <BulletItem>Ability to explain and respond to questions</BulletItem>
            </ul>
          </div>

          {/* D. GENERAL INSTRUCTIONS */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-sm sm:text-base font-bold text-[#f27238] uppercase tracking-wide">
              D. GENERAL INSTRUCTIONS
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <BulletItem>Posters must be original and unpublished.</BulletItem>
              <BulletItem>One participant can present only one poster.</BulletItem>
              <BulletItem>Certificates will be issued only to registered and presented posters.</BulletItem>
              <BulletItem>The decision of the organizing committee/judges shall be final.</BulletItem>
            </ul>

            {/* Note */}
            <div className="pt-2 space-y-1.5">
              <h5 className="text-sm sm:text-base font-bold text-slate-900">
                Note:
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <BulletItem>A maximum of 2 authors can present 1 poster.</BulletItem>
                <BulletItem>If 2 authors are presenting the poster, then both authors should pay the prescribed fees with a single registration.</BulletItem>
                <BulletItem>Registration Fee (for 2 authors): ₹2000 / $30</BulletItem>
              </ul>
            </div>
          </div>
        </div>

        {/* 7. Acknowledgement Section */}
        <div className="pt-12 space-y-4">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#f27238]">
              Acknowledgement
            </h3>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p className="font-bold text-slate-900 tracking-wide">
              CMT ACKNOWLEDGEMENT:
            </p>
            <p>
              The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
