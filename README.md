# Riski Mardianto - Personal Portfolio Website

A modern, high-performance developer portfolio built with React 19, Vite, and Tailwind CSS. Designed to showcase full-stack web applications, AI engineering systems, agentic automation pipelines, and enterprise cybersecurity credentials.

---

## Overview

This portfolio presents software projects, professional experience, education, and certifications against an animated star field.

---

## Key Features

- **Asset loading** keeps the page inactive until images have decoded, the local fonts and styles are ready, certificates and music have downloaded, the audio metadata is readable, and interactive modules have loaded. A failed request stops the loader. Visitors can reload the page after a failure or after 12 seconds on a slow connection.
- **Featured Projects** pairs a large poster with a project summary and technology list. Choose a thumbnail, swipe the poster or use the desktop arrow buttons. With the gallery focused, use the left and right arrow keys to switch projects. Select the poster to open the full details.
- **About Me** opens three independent dialogs. Experience shows a career timeline, Specialties groups skills by topic, and Education pairs a graduation photo with degree details, coursework and a thesis link.
- **Background music** starts when the loader closes if the browser permits playback. Otherwise, the player retries on the first click, tap or keypress. Use the speaker button in the header to play or pause.
- **Contact** provides direct email and profile links and local times across Indonesia. The map marks [Purworejo Regency](https://id.wikipedia.org/wiki/Kabupaten_Purworejo) in Central Java using simplified [Natural Earth outlines](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/) stored locally.
- **Section navigation** snaps one section at a time and keeps tall content readable on small screens. GooeyNav highlights the current section and provides a static highlight for mobile menus, browsers without WebGL 2, and reduced-motion settings.
- **Infinite Tech Stack Marquee**: Continuous ticker highlighting proficiency across Next.js, TypeScript, Golang, Python, LangChain, PostgreSQL, Prisma, n8n, and more.
- **Responsive Dark Mode Design**: Tailored for mobile, tablet, and desktop viewports with deep slate gradients, radial particle backdrops, and animated border beams.

---

## Featured Projects

1. **PO Pending — Procurement Simulator**
   - Built with React, TypeScript, Phaser, Go, and PostgreSQL.
   - Players manage purchase requests, compare supplier quotes, and build a career in a pixel art office.

2. **BelanjaTech**
   - *Stack*: Next.js, PostgreSQL, Prisma ORM, Blockchain, ML-DSA Cryptography
   - *Description*: E-commerce platform integrating post-quantum ML-DSA digital signatures and a decentralized blockchain audit trail to guarantee non-repudiation and tamper-proof logistics tracking.

3. **KP-OWL (PT. Krakatau Posco)**
   - *Stack*: PHP, Blade, MySQL, Enterprise Architecture
   - *Description*: Corporate Learning Management System (LMS) deployed to manage employee training workflows, track onboarding metrics, and visualize completion analytics.

4. **ElevateHR**
   - *Stack*: Next.js, TypeScript, PostgreSQL, Prisma ORM
   - *Description*: Enterprise-grade Human Resource and payroll management system engineered to process sensitive personnel data, attendance tracking, and internal payroll disbursements.

5. **Dokar Platform**
   - *Stack*: Flutter, Dart, REST API, MySQL
   - *Description*: Full-stack mobile and web platform developed for administrative personnel records, document management, and public service reporting.

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19, Vite 7 |
| **Styling & Design** | Tailwind CSS 3, Styled Components, PostCSS |
| **Animations & Motion** | Framer Motion 12, CSS3 Keyframes |
| **Icons & Typography** | React Icons (FontAwesome, SimpleIcons, Remix), Plus Jakarta Sans |
| **Audio & Media** | HTML5 Audio API, Custom Styled Controls |
| **Tooling & Code Quality** | ESLint 9, Vite HMR |

---

## Certifications

Add entries to `src/data/certifications.js` in display order. Give each entry a unique `id`, a `title`, a `category`, a short `description` and an array of `skills`. The section derives its category counts and pages from the list, with six entries per page. Choose a row to preview the certificate on desktop or open its details on mobile.

Optional fields include `issuer`, `issued`, `expires`, `credentialId` and an HTTPS `verifyUrl` from the issuer. Enter dates as you want them displayed. Use only information intended for public display.

Import the original certificate as `image` and optionally add a smaller `thumbnail` or a separate `courseDetails` image to the same entry. The loader prepares each image once. The dialog lets visitors open the original file. An entry without an image uses an illustrated emblem.

For PDF certificates, import the original as `pdf` and a rendered first page as `image`. Set `orientation: "portrait"` for a vertical page. The loader downloads both files and checks the PDF header. The gallery opens the original PDF on request. To generate the preview with Poppler, run `pdftoppm -f 1 -l 1 -singlefile -scale-to 1440 -png input.pdf preview` in the asset folder.

## Project Structure

```text
Portfolio-Website/
├── public/
├── src/
│   ├── assets/                # Optimized project screenshots, logos, audio, portraits
│   │   ├── Dokar/             # Dokar platform screenshots
│   │   ├── belanjatech.png    # BelanjaTech panorama screenshot
│   │   ├── elevatehr-cover.webp # ElevateHR assistant answering a leave balance question
│   │   ├── kpowl-cover.webp   # OWL Learning Hub cover for PT Krakatau Posco
│   │   ├── popending.webp     # PO Pending pixel art poster
│   │   ├── profile.jpg        # Profile photo
│   │   ├── wisuda.jpg         # Academic modal portrait
│   │   └── music.mp3          # Background soundtrack
│   ├── components/            # Reusable UI components
│   │   ├── AboutCard.jsx      # Interactive summary cards for about section
│   │   ├── AboutModal.jsx     # Shared native dialog behavior
│   │   ├── ExperienceDialog.jsx # Career timeline
│   │   ├── SpecialtiesDialog.jsx # Expandable skill groups
│   │   ├── EducationDialog.jsx # Graduation photo, thesis and coursework
│   │   ├── BackToTop.jsx      # Floating scroll-to-top circular button
│   │   ├── BorderBeam.jsx     # Animated gradient border highlight
│   │   ├── Button.jsx         # Custom interactive action button
│   │   ├── Certifications.jsx # Filtered list, selected credential and preview dialog
│   │   ├── Contact.jsx        # Contact links, email and work preferences
│   │   ├── LocationDisplay.jsx # Indonesia map, Purworejo marker and local clocks
│   │   ├── FeaturedProjects.jsx # Responsive project gallery and detail dialog
│   │   ├── InfiniteMarquee.jsx# Tech stack ticker component
│   │   ├── Loader.jsx         # Astronaut entrance loader animation
│   │   ├── MusicPlayer.jsx    # Background audio and header control
│   │   ├── GooeyNav.jsx       # Responsive section links and active indicator
│   │   ├── NavTabs.jsx        # Section selection and scroll tracking
│   │   ├── Pattern.jsx        # Starry night background canvas
│   │   ├── ResumeButton.jsx   # 'Download CV' action button
│   │   ├── ScanText.jsx       # Glowing text beam scan effect
│   │   └── TypewriterText.jsx # Dynamic cycling typewriter hero text
│   ├── App.jsx                # Core application layout, section anchors, preloader logic
│   ├── index.css              # Global styles and Tailwind directives
│   └── main.jsx               # Application DOM entry point
├── index.html                 # HTML shell and metadata
├── package.json               # Dependencies and build scripts
├── tailwind.config.js         # Tailwind theme customizations
└── vite.config.js             # Vite build configuration
```

---

## Getting Started

### Prerequisites

Ensure you have Node.js (version 18 or later) installed on your system.

```bash
node -v
npm -v
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/risktbh/Portfolio-Website.git
   cd Portfolio-Website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the local development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

The application will run locally at `http://localhost:5173`.

### Production Build

To build the project for production deployment:

```bash
npm run build
```

This compiles optimized assets, minifies JavaScript and CSS bundles, and outputs them to the `dist/` directory.

### Check the loader

Run `npm run test:loader` with Google Chrome installed. The tests build the site, compare network activity at loader completion with the files in `dist/`, and simulate delayed and failed requests. The checks cover files served by the portfolio. External destinations such as the CV, issuer verification pages and live chat requests are opened only on user interaction.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

---

## Contact & Connect

- **Developer**: Riski Mardianto
- **Email**: [mardiantoriski5@gmail.com](mailto:mardiantoriski5@gmail.com)
- **LinkedIn**: [linkedin.com/in/riski-m](https://www.linkedin.com/in/riski-m)
- **GitHub**: [github.com/risktbh](https://github.com/risktbh)
- **WhatsApp**: [+62 815-7577-4233](https://wa.me/+6281575774233)
