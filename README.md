# Shahul Hussain — Personal Portfolio

A React + Vite + Tailwind CSS portfolio for **Shahul Hussain** (`Aspiring AI/ML Engineer | Generative AI Developer`), built from a Google Stitch dark editorial design with selective Liquid Glass surfaces and an interactive 3D particle portrait.

**Live Portfolio:** https://portfolio-project-lemon-chi.vercel.app  
**GitHub Repository:** https://github.com/brcew/portfolio-project  
**Deployed on:** Vercel (auto-deploys on push to `main`)

## Live Project Demos

- **Kubernetes Pod Failure Prediction:** https://pod-failure-prediction-1.onrender.com/
- **AI Intrusion Response System:** https://huggingface.co/spaces/brcew/AI-Intrusion-Response-System

## Project Structure

```text
portfolio-project/
├── public/
│   └── assets/
│       ├── resume.pdf                  # Public resume file (/assets/resume.pdf)
│       ├── k8s-pod-failure.jpg         # Project 1 visual
│       ├── ai-intrusion-response.jpg   # Project 2 visual
│       ├── fake-news-detection.jpg     # Project 3 visual
│       └── student-marks-predictor.png # Project 4 visual
├── src/
│   ├── components/
│   │   ├── Header.jsx                  # Sticky editorial header, IST clock, mobile drawer
│   │   ├── ParticlePortrait.jsx        # Interactive 3D particle face portrait canvas
│   │   ├── Hero.jsx                    # Section 01: Hero
│   │   ├── About.jsx                   # Section 02: About Me & Education
│   │   ├── Projects.jsx                # Section 03: Selected Work
│   │   ├── TechStack.jsx               # Section 04: Tech Stack
│   │   ├── Journey.jsx                 # Section 05: My Journey
│   │   ├── Exploring.jsx               # Section 06: What's Next?
│   │   ├── ContactFooter.jsx           # Section 07: Contact & Footer
│   │   └── FloatingBackToTop.jsx       # Floating Liquid Glass back-to-top pill
│   ├── config/
│   │   └── personalInfo.js             # Editable personal info, links, projects & content
│   ├── hooks/
│   │   └── useReveal.js                # IntersectionObserver scroll-reveal hook
│   ├── App.jsx
│   ├── index.css                       # Stitch Tailwind v4 theme tokens & Liquid Glass utilities
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Local Development

```bash
cd portfolio-project
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Production Build

```bash
cd portfolio-project
npm run build
npm run preview
```

The production bundle is generated in `portfolio-project/dist/`.

## Editing Personal Information & Project Links

All personal details, education info, contact links, project metadata, tech stack, journey, and exploring items live in:

- [src/config/personalInfo.js](src/config/personalInfo.js)

You can update your email, GitHub/LinkedIn URLs, project repository/demo URLs, or bio there without touching any component markup.

## Replacing Your Resume (`resume.pdf`) & Redeploying

The **Download Resume** buttons in the Hero and Contact sections point to the fixed public path:

```text
/assets/resume.pdf
```

To update your resume without modifying any website code:

1. Replace the file at:
   `portfolio-project/public/assets/resume.pdf`
   with your new PDF (keep the exact filename `resume.pdf`).
2. Verify locally:
   ```bash
   npm run build
   npm run preview
   ```
   and click **Download Resume** to confirm the new PDF downloads.
3. Redeploy the updated `dist/` folder (or push to your Git repository if using Vercel, Netlify, or GitHub Pages):
   - **Vercel / Netlify (Git-connected):** `git add public/assets/resume.pdf && git commit -m "Update resume" && git push`
   - **Static hosting / manual upload:** Run `npm run build` and upload the contents of `portfolio-project/dist/`.
