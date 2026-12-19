# Vaishnav Sreejan - Professional Portfolio Website

> 🌐 **Live Website:** [Vaishnav Sreejan | Aspiring Software Engineer | B.Tech CSE (Data Science)](https://vaishnav-sreejan-portfolio.vercel.app)

[![Live Site](https://img.shields.io/badge/Live_Site-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://vaishnav-sreejan-portfolio.vercel.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A modern, responsive personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**. Engineered for both **mobile phones and laptops/desktops** to showcase Vaishnav Sreejan's profile as a third-year B.Tech Computer Science and Engineering (Data Science) student, technical capabilities, backend & Big Data projects, internships, verified credentials, and 1-page ATS CV.

---

## 🌟 Key Features

- **Responsive for Phones & Laptops**: Adaptive navigation bar (`lg+` desktop menu & backdrop-blurred mobile drawer), touch-friendly targets, zero iOS input auto-zoom, mobile-optimized GPU background effects, and floating back-to-top navigation.
- **Interactive Ambient Theme**: Multi-layered aurora mesh glow, subtle developer grid, section dividers, and desktop pointer-tracked spotlight (`BackgroundEffects.jsx`).
- **Hero & Live Interactive Terminal (`HeroTerminal.jsx`)**: Quick-command developer shell (`whoami`, `skills`, `projects`, `certs`, `run etl`, `clear`) dynamically synced with portfolio data files.
- **Global Command Palette (`Ctrl+K` / `Cmd+K`)**: Instant keyboard & mouse search across sections, projects, internships, certifications, and memberships.
- **Project Architecture Showcase**:
  - **SQL Migrator – Backend ETL System**: Automated MySQL-to-PostgreSQL migration module with interactive ETL pipeline diagram and [GitHub Repository](https://github.com/sql-migrator-team/SQL-MIGRATOR).
  - **KINO – Big Data Movie Recommendation System**: PySpark + Apache HBase + FastAPI distributed recommender with interactive mood simulator and [Live Demo](https://kino-movie-recommendation.onrender.com/).
  - **Pipeline Hazards & L1 Cache Analysis (RISC-V)**: 5-stage RV32IM simulation in Ripes with clock-cycle stepper and captured L1 Data Cache, assembly hazard, and execution screenshots.
- **Experience Timeline**: Highlights internships at **CodeAlpha**, **Dinesh IT Systems**, and **Neovent Innovations**.
- **Certifications & Recognitions Gallery (13 Credentials)**: Category-filtered showcase (`All`, `Competitions & Awards`, `Internships`, `Courses & Technical`, `Campus & Leadership`) with scanned certificate previews and verification links (IIT Bombay TechFest 2★, NASA Space Apps Challenge, ISTE AptiSprint 1st Place, YIP 9.0 K-DISC, Microsoft Learn T-SQL & Data Analytics, NPTEL IIT Madras, Spoken Tutorial IIT Bombay, IBM SkillsBuild, CodeAlpha, Dinesh IT Systems, Neovent Innovations, VBLASE).
- **Professional Memberships & Languages**: Showcases **ISTE** Student Member and **VBLASE STM Design Club**, plus Malayalam, English, and Hindi proficiencies.
- **1-Page ATS CV Viewer & PDF Export (`ResumeModal.jsx`)**: Clean, printable 1-page executive CV matching the downloadable [`Vaishnav_Sreejan_Resume.pdf`](public/Vaishnav_Sreejan_Resume.pdf).
- **Contact Workflow**: Pre-filled `mailto:` fallback with optional Formspree/Web3Forms endpoint (`VITE_CONTACT_ENDPOINT`).

---

## 🚀 Quick Start (Running Locally)

### 1. Prerequisites
Ensure **Node.js** (v18 or higher) and **npm** are installed.

```bash
node -v
npm -v
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
```
Outputs the optimized production bundle into `dist/`.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure

```text
Portfolio/
├── public/
│   ├── vite.svg                           # Custom <VS/> brand favicon
│   ├── Vaishnav_Sreejan_Resume.pdf        # Downloadable 1-page ATS CV PDF
│   ├── certificates/                      # Scanned & verified certificate images (14 files)
│   └── projects/                          # Ripes RISC-V simulation screenshots (3 files)
├── src/
│   ├── data/
│   │   ├── personalInfo.js                # Bio, titles, contact links, education
│   │   ├── profileImage.js                # Inlined profile photo asset
│   │   ├── skills.js                      # Categorized technical stack (7 domains)
│   │   ├── projects.js                    # SQL Migrator, KINO, and Ripes simulation data
│   │   ├── experience.js                  # CodeAlpha, Dinesh IT Systems & Neovent internships
│   │   ├── certifications.js              # 13 verified certifications, awards & competition credentials
│   │   ├── memberships.js                 # ISTE & VBLASE STM memberships
│   │   └── languages.js                   # Malayalam, English, Hindi proficiencies
│   ├── components/
│   │   ├── BackgroundEffects.jsx          # Ambient aurora, matrix grid & desktop cursor spotlight
│   │   ├── SectionDivider.jsx             # Decorative numbered section dividers
│   │   ├── Navbar.jsx                     # Responsive navbar + mobile drawer
│   │   ├── Hero.jsx                       # Hero intro, profile card & CTAs
│   │   ├── HeroTerminal.jsx               # Live interactive developer shell
│   │   ├── About.jsx                      # Academic background, objectives & highlights
│   │   ├── Skills.jsx                     # Filterable technical skill categories
│   │   ├── Projects.jsx                   # Featured projects & Ripes screenshot strip
│   │   ├── ProjectIllustrations.jsx       # Interactive SVG pipeline, mood & cycle diagrams
│   │   ├── ProjectModal.jsx               # Deep-dive project & screenshot viewer modal
│   │   ├── Experience.jsx                 # Internship vertical timeline
│   │   ├── Certifications.jsx             # Filterable certificate & recognition gallery
│   │   ├── CertificateModal.jsx           # Full-size certificate & poster viewer modal
│   │   ├── Memberships.jsx                # ISTE & VBLASE STM cards
│   │   ├── Languages.jsx                  # Language proficiency cards
│   │   ├── Contact.jsx                    # Contact form with email workflow
│   │   ├── CommandPalette.jsx             # Global search palette (Ctrl+K / Cmd+K)
│   │   ├── ResumeModal.jsx                # Printable 1-page ATS CV viewer & PDF download
│   │   └── Footer.jsx                     # Footer links & copyright
│   ├── App.jsx                            # Root layout & modal orchestration
│   ├── main.jsx                           # React DOM entry point
│   └── index.css                          # Tailwind CSS, glassmorphism & @media print rules
├── index.html                             # SEO metadata, viewport config & Google Fonts
├── tailwind.config.js                     # Custom color palette & animations
├── vite.config.js                         # Vite configuration
├── vercel.json                            # Vercel SPA routing & asset cache headers
└── package.json                           # Dependencies & scripts
```

---

## 🌐 Deployment (Vercel)

- **Live URL:** [https://vaishnav-sreejan-portfolio.vercel.app](https://vaishnav-sreejan-portfolio.vercel.app)
- **GitHub Repository:** [https://github.com/VaishnavSreejan/Portfolio-](https://github.com/VaishnavSreejan/Portfolio-)
- **Hosted on:** [Vercel](https://vercel.com) (`Vite` preset, Build Command: `npm run build`, Output Directory: `dist`)

The included [`vercel.json`](vercel.json) configures SPA rewrites and immutable caching for `/assets/*`. Every push to `main` triggers an automatic production build and deployment on Vercel.

---

## 📄 License
Designed and Developed by **Vaishnav Sreejan**. All rights reserved.
