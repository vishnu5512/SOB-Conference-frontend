import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20 bg-white text-slate-800 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-20">

        {/* 1. About the Conference: 50/50 Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content on Left (50%) */}
          <div className="order-2 lg:order-1 flex flex-col justify-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f15a24]">
              About the Conference
            </h2>
            <p className="text-[#3c4858] text-[15.5px] sm:text-[16px] leading-relaxed text-left">
              The conference, titled “The 2nd Sustainable Business Practices, Legal Frameworks and Corporate Governance” (ICSG 2027), provides a multidisciplinary forum for scholars, legal experts and management practitioners. It focuses on the integration of sustainability into business models, the complexity of evolving legal frameworks, and the importance of robust corporate governance as pillars of organizational longevity.
            </p>
            <p className="text-[#3c4858] text-[15.5px] sm:text-[16px] leading-relaxed text-left">
              The conference explores how businesses can navigate regulatory shifts while building sustainable value for stakeholders in an increasingly complex global market.
            </p>
          </div>

          {/* Image on Right (50% Equal Balance) */}
          <div className="order-1 lg:order-2 flex items-center justify-center">
            <img
              src="/images/about-sob-conference.jpg"
              alt="School of Business Conference Room - ICSG 2027"
              className="w-full h-[320px] sm:h-[380px] lg:h-[400px] rounded-2xl shadow-md border border-slate-100 object-cover"
            />
          </div>
        </div>

        {/* 2. About the University: 50/50 Balanced Split (Image Left, Content Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image on Left (50%) */}
          <div className="order-1 flex items-center justify-center">
            <img
              src="/images/about-aditya.webp"
              alt="Aditya University Campus"
              className="w-full h-[320px] sm:h-[380px] lg:h-[400px] rounded-2xl shadow-md border border-slate-100 object-cover"
            />
          </div>

          {/* Content on Right (50%) */}
          <div className="order-2 flex flex-col justify-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f15a24]">
              About the University
            </h2>
            <p className="text-[#3c4858] text-[15.5px] sm:text-[16px] leading-relaxed text-left">
              Aditya University is a State Private University established under the Andhra Pradesh Private Universities Act, 2016. Evolved from the reputed Aditya Engineering College, the University is committed to delivering quality higher education with strong academic standards and global perspectives. Its programmes combine academic rigour with practical relevance, preparing students to meet emerging societal and industrial demands.
            </p>
            <p className="text-[#3c4858] text-[15.5px] sm:text-[16px] leading-relaxed text-left">
              The University fosters a dynamic learning environment through experienced faculty, international collaborations, industry partnerships and research-driven initiatives. Its focus on innovative pedagogy, certifications, internships and project-based learning supports holistic student development and enhances career readiness across diverse professional domains.
            </p>
          </div>
        </div>

        {/* 3. About the School of Business: 50/50 Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content on Left (50%) */}
          <div className="order-2 lg:order-1 flex flex-col justify-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f15a24]">
              About the School of Business
            </h2>
            <p className="text-[#3c4858] text-[15.5px] sm:text-[16px] leading-relaxed text-left">
              The School of Business at Aditya University is a premier centre for management education, recognized for its academic excellence, industry integration and global outlook. Ranked #1 in Quality Education (SDG 4) in Andhra Pradesh by THE Impact Rankings and awarded Best Business School for Entrepreneurship Development by Elets 2024, the School focuses on shaping responsible and future-ready leaders.
            </p>
            <p className="text-[#3c4858] text-[15.5px] sm:text-[16px] leading-relaxed text-left">
              With AIMA membership and academic collaborations with all Big 4 firms—Deloitte, PwC, EY and KPMG—students gain industry exposure through live projects, executive-led courses and corporate engagement. Strong CII partnerships and an active alumni network further enrich the learning ecosystem. The School follows a Harvard-style case-based pedagogy supported by distinguished faculty and offers hands-on financial market training through its advanced NSE Simulation Lab.
            </p>
            <p className="text-[#3c4858] text-[15.5px] sm:text-[16px] leading-relaxed text-left">
              Its programmes include BBA, MBA, Ph.D. and Executive Education, preparing students for careers in marketing, finance, human resources, digital transformation, analytics, sustainability, international business and entrepreneurship.
            </p>
          </div>

          {/* Image on Right (50% Equal Balance) */}
          <div className="order-1 lg:order-2 flex items-center justify-center">
            <img
              src="/images/school-of-business.jpg"
              alt="School of Business Case-Based Classroom and Simulation Lab"
              className="w-full h-[320px] sm:h-[380px] lg:h-[400px] rounded-2xl shadow-md border border-slate-100 object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
