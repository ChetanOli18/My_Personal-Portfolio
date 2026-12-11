# Chet Bahadur Oli — Personal Portfolio

Personal developer portfolio website for **Chet Bahadur Oli**, a Bachelor of Computer Applications (BCA) graduate from Tribhuvan University, Nepal.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React + custom vector social icons
- **Linting:** Oxlint

## Sections & Features

- **Hero:** Split-layout introduction with portrait framing, CV download (`public/Chet-Bahadur-Oli-CV.pdf`), and social links.
- **About Me:** Academic background, practical project overview, manual QA experience at Sisnotech Pvt. Ltd., and networking/FTTH interests.
- **Technical Skills:** Grouped cards covering Programming, Web Development, Mobile Development, Databases, Software Testing, Development Tools, Design, and Basic Computer skills.
- **Featured Projects:** Showcases *DocVault*, *News Website with CMS*, and *House Rental Management System* with screenshots and an accessible Project Detail Modal.
- **Experience & Education:** Vertical timeline separating Work Experience and Tribhuvan University BCA Education.
- **Areas of Interest & Languages:** Highlighted technical domains and spoken languages (Nepali, English – Intermediate, Hindi).
- **Contact:** Direct email/phone/social links and a client-side validated contact form that drafts an email via `mailto:`.

## Project Structure

```text
├── public/
│   ├── Chet-Bahadur-Oli-CV.pdf
│   ├── favicon.svg
│   └── images/               # Profile photo and project screenshots
└── src/
    ├── components/
    │   ├── layout/           # Navbar, Footer
    │   ├── projects/         # ProjectCard, ProjectThumbnail, ProjectDetailModal
    │   ├── sections/         # Hero, About, Skills, Projects, Education, Interests, Contact
    │   └── ui/               # Reusable Button, Card, Badge, SectionHeading, MotionPrimitives
    ├── data/
    │   └── portfolio.ts      # Centralized portfolio content & links
    ├── types/
    │   └── portfolio.ts      # TypeScript interfaces
    └── utils/
        └── url.ts            # URL validation helper
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## Contact

- **Email:** [coli37245@gmail.com](mailto:coli37245@gmail.com)
- **GitHub:** [github.com/ChetanOli18](https://github.com/ChetanOli18)
- **Facebook:** [facebook.com/Chetbdr.oli18](https://www.facebook.com/Chetbdr.oli18)
- **TikTok:** [@chetan__wolee18](https://www.tiktok.com/@chetan__wolee18?lang=en)
