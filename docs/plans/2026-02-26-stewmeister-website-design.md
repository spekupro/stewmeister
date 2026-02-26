# Stewmeister OU Website Design

## Overview

A single-page static website for Stewmeister OU, a freelance development company. Built with plain HTML/CSS and minimal JS, hosted on GitHub Pages with a custom domain.

## File Structure

```
stewmeister.com/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
├── CNAME
├── POST-LAUNCH-CHECKLIST.txt
└── README.md
```

## Page Sections (top to bottom)

### Navigation (sticky)
- Logo/company name left, section links right
- Hamburger menu on mobile
- Semi-transparent dark background

### Hero
- Large headline (e.g. "Building software that works")
- Subtitle about Stewmeister OU
- CTA button scrolling to Contact section

### About
- Brief paragraph about the developer and company
- Background, approach, values

### Services
- 3-4 cards in a responsive grid
- Each: icon, title, short description
- Placeholders: Web Development, API Development, Mobile Apps, Consulting

### Portfolio
- 2-3 project cards in a responsive grid
- Each: screenshot/placeholder, project name, description, tech stack tags
- Optional links to live projects or repos

### Contact
- Email address
- Social links (LinkedIn, GitHub)
- Company details (Stewmeister OU)

### Footer
- Copyright line
- Social links repeated

## Visual Design

### Colors
- Background: `#0a0a0a` (near-black)
- Card backgrounds: `#1a1a1a`
- Accent: `#00d4aa` (teal/cyan)
- Heading text: `#f0f0f0`
- Body text: `#a0a0a0`

### Typography
- Clean sans-serif from Google Fonts (Inter or Outfit)
- Large bold headings, lighter body text

### Layout
- Max content width ~1100px, centered
- Generous section padding
- CSS Grid for cards
- Fully responsive, single column on mobile

### Interactions
- Smooth scroll on nav link clicks
- Hover effects on cards and buttons (glow/lift)
- No heavy animations

## Hosting & Deployment

- **Host:** GitHub Pages (free)
- **Domain:** Custom domain (e.g. stewmeister.com), ~$10-15/year
- **DNS:** A records to GitHub IPs + CNAME for www
- **HTTPS:** Free via GitHub, enforce in settings
- **Workflow:** Edit locally, git push, site updates in ~30s

## Deliverables

- `index.html` - complete single-page site with all sections
- `css/style.css` - dark theme, responsive layout
- `js/main.js` - smooth scroll, mobile nav toggle
- `CNAME` - custom domain config file
- `POST-LAUNCH-CHECKLIST.txt` - manual steps for domain, DNS, GitHub Pages setup
