# Stewmeister OU Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a single-page static website for Stewmeister OU with dark modern styling, hosted on GitHub Pages.

**Architecture:** Plain HTML/CSS/JS with no frameworks or build tools. One HTML file with semantic sections, one CSS file for all styling, one small JS file for interactivity. Fully responsive.

**Tech Stack:** HTML5, CSS3 (Grid, Flexbox, custom properties), vanilla JavaScript, Google Fonts (Inter)

---

### Task 1: HTML Structure - Navigation and Hero

**Files:**
- Create: `index.html`

**Step 1: Create the HTML file with head, nav, and hero section**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Stewmeister OÜ - Freelance software development. Web apps, APIs, mobile, and consulting.">
    <title>Stewmeister OÜ | Freelance Software Development</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <nav class="navbar" id="navbar">
        <div class="nav-container">
            <a href="#" class="nav-logo">Stewmeister<span class="accent">.</span></a>
            <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation">
                <span class="hamburger"></span>
            </button>
            <ul class="nav-links" id="nav-links">
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#contact" class="nav-cta">Get in Touch</a></li>
            </ul>
        </div>
    </nav>

    <section class="hero" id="hero">
        <div class="container">
            <h1>Building software<br><span class="accent">that works.</span></h1>
            <p class="hero-subtitle">Stewmeister OÜ — freelance development for web, mobile, and everything in between.</p>
            <a href="#contact" class="btn btn-primary">Get in Touch</a>
        </div>
    </section>
</body>
</html>
```

**Step 2: Verify the file was created**

Run: `open index.html` in a browser or check it exists with `ls index.html`

**Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add HTML skeleton with nav and hero section"
```

---

### Task 2: HTML Structure - About, Services, Portfolio, Contact, Footer

**Files:**
- Modify: `index.html` (add sections before `</body>`)

**Step 1: Add the About section after the hero**

Insert after the `</section>` closing tag of the hero:

```html
    <section class="about" id="about">
        <div class="container">
            <h2 class="section-title">About</h2>
            <div class="about-content">
                <p>I'm a freelance software developer running <strong>Stewmeister OÜ</strong>, an Estonian-registered company focused on delivering clean, reliable software solutions.</p>
                <p>With experience across the full stack, I help startups and businesses build products that solve real problems. I value clear communication, simple architecture, and shipping code that stands the test of time.</p>
            </div>
        </div>
    </section>
```

**Step 2: Add the Services section**

```html
    <section class="services" id="services">
        <div class="container">
            <h2 class="section-title">Services</h2>
            <div class="services-grid">
                <div class="service-card">
                    <div class="service-icon">&#60;/&#62;</div>
                    <h3>Web Development</h3>
                    <p>Full-stack web applications built with modern frameworks. From landing pages to complex platforms.</p>
                </div>
                <div class="service-card">
                    <div class="service-icon">&#123;&#125;</div>
                    <h3>API Development</h3>
                    <p>RESTful and GraphQL APIs designed for performance and scalability. Clean documentation included.</p>
                </div>
                <div class="service-card">
                    <div class="service-icon">&#9723;</div>
                    <h3>Mobile Apps</h3>
                    <p>Cross-platform mobile applications that feel native. iOS and Android from a single codebase.</p>
                </div>
                <div class="service-card">
                    <div class="service-icon">&#9881;</div>
                    <h3>Consulting</h3>
                    <p>Technical architecture reviews, code audits, and strategic advice to help your team build better.</p>
                </div>
            </div>
        </div>
    </section>
```

**Step 3: Add the Portfolio section**

```html
    <section class="portfolio" id="portfolio">
        <div class="container">
            <h2 class="section-title">Portfolio</h2>
            <div class="portfolio-grid">
                <div class="portfolio-card">
                    <div class="portfolio-image placeholder-img">Project 1</div>
                    <div class="portfolio-info">
                        <h3>E-Commerce Platform</h3>
                        <p>A full-stack e-commerce solution with real-time inventory management and payment processing.</p>
                        <div class="tech-tags">
                            <span class="tag">React</span>
                            <span class="tag">Node.js</span>
                            <span class="tag">PostgreSQL</span>
                        </div>
                    </div>
                </div>
                <div class="portfolio-card">
                    <div class="portfolio-image placeholder-img">Project 2</div>
                    <div class="portfolio-info">
                        <h3>Analytics Dashboard</h3>
                        <p>Real-time data visualization dashboard for monitoring key business metrics and KPIs.</p>
                        <div class="tech-tags">
                            <span class="tag">Vue.js</span>
                            <span class="tag">Python</span>
                            <span class="tag">D3.js</span>
                        </div>
                    </div>
                </div>
                <div class="portfolio-card">
                    <div class="portfolio-image placeholder-img">Project 3</div>
                    <div class="portfolio-info">
                        <h3>Mobile Fitness App</h3>
                        <p>Cross-platform fitness tracking app with workout planning and progress analytics.</p>
                        <div class="tech-tags">
                            <span class="tag">React Native</span>
                            <span class="tag">Firebase</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
```

**Step 4: Add the Contact section and Footer**

```html
    <section class="contact" id="contact">
        <div class="container">
            <h2 class="section-title">Get in Touch</h2>
            <p class="contact-subtitle">Have a project in mind? Let's talk about how I can help.</p>
            <div class="contact-info">
                <a href="mailto:hello@stewmeister.com" class="contact-link">
                    <span class="contact-icon">&#9993;</span>
                    hello@stewmeister.com
                </a>
                <a href="https://github.com/" target="_blank" rel="noopener" class="contact-link">
                    <span class="contact-icon">&#128736;</span>
                    GitHub
                </a>
                <a href="https://linkedin.com/" target="_blank" rel="noopener" class="contact-link">
                    <span class="contact-icon">&#128101;</span>
                    LinkedIn
                </a>
            </div>
            <p class="company-details">Stewmeister OÜ — Estonia</p>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 Stewmeister OÜ. All rights reserved.</p>
        </div>
    </footer>

    <script src="js/main.js"></script>
```

**Step 5: Commit**

```bash
git add index.html
git commit -m "feat: add about, services, portfolio, contact, and footer sections"
```

---

### Task 3: CSS - Base Styles, Variables, and Navigation

**Files:**
- Create: `css/style.css`

**Step 1: Create the CSS file with reset, variables, and base styles**

```css
/* ===== CSS Reset & Variables ===== */
*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --bg-primary: #0a0a0a;
    --bg-secondary: #1a1a1a;
    --bg-tertiary: #252525;
    --accent: #00d4aa;
    --accent-hover: #00f0c0;
    --text-primary: #f0f0f0;
    --text-secondary: #a0a0a0;
    --text-muted: #666;
    --max-width: 1100px;
    --section-padding: 6rem 2rem;
    --border-radius: 8px;
    --transition: 0.3s ease;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Inter', sans-serif;
    background-color: var(--bg-primary);
    color: var(--text-secondary);
    line-height: 1.7;
    overflow-x: hidden;
}

.container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 1.5rem;
}

.accent {
    color: var(--accent);
}

.section-title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 3rem;
    text-align: center;
}
```

**Step 2: Add navigation styles**

```css
/* ===== Navigation ===== */
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: rgba(10, 10, 10, 0.85);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    transition: background var(--transition);
}

.nav-container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 1rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-logo {
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--text-primary);
    text-decoration: none;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
    align-items: center;
}

.nav-links a {
    color: var(--text-secondary);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color var(--transition);
}

.nav-links a:hover {
    color: var(--accent);
}

.nav-cta {
    background: var(--accent);
    color: var(--bg-primary) !important;
    padding: 0.5rem 1.2rem;
    border-radius: var(--border-radius);
    font-weight: 600 !important;
}

.nav-cta:hover {
    background: var(--accent-hover) !important;
}

.nav-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
}

.hamburger,
.hamburger::before,
.hamburger::after {
    display: block;
    width: 24px;
    height: 2px;
    background: var(--text-primary);
    transition: var(--transition);
}

.hamburger {
    position: relative;
}

.hamburger::before,
.hamburger::after {
    content: '';
    position: absolute;
    left: 0;
}

.hamburger::before { top: -7px; }
.hamburger::after { top: 7px; }

.nav-toggle.active .hamburger { background: transparent; }
.nav-toggle.active .hamburger::before { transform: rotate(45deg); top: 0; }
.nav-toggle.active .hamburger::after { transform: rotate(-45deg); top: 0; }
```

**Step 3: Commit**

```bash
git add css/style.css
git commit -m "feat: add base CSS with variables and navigation styles"
```

---

### Task 4: CSS - Hero, About, Services Sections

**Files:**
- Modify: `css/style.css`

**Step 1: Add hero section styles**

```css
/* ===== Hero ===== */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding: var(--section-padding);
    padding-top: 8rem;
}

.hero h1 {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 800;
    color: var(--text-primary);
    line-height: 1.1;
    margin-bottom: 1.5rem;
}

.hero-subtitle {
    font-size: 1.2rem;
    color: var(--text-secondary);
    max-width: 550px;
    margin-bottom: 2.5rem;
}

.btn {
    display: inline-block;
    text-decoration: none;
    font-weight: 600;
    font-size: 1rem;
    border-radius: var(--border-radius);
    transition: all var(--transition);
    cursor: pointer;
}

.btn-primary {
    background: var(--accent);
    color: var(--bg-primary);
    padding: 0.9rem 2rem;
}

.btn-primary:hover {
    background: var(--accent-hover);
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(0, 212, 170, 0.3);
}
```

**Step 2: Add about section styles**

```css
/* ===== About ===== */
.about {
    padding: var(--section-padding);
}

.about-content {
    max-width: 700px;
    margin: 0 auto;
    text-align: center;
}

.about-content p {
    margin-bottom: 1.2rem;
    font-size: 1.05rem;
}

.about-content strong {
    color: var(--text-primary);
}
```

**Step 3: Add services section styles**

```css
/* ===== Services ===== */
.services {
    padding: var(--section-padding);
    background: var(--bg-secondary);
}

.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
}

.service-card {
    background: var(--bg-tertiary);
    padding: 2rem;
    border-radius: var(--border-radius);
    border: 1px solid rgba(255, 255, 255, 0.05);
    transition: all var(--transition);
}

.service-card:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
    box-shadow: 0 8px 30px rgba(0, 212, 170, 0.1);
}

.service-icon {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: var(--accent);
}

.service-card h3 {
    color: var(--text-primary);
    font-size: 1.15rem;
    margin-bottom: 0.8rem;
}

.service-card p {
    font-size: 0.95rem;
    line-height: 1.6;
}
```

**Step 4: Commit**

```bash
git add css/style.css
git commit -m "feat: add hero, about, and services section styles"
```

---

### Task 5: CSS - Portfolio, Contact, Footer, and Responsive

**Files:**
- Modify: `css/style.css`

**Step 1: Add portfolio section styles**

```css
/* ===== Portfolio ===== */
.portfolio {
    padding: var(--section-padding);
}

.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
}

.portfolio-card {
    background: var(--bg-secondary);
    border-radius: var(--border-radius);
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.05);
    transition: all var(--transition);
}

.portfolio-card:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
    box-shadow: 0 8px 30px rgba(0, 212, 170, 0.1);
}

.portfolio-image {
    height: 200px;
    background: var(--bg-tertiary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-muted);
    font-size: 1.1rem;
}

.portfolio-info {
    padding: 1.5rem;
}

.portfolio-info h3 {
    color: var(--text-primary);
    font-size: 1.15rem;
    margin-bottom: 0.6rem;
}

.portfolio-info p {
    font-size: 0.95rem;
    margin-bottom: 1rem;
    line-height: 1.6;
}

.tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.tag {
    background: rgba(0, 212, 170, 0.1);
    color: var(--accent);
    padding: 0.25rem 0.7rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 500;
}
```

**Step 2: Add contact and footer styles**

```css
/* ===== Contact ===== */
.contact {
    padding: var(--section-padding);
    background: var(--bg-secondary);
    text-align: center;
}

.contact-subtitle {
    font-size: 1.1rem;
    margin-bottom: 2.5rem;
}

.contact-info {
    display: flex;
    justify-content: center;
    gap: 2.5rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
}

.contact-link {
    color: var(--text-secondary);
    text-decoration: none;
    font-size: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: color var(--transition);
}

.contact-link:hover {
    color: var(--accent);
}

.contact-icon {
    font-size: 1.3rem;
}

.company-details {
    color: var(--text-muted);
    font-size: 0.9rem;
    margin-top: 1rem;
}

/* ===== Footer ===== */
.footer {
    padding: 1.5rem 2rem;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.footer p {
    color: var(--text-muted);
    font-size: 0.85rem;
}
```

**Step 3: Add responsive styles**

```css
/* ===== Responsive ===== */
@media (max-width: 768px) {
    .nav-toggle {
        display: block;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(10, 10, 10, 0.95);
        flex-direction: column;
        padding: 1.5rem;
        gap: 1rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .nav-links.active {
        display: flex;
    }

    .hero h1 {
        font-size: 2.2rem;
    }

    .hero-subtitle {
        font-size: 1rem;
    }

    .services-grid {
        grid-template-columns: 1fr;
    }

    .portfolio-grid {
        grid-template-columns: 1fr;
    }

    .contact-info {
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }

    :root {
        --section-padding: 4rem 1.5rem;
    }
}
```

**Step 4: Commit**

```bash
git add css/style.css
git commit -m "feat: add portfolio, contact, footer styles and responsive layout"
```

---

### Task 6: JavaScript - Smooth Scroll and Mobile Nav

**Files:**
- Create: `js/main.js`

**Step 1: Create the JavaScript file**

```javascript
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    // Mobile nav toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Navbar background on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.85)';
        }
    });
});
```

**Step 2: Verify it loads by opening index.html and testing nav toggle on mobile viewport**

**Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: add mobile nav toggle and scroll behavior"
```

---

### Task 7: CNAME and Post-Launch Checklist

**Files:**
- Create: `CNAME`
- Create: `POST-LAUNCH-CHECKLIST.txt`

**Step 1: Create the CNAME file**

```
stewmeister.com
```

**Step 2: Create the post-launch checklist**

```text
=====================================================
  STEWMEISTER OU WEBSITE - POST-LAUNCH CHECKLIST
=====================================================

Follow these steps IN ORDER after the website code is ready.


STEP 1: PUSH CODE TO GITHUB
-----------------------------
1. Create a new repository on GitHub (e.g. "stewmeister-website")
   - Go to https://github.com/new
   - Name it whatever you like (e.g. "stewmeister-website")
   - Set to Public (required for free GitHub Pages)
   - Do NOT initialize with README (you already have files)

2. Push your local code to GitHub:
   git remote add origin https://github.com/YOUR_USERNAME/stewmeister-website.git
   git branch -M main
   git push -u origin main


STEP 2: ENABLE GITHUB PAGES
-----------------------------
1. Go to your repo on GitHub
2. Click Settings > Pages (in the left sidebar)
3. Under "Source", select "Deploy from a branch"
4. Set Branch to "main" and folder to "/ (root)"
5. Click Save
6. Wait 1-2 minutes, your site will be live at:
   https://YOUR_USERNAME.github.io/stewmeister-website/


STEP 3: BUY A DOMAIN
-----------------------------
Recommended registrars (pick one):
  - Namecheap:  https://www.namecheap.com
  - Cloudflare: https://www.cloudflare.com/products/registrar/
  - Porkbun:    https://porkbun.com

1. Search for your desired domain (e.g. stewmeister.com)
2. Purchase it (~$10-15/year for .com)
3. Note: DNS changes can take up to 24-48 hours to propagate


STEP 4: CONFIGURE DNS
-----------------------------
In your domain registrar's DNS settings, add these records:

  Type    Name    Value
  ----    ----    -----
  A       @       185.199.108.153
  A       @       185.199.109.153
  A       @       185.199.110.153
  A       @       185.199.111.153
  CNAME   www     YOUR_USERNAME.github.io

Note: "@" means the root domain (stewmeister.com)
The CNAME record makes www.stewmeister.com work too.


STEP 5: CONNECT DOMAIN TO GITHUB PAGES
----------------------------------------
1. Go to your repo on GitHub
2. Click Settings > Pages
3. Under "Custom domain", type: stewmeister.com
4. Click Save
5. Wait for DNS check to pass (can take a few minutes to hours)
6. Once DNS is verified, check "Enforce HTTPS"

The CNAME file in your repo should already contain "stewmeister.com".
GitHub may also update it automatically.


STEP 6: VERIFY EVERYTHING WORKS
---------------------------------
After DNS propagates (up to 24-48 hours), verify:

  [ ] https://stewmeister.com loads your site
  [ ] https://www.stewmeister.com redirects to your site
  [ ] The padlock icon shows in the browser (HTTPS working)
  [ ] Mobile layout works (test on your phone)
  [ ] All nav links scroll to correct sections
  [ ] Email link works
  [ ] Social links point to your real profiles


STEP 7: UPDATE PLACEHOLDER CONTENT
-------------------------------------
Replace the placeholder content with your real info:

  [ ] Update hero headline and subtitle if desired
  [ ] Write your real bio in the About section
  [ ] Update service descriptions to match what you offer
  [ ] Replace portfolio projects with real ones
  [ ] Add real portfolio screenshots to images/ folder
  [ ] Update email address (hello@stewmeister.com or your real one)
  [ ] Add real GitHub and LinkedIn URLs
  [ ] Update company registration details if needed


OPTIONAL: SET UP A FAVICON
-----------------------------
1. Create a 32x32 and 16x16 .ico file (use https://favicon.io)
2. Save as favicon.ico in the root folder
3. Add to <head> in index.html:
   <link rel="icon" type="image/x-icon" href="favicon.ico">


OPTIONAL: ADD GOOGLE ANALYTICS
---------------------------------
1. Create a Google Analytics account at https://analytics.google.com
2. Create a new property for stewmeister.com
3. Copy the tracking script
4. Paste it into <head> in index.html


=====================================================
  UPDATING YOUR SITE
=====================================================

To update your website at any time:

1. Edit the files locally (index.html, css/style.css, etc.)
2. Save your changes
3. Run:
   git add .
   git commit -m "describe your changes"
   git push
4. Changes go live within ~30 seconds

You can also edit files directly on GitHub.com:
1. Navigate to the file in your repo
2. Click the pencil (edit) icon
3. Make changes and click "Commit changes"
```

**Step 3: Commit**

```bash
git add CNAME POST-LAUNCH-CHECKLIST.txt
git commit -m "feat: add CNAME and post-launch checklist"
```

---

### Task 8: Final Review and Test

**Step 1: Open index.html in a browser and verify**

- All sections render correctly
- Dark theme looks right
- Navigation links scroll to sections
- Mobile hamburger menu works (resize browser)
- Hover effects work on cards and buttons

**Step 2: Validate HTML**

Run: `open index.html` in browser, check for visual issues

**Step 3: Final commit if any fixes needed**

```bash
git add -A
git commit -m "fix: polish and final adjustments"
```
