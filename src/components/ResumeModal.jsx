import React, { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';

export const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn print:static print:p-0 print:bg-white print:block"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#080C16] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-200 print:max-w-none print:max-h-none print:border-none print:rounded-none print:shadow-none print:bg-white print:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar - Hidden when printing */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-3.5 bg-slate-900/95 border-b border-slate-800 gap-2 print:hidden">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
            <h3 className="text-xs sm:text-sm font-semibold text-white tracking-wide font-display truncate">
              Vaishnav Sreejan &bull; Curriculum Vitae (1-Page ATS)
            </h3>
          </div>
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 transition-colors"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
              <span className="sm:hidden">Print</span>
            </button>
            <a
              href="/Vaishnav_Sreejan_Resume.pdf"
              download="Vaishnav_Sreejan_Resume.pdf"
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-medium text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700"
              aria-label="Close resume"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Crisp Executive CV Sheet */}
        <div className="flex-1 overflow-y-auto bg-slate-900/60 p-2 sm:p-6 md:p-8 print:p-0 print:bg-white print:overflow-visible">
          <article
            id="printable-cv"
            className="mx-auto max-w-[820px] bg-white text-slate-900 rounded-xl shadow-2xl px-5 py-6 sm:px-10 sm:py-9 print:shadow-none print:rounded-none print:px-6 print:py-4 text-[12px] sm:text-[12.5px] leading-[1.42] font-sans"
          >
            {/* CV Header */}
            <header className="text-center mb-3.5">
              <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#1e3a6d] leading-tight">
                Vaishnav Sreejan
              </h1>
              <p className="text-[13px] sm:text-[13.5px] font-bold text-slate-900 mt-0.5">
                Aspiring Software Engineer | B.Tech CSE (Data Science) Student
              </p>
              <div className="mt-1.5 text-[11px] sm:text-[11.5px] text-slate-700 space-y-0.5">
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                  <span>Kannur, Kerala, India</span>
                  <span className="text-slate-400">|</span>
                  <a
                    href="mailto:vaishnavsreejan1@gmail.com"
                    className="text-[#1d4ed8] underline hover:text-blue-800"
                  >
                    vaishnavsreejan1@gmail.com
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                  <span>
                    Portfolio:{' '}
                    <a
                      href="https://vaishnav-sreejan-portfolio.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1d4ed8] underline hover:text-blue-800"
                    >
                      vaishnav-sreejan-portfolio.vercel.app
                    </a>
                  </span>
                  <span className="text-slate-400">|</span>
                  <span>
                    GitHub:{' '}
                    <a
                      href="https://github.com/VaishnavSreejan"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1d4ed8] underline hover:text-blue-800"
                    >
                      github.com/VaishnavSreejan
                    </a>
                  </span>
                </div>
                <div>
                  LinkedIn:{' '}
                  <a
                    href="https://www.linkedin.com/in/vaishnav-sreejan-63ab8332a/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1d4ed8] underline hover:text-blue-800"
                  >
                    linkedin.com/in/vaishnav-sreejan-63ab8332a
                  </a>
                </div>
              </div>
            </header>

            {/* PROFESSIONAL SUMMARY */}
            <section className="mb-3">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a6d] border-b-[1.5px] border-[#1e3a6d] pb-0.5 mb-1.5">
                Professional Summary
              </h2>
              <p className="text-slate-800">
                Third-year CSE (Data Science) undergraduate experienced in Python backend development (Flask, FastAPI), SQL engineering and ETL migrations (MySQL, PostgreSQL, T-SQL), distributed Big Data processing (Apache PySpark, HBase), and applied Machine Learning (Scikit-learn, Pandas, Streamlit). Seeking Software Engineering or Data Science internships and entry-level roles.
              </p>
            </section>

            {/* EDUCATION */}
            <section className="mb-3">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a6d] border-b-[1.5px] border-[#1e3a6d] pb-0.5 mb-1.5">
                Education
              </h2>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <span className="font-bold text-slate-900">
                  B.Tech – Computer Science and Engineering (Data Science)
                </span>
                <span className="text-slate-600 text-[11.5px]">Expected Graduation: 2028</span>
              </div>
              <div className="text-slate-800">
                St. Thomas College of Engineering &amp; Technology, Sivapuram, Kannur, Kerala, India &nbsp;|&nbsp; Third-Year Student
              </div>
              <div className="mt-1.5">
                <span className="font-bold text-slate-900 block">
                  Higher Secondary Education (Plus One &amp; Plus Two)
                </span>
                <span className="text-slate-800">
                  Government Higher Secondary School (GHSS), Azhikode
                </span>
              </div>
            </section>

            {/* EXPERIENCE */}
            <section className="mb-3">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a6d] border-b-[1.5px] border-[#1e3a6d] pb-0.5 mb-1.5">
                Experience
              </h2>

              <div className="space-y-2">
                {/* CodeAlpha */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span>
                      <strong className="font-bold text-slate-900">Data Science Virtual Intern</strong>
                      <span className="text-slate-700"> &nbsp;|&nbsp; CodeAlpha (Remote)</span>
                    </span>
                    <span className="text-slate-600 text-[11.5px]">Oct 1 – Oct 30, 2026</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-800">
                    <li>Built ML pipelines for Sales Prediction, Iris Flower Classification, and Unemployment Analysis (Python, Scikit-learn).</li>
                    <li>Executed data preprocessing, EDA, model evaluation, and interactive web deployment with Streamlit.</li>
                    <li>Awarded Official Completion Certificate (Student ID: CA/DF1/308102) and Letter of Recommendation.</li>
                  </ul>
                </div>

                {/* Dinesh IT Systems */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span>
                      <strong className="font-bold text-slate-900">Intern – Database Migration Project</strong>
                      <span className="text-slate-700"> &nbsp;|&nbsp; Dinesh IT Systems, Kannur</span>
                    </span>
                    <span className="text-slate-600 text-[11.5px]">Jun 2 – Jun 16, 2026</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-800">
                    <li>Contributed to an automated MySQL-to-PostgreSQL migration module using Python, Flask, SQLAlchemy, and PostgreSQL.</li>
                    <li>Developed REST API endpoints for schema inspection, table data conversion, and CSV/Excel import-export.</li>
                    <li>Conducted automated integration testing and checksum verification to ensure schema integrity and zero data loss.</li>
                  </ul>
                </div>

                {/* Neovent Innovations */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span>
                      <strong className="font-bold text-slate-900">Python for Data Science Intern</strong>
                      <span className="text-slate-700"> &nbsp;|&nbsp; Neovent Innovations, Kannur</span>
                    </span>
                    <span className="text-slate-600 text-[11.5px]">Jun 2 – Jun 20, 2025</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-800">
                    <li>Implemented data cleaning, wrangling, and exploratory statistical analysis pipelines using Pandas, NumPy, and Matplotlib.</li>
                    <li>Built foundational Scikit-learn predictive models and presented findings in structured technical sessions.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* TECHNICAL PROJECTS */}
            <section className="mb-3">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a6d] border-b-[1.5px] border-[#1e3a6d] pb-0.5 mb-1.5">
                Technical Projects
              </h2>

              <div className="space-y-2">
                {/* SQL Migrator */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <strong className="font-bold text-slate-900">SQL Migrator – Backend ETL System</strong>
                    <a
                      href="https://github.com/sql-migrator-team/SQL-MIGRATOR"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1d4ed8] underline text-[11px] hover:text-blue-800 break-all"
                    >
                      github.com/sql-migrator-team/SQL-MIGRATOR
                    </a>
                  </div>
                  <div className="italic text-slate-600 text-[11px]">
                    Python, Flask, SQLAlchemy, Pandas, MySQL, PostgreSQL, REST APIs, JWT, pytest
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-800">
                    <li>Developed core ETL modules for automated MySQL-to-PostgreSQL migration with relational constraint preservation.</li>
                    <li>Implemented bulk CSV/Excel ingestion and export, audit report generation, JWT-secured endpoints, and pytest suites.</li>
                  </ul>
                </div>

                {/* KINO */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <strong className="font-bold text-slate-900">KINO – Big Data Movie Recommendation System</strong>
                    <a
                      href="https://kino-movie-recommendation.onrender.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1d4ed8] underline text-[11px] hover:text-blue-800 break-all"
                    >
                      kino-movie-recommendation.onrender.com
                    </a>
                  </div>
                  <div className="italic text-slate-600 text-[11px]">
                    Python, Apache PySpark, Apache HBase, FastAPI, TMDb API, HTML, CSS, JavaScript
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-800">
                    <li>Engineered a distributed recommender: catalogs in Apache HBase, similarity computed with Apache PySpark.</li>
                    <li>Built a mood-based discovery UI and FastAPI backend for trending, genre search, and TMDb metadata.</li>
                  </ul>
                </div>

                {/* Ripes */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <strong className="font-bold text-slate-900">Pipeline Hazards &amp; L1 Cache Analysis (RISC-V)</strong>
                  </div>
                  <div className="italic text-slate-600 text-[11px]">
                    Ripes Simulator, RISC-V Assembly (RV32IM), Computer Architecture
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-800">
                    <li>Simulated a 5-stage pipeline without forwarding to analyze RAW and load-use hazards (109 cycles, 43 retired instructions, CPI 2.53, IPC 0.394).</li>
                    <li>Analyzed L1 Data Cache behavior (LRU replacement, write-back, write-allocate; 0.7143 hit rate).</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* TECHNICAL SKILLS */}
            <section className="mb-3">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a6d] border-b-[1.5px] border-[#1e3a6d] pb-0.5 mb-1.5">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-y-1 gap-x-3 text-slate-800">
                <strong className="font-bold text-slate-900">Languages</strong>
                <span>Python, SQL (Transact-SQL / T-SQL), HTML, CSS, JavaScript, RISC-V Assembly</span>

                <strong className="font-bold text-slate-900">Backend &amp; APIs</strong>
                <span>Flask, FastAPI, REST APIs, SQLAlchemy, JWT Authentication, pytest</span>

                <strong className="font-bold text-slate-900">Data Science &amp; Analytics</strong>
                <span>Pandas, NumPy, Scikit-learn, Streamlit, Data Preprocessing, EDA, Data Visualization, Microsoft Excel, Power BI</span>

                <strong className="font-bold text-slate-900">Databases &amp; Big Data</strong>
                <span>PostgreSQL, MySQL, SQLite, Apache PySpark, Apache HBase</span>

                <strong className="font-bold text-slate-900">Tools</strong>
                <span>Git, GitHub, VS Code, Ripes Simulator</span>
              </div>
            </section>

            {/* CERTIFICATIONS & HONORS */}
            <section className="mb-3">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a6d] border-b-[1.5px] border-[#1e3a6d] pb-0.5 mb-1.5">
                Certifications &amp; Honors
              </h2>
              <ul className="space-y-0.5 text-slate-800">
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>&bull;&nbsp; Verified Code Auditor 2★ – IIT Bombay TechFest 2026 (Kodin) | ID: KCAFM9HEXRBU68</span>
                  <span className="text-slate-600 text-[11.5px] shrink-0">Dec 2026</span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>&bull;&nbsp; Galactic Problem Solver – 2026 NASA Space Apps Challenge</span>
                  <span className="text-slate-600 text-[11.5px] shrink-0">Nov 2026</span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>&bull;&nbsp; 1st Place – ISTE AptiSprint Week 7 Aptitude Test (ISTE STM Chapter &amp; Training &amp; Placement Cell)</span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>&bull;&nbsp; Certificate of Recognition – Young Innovators Programme (YIP) 9.0, K-DISC, Govt. of Kerala | Idea ID: 2028965</span>
                  <span className="text-slate-600 text-[11.5px] shrink-0">Sep 2026</span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>&bull;&nbsp; NPTEL Online Certification – Python for Data Science, IIT Madras / SWAYAM | ID: NPTEL25CS104S438600278</span>
                  <span className="text-slate-600 text-[11.5px] shrink-0">Jul–Aug 2025</span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>
                    &bull;&nbsp; Getting Started with Generative AI – IBM SkillsBuild | Credly:{' '}
                    <a
                      href="https://www.credly.com/go/Gbfxj66N"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1d4ed8] underline hover:text-blue-800"
                    >
                      credly.com/go/Gbfxj66N
                    </a>
                  </span>
                  <span className="text-slate-600 text-[11.5px] shrink-0">Sep 2026</span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>
                    &bull;&nbsp; Microsoft Learn –{' '}
                    <a
                      href="https://learn.microsoft.com/en-us/users/vaishnavsreejan-4265/achievements/2s4d9t5v"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1d4ed8] underline hover:text-blue-800"
                    >
                      Introduction to Transact-SQL (ID: 2s4d9t5v)
                    </a>
                    {'; '}
                    <a
                      href="https://learn.microsoft.com/en-us/users/vaishnavsreejan-4265/achievements/v54yku6m"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1d4ed8] underline hover:text-blue-800"
                    >
                      Get Started with Data Analytics (ID: v54yku6m)
                    </a>
                  </span>
                  <span className="text-slate-600 text-[11.5px] shrink-0">Dec 2026</span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span>&bull;&nbsp; Python 3.4.3 Training – Spoken Tutorial, IIT Bombay / EduPyramids | Score: 70.00%, 4 Credits, ID: 42259023X2</span>
                  <span className="text-slate-600 text-[11.5px] shrink-0">Jun 2025</span>
                </li>
              </ul>
            </section>

            {/* MEMBERSHIPS & LANGUAGES */}
            <section>
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#1e3a6d] border-b-[1.5px] border-[#1e3a6d] pb-0.5 mb-1.5">
                Memberships &amp; Languages
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-y-1 gap-x-3 text-slate-800">
                <strong className="font-bold text-slate-900">Memberships</strong>
                <span>ISTE – Student Member (Oct 2024 – Present); Computer Society of India (CSI) – Member; VBLASE Design Club, St. Thomas College of Engineering &amp; Technology</span>

                <strong className="font-bold text-slate-900">Languages</strong>
                <span>English (Professional Working), Malayalam (Native), Hindi (Limited Working)</span>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
