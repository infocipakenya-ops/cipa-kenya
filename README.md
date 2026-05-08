# CIPA Kenya — Website

Official website for **Community Initiative in Poverty Alleviation (CIPA) Kenya** — a youth-led community-based organisation in Seme Sub-county, Kisumu County.

## File Structure

```
cipa-website/
├── index.html           Home page
├── about.html           About / Story / Mission, Vision, Values / Network
├── programs.html        Three programmes — full deep-dive content
├── connectivity.html    Community WiFi service page
├── get-involved.html    Volunteer / Partner / Donate / Spread the word + FAQ
├── contact.html         Contact details + form
├── css/
│   └── styles.css       All styling
├── js/
│   └── main.js          Navigation, scroll, form
└── images/
    ├── logo.png         CIPA logo
    └── community.png    Community hero image
```

## How to Preview Locally

Double-click `index.html` to open it in any browser. Works offline — no installation needed.

## How to Deploy

### Option 1 — cPanel / Shared Hosting (most common in Kenya)
1. Log into your hosting cPanel
2. Open **File Manager** → navigate to `public_html/`
3. Upload **all contents** of the `cipa-website` folder (the HTML files, plus the `css/`, `js/`, `images/` folders) into `public_html/`
4. Visit your domain — site is live

### Option 2 — Netlify (FREE, fastest)
1. Go to **netlify.com** → drag and drop the `cipa-website` folder onto the page
2. Site goes live instantly with a free `.netlify.app` URL
3. Connect your custom domain (e.g. `cipakenya.org`) in **Site settings → Domain management**

### Option 3 — GitHub Pages (FREE)
1. Create a free GitHub account
2. Create a new repository called `cipa-kenya`
3. Upload all files
4. **Settings → Pages** → set source to `main` branch
5. Live at `https://yourusername.github.io/cipa-kenya`

## Pages

| Page | Purpose |
|------|---------|
| **Home** | Introduction, three pillars overview, WiFi spotlight, impact |
| **About** | Origin story, Mission/Vision/Values, where we work, network |
| **Programs** | Full deep-dive on all three programmes and sub-programmes |
| **Community WiFi** | Dedicated page explaining the WiFi service in detail |
| **Get Involved** | Volunteer, partner, donate, spread the word — plus FAQ |
| **Contact** | Address, phone, email, hours + contact form |

## Customisation

### Replacing the community image
The hero image and about-page image both use `images/community.png`. To swap:
1. Save your photo into `images/` (e.g. `team.jpg`)
2. In each HTML file, find `images/community.png` and replace with your filename

### Changing colours
Open `css/styles.css` — at the top there's a `:root { ... }` block with all brand colours. Change the hex codes once and they update everywhere.

### Updating content
All page text is in the HTML files. Open them in any text editor (Notepad, VS Code, Sublime) and edit directly.

### Live contact form
Currently the form opens the user's email app pre-filled. To receive submissions automatically:
- **Formspree** (formspree.io) — free for 50 submissions/month
- **Web3Forms** (web3forms.com) — free, unlimited
- **EmailJS** (emailjs.com) — free tier

Update the `<form>` action in `contact.html`.

## Technical Notes

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Validated HTML5 — all 6 pages
- ✅ Pure CSS3, no frameworks (fast loading)
- ✅ Vanilla JavaScript (no jQuery / no dependencies)
- ✅ SEO-friendly meta tags on every page
- ✅ Accessible navigation and forms
- ✅ Reduced-motion support for users with vestibular issues
- ✅ Smooth-scroll anchor links
- ✅ Scroll-triggered fade-in animations
- ✅ Mobile hamburger menu
- ✅ Brand colours match CIPA logo (navy, teal, gold)

## Contact

**Community Initiative in Poverty Alleviation (CIPA) Kenya**
P.O. Box 58 - 40131, Paw Akuche
Seme Sub-county, Kisumu County, Kenya
Phone: +254 735 753 543
Email: info.cipakenya@gmail.com

---

*Empowering Communities for Sustainable Growth.*
