# RootX — Website

Modern cybersecurity company website built with **React 18** + **plain CSS**.

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | React 18 (Create React App)       |
| Language    | JavaScript (JSX)                  |
| Styling     | Plain CSS with CSS custom properties |
| Fonts       | Plus Jakarta Sans + Inter (Google Fonts) |
| Icons       | Emoji + Unicode                   |
| Animations  | Pure CSS keyframes + React state  |
| Build tool  | react-scripts (Webpack + Babel)   |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm start

# 3. Build for production
npm run build
```

## Project Structure

```
src/
├── App.jsx                  # Root — imports all sections in order
├── index.js                 # React entry point
├── components/
│   ├── Navbar.jsx           # Fixed nav with scroll-aware bg + mobile menu
│   ├── Hero.jsx             # Full-screen hero with stats
│   ├── Ticker.jsx           # Infinite scrolling service marquee
│   ├── Services.jsx         # 9-card services grid
│   ├── HowItWorks.jsx       # Interactive 5-step process + terminal
│   ├── Team.jsx             # Team cards with hover effects
│   ├── GetQuote.jsx         # Contact form with validation + success state
│   ├── FAQ.jsx              # Accordion FAQ
│   ├── CTA.jsx              # Final call-to-action section
│   └── Footer.jsx           # Footer with logo, links, socials
└── styles/
    ├── globals.css          # CSS variables, reset, shared buttons, animations
    ├── Navbar.css           # Navbar styles
    ├── Hero.css             # Hero styles
    ├── sections.css         # Ticker, Services, Steps, Team, FAQ, CTA, Footer
    └── GetQuote.css         # Quote form styles
```

## Color System

| Variable        | Value       | Usage                        |
|-----------------|-------------|------------------------------|
| `--amber`       | `#E8A020`   | Brand accent (buttons, links)|
| `--amber2`      | `#FFB830`   | Hover state                  |
| `--amber-dim`   | rgba 8%     | Backgrounds, glows           |
| `--bg`          | `#050A0F`   | Page background              |
| `--bg2`         | `#090F18`   | Section alternates           |
| `--surface`     | `#111B2B`   | Cards, panels                |
| `--text`        | `#E8F0F8`   | Primary text                 |
| `--text2`       | `#8BA3C0`   | Secondary text               |
| Terminal green  | `#00C88C`   | Terminal only (intentional)  |

## Changing Fonts

1. Update the Google Fonts `<link>` in `public/index.html`
2. Update `--font-head` and `--font-body` in `src/styles/globals.css`

## Deploying to Netlify (Recommended)

```bash
npm run build
# Drag the /build folder to https://app.netlify.com/drop
```

Or connect your GitHub repo to Netlify for auto-deploys on every push.

## Contact Info (Update in components)

- Email: `info@therootx.com`
- Phone: `+91 80723 31337`
- Location: Chennai, India
- Instagram: `https://www.instagram.com/rootx.services`
- LinkedIn: `https://www.linkedin.com/company/rootx-services/`
