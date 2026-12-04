# My Portfolio v2 — Henry Lee

Personal portfolio and technical demonstration website for **Henry Lee**, built with semantic HTML5, modern CSS3, and vanilla JavaScript. Originally created to showcase Information Technology coursework, certifications, senior capstone work, and web development projects from Vinal Technical High School alongside real-world client sites.

## Overview

The site requires **no build step, bundler, or framework dependencies**—all pages, galleries, interactive modals, and demo projects run directly as static files.

### Key Features

- **Responsive Multi-Section Landing Page** ([`index.html`](index.html))
  - **Hero**: Intro banner with quick-jump actions and direct résumé access.
  - **About Me**: Academic background (Vinal Technical High School → CCSU Computer Science), work experience at Jarvis Products Corporation, and creative/community interests.
  - **Portfolio Demonstration**: Track cards linking to dedicated subpages across I.T., Computer Science, Audio Visual Technologies, Electronics Engineering, and the Senior Project capstone.
  - **Certificates**: 9 verified credentials with metadata and an interactive click-to-zoom lightbox preview.
  - **My Work**: Interactive UI/JavaScript studies and deployed client websites.
  - **Socials & Documents**: Direct email link, PDF documents (Résumé, Cover Letter, Follow-Up Letter), and social profiles.
- **Dedicated Track Subpages**: Shared responsive gallery layout ([`subpage.css`](subpage.css)) with section jump pills, uniform media grids, and click-to-enlarge modal previews.
- **Interactive Navigation & Accessibility**:
  - Top-right navigation drawer ([`navbar.js`](navbar.js)) supporting outside-click dismissal, auto-close on link selection, and `Escape` key handling.
  - Smooth anchor scrolling ([`click-scroll.js`](click-scroll.js)) and scroll-tracked side section dots ([`scroll.js`](scroll.js)).
  - Unified accessible lightbox modal ([`dynamic-cert-preview.js`](dynamic-cert-preview.js)) with captions, keyboard `Escape` support, and focus restoration.

## Project Structure

```text
my-portfolio-v2/
├── index.html                                 # Main portfolio landing page
├── main.css                                   # Core theme, layout, and section styles
├── media-queries.css                          # Tablet and mobile responsive breakpoints
├── navbar.css / navbar.js                     # Navigation drawer and back button
├── modal-image.css / dynamic-cert-preview.js  # Shared certificate & gallery lightbox modal
├── scroll.js / click-scroll.js                # Section progress indicator and smooth scrolling
├── console-message.js                         # Console greeting script
├── subpage.css                                # Shared responsive layout for track subpages
├── images/                                    # Project screenshots and certificate images
├── my-resume/                                 # Résumé, cover letter, and follow-up letter PDFs
├── favicon_io/                                # App icons and web manifest
│
├── network-and-infrastructure-services/       # Hardware, OS, Server Admin, VMs, Support & Security
├── computer-science/                          # Tkinter GUI, multi-language CLI, Web, AI & M365
├── audio-visual-technologies/                 # Photoshop, Illustrator, Digital Art & Blender 3D
├── electronics-engineering-and-fabrication/   # Electronics & fabrication track page
├── senior-project/                            # AI vehicle detection (video & live webcam demos)
│
├── 3d-navbar/                                 # Standalone CSS 3D isometric navbar demo
├── color-changer/                             # Standalone JS background color flipper demo
└── login-form/                                # Standalone floating-label login UI demo
```

## Portfolio Tracks & Projects

### Coursework & Capstone Subpages

| Track | Highlights | Entry Point |
| --- | --- | --- |
| **Network & Infrastructure Services** | Hardware teardown, Windows 10 deployment, Server Admin, Legacy OS, Virtualization, IT Support, Kali Linux Security | [`network-and-infrastructure-services.html`](network-and-infrastructure-services/network-and-infrastructure-services.html) |
| **Computer Science** | Python Tkinter/Turtle GUI, Python/Java/C++ batch CLI, Front-End Grid, JS Lightbox, Highway AI Tracking, Microsoft 365 | [`computer-science.html`](computer-science/computer-science.html) |
| **Audio Visual Technologies** | Photoshop raster effects, Illustrator vector graphics, digital illustration, Blender 3D modeling | [`audio-visual-technologies.html`](audio-visual-technologies/audio-visual-technologies.html) |
| **Electronics Engineering & Fabrication** | Coursework placeholder ready for upcoming lab documentation | [`electronics-engineering-and-fabrication.html`](electronics-engineering-and-fabrication/electronics-engineering-and-fabrication.html) |
| **Senior Project** | Computer-vision vehicle classification (cars & semi-trucks) on video and webcam feeds | [`senior-project.html`](senior-project/senior-project.html) |

### Featured Web Projects

- **3D Isometric Navbar** — Skewed CSS 3D navigation menu ([`3d-navbar/3d-navbar.html`](3d-navbar/3d-navbar.html))
- **Color Flipper** — Interactive vanilla JS color generator ([`color-changer/color-changer.html`](color-changer/color-changer.html))
- **Floating Label Login Form** — Dark-themed animated login UI ([`login-form/login-form.html`](login-form/login-form.html))
- **The Ivoryton Studio** — Client photography website ([theivorytonstudio.com](https://theivorytonstudio.com/))
- **CT Home Explorer** — Real estate showcase website ([cthomeexplorer.com](https://cthomeexplorer.com/))

## Certificates Showcased

- **TestOut**: PC Pro Certification (Apr 2023), IT Fundamentals Pro (May 2022)
- **Microsoft**: Microsoft Office Specialist – Associate, Microsoft 365 Apps (Oct 2023)
- **Codecademy**: Learn HTML Course (Jan 2024), Learn CSS Course (Apr 2022)
- **Adobe Certified Professional**: Visual Design Using Photoshop (Apr 2023), Graphic Design & Illustration Using Illustrator (May 2023)
- **Google / Coursera**: Automating Real-World Tasks with Python (Mar 2025), Google Project Management (Feb 2025)

## Tech Stack

- **Markup & Styling**: HTML5, CSS3 (Custom Properties, Flexbox, CSS Grid, Backdrop Filters)
- **Scripting**: Vanilla JavaScript (ES6+)
- **Typography & Icons**: Google Fonts (`Prompt`), Font Awesome
- **Hosting Ready**: Pure static assets compatible with GitHub Pages or any static web server

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/hlee100/My-Portfolio-v2.git
   cd My-Portfolio-v2
   ```
2. Start a local static server from the project root:
   - **VS Code Live Server**: Configured for port `5501` in [`.vscode/settings.json`](.vscode/settings.json).
   - **Python**:
     ```bash
     python -m http.server 5501
     ```
   - **Node.js**:
     ```bash
     npx serve -l 5501
     ```
3. Open `http://localhost:5501` in your browser.

## Contact

- **Email**: [henrylee1606@gmail.com](mailto:henrylee1606@gmail.com)
- **GitHub**: [@hlee100](https://github.com/hlee100)
- **LinkedIn**: [linkedin.com/in/hlee100](https://www.linkedin.com/in/hlee100/)
- **Twitter**: [@Hypers100](https://twitter.com/Hypers100)
- **Instagram**: [@henrym.lee](https://www.instagram.com/henrym.lee/)

## License

This project is licensed under the **MIT License** — see the [`LICENSE`](LICENSE) file for details.
