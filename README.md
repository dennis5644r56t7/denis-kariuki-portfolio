# Denis Kariuki — portfolio

A soft-UI (neumorphic) portfolio for **Denis Ndirangu Kariuki**, built with **React 19 + TypeScript + Vite**.

## What this site says

All claims on the site come from the CV in the parent folder, from corrections given directly by Denis, or from live pages that were checked. No architecture, progress percentages, or project details are invented.

| Topic | Source |
|---|---|
| Skills, key projects, freelance work, Lenix Corp | `Denis_Kariuki_CV.pdf` |
| Kisii University graduation: **2026** | Denis (the PDF says 2024 and is stale) |
| Tamnet Systems: **May 2025 to present** | Denis (the PDF says 2024) |
| Schools with the library system live | Denis: Kisii School, Ringa Boys, Sawagongo, Cardinal Otunga |
| High school attended | Chinga Boys High School (not a deployment — added after a correction) |
| Referee: **Mr. Kinara, Director, +254 703 196 760** | Denis |
| Tamnet website | [tamnet.co.ke](https://www.tamnet.co.ke/) |
| Cardinal Otunga dashboard numbers | screenshot supplied by Denis |
| Live test projects | Netlify CLI `sites:list`, then each URL checked over HTTPS |

### Schools

The library system is presented as **one Tamnet system deployed at five schools**, not five separately invented builds.

### Store system

Described only as Denis described it: **server + client, local database on the client, plus a web side, still being built**. The earlier "Lenix Store OS" architecture, toolchain claims, and progress bars were removed because they were guesses.

### Live test projects

Eight Netlify deployments that returned HTTP 200 on 27 Nov 2026, described using only what their live pages show. They are labelled as demos or test deployments, separate from the school systems in daily use.

---

## Stack

| Layer | Choice |
|---|---|
| UI | React 19 |
| Language | TypeScript (strict) |
| Build | Vite 7 |
| Styling | Hand-written CSS with custom properties |
| Deployment | Netlify CLI |

No CSS framework or UI kit. The design system lives in `src/styles/tokens.css`.

---

## Structure

```
new-site/
├── index.html                  # Meta tags + reveal flag
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── Denis_Kariuki_CV.pdf    # Copy of the ATS resume
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/site.ts            # All site content, including live demo links
    ├── hooks/                  # reveal, counters, active section
    ├── components/
    │   ├── Nav.tsx  Hero.tsx  Systems.tsx  LiveDemos.tsx
    │   ├── StoreOS.tsx  Stack.tsx  Path.tsx  Contact.tsx
    │   ├── CaseModal.tsx  Icons.tsx
    └── styles/
        ├── tokens.css
        ├── base.css
        └── sections.css
```

---

## Run locally

```powershell
cd "D:\Cv resume\new-site"
npm install
npm run dev          # http://localhost:5173
```

Production build:

```powershell
npm run build        # typechecks, then bundles to dist/
npm run preview      # http://localhost:4173
```

---

## CV with QR code

The QR lives **inside the PDF**, not on the website. `make_cv.py` regenerates the CV from scratch with the QR in the top-right of page 1 and the live URL encoded in it. No typed URL is printed in the document — the QR is the only link.

The generator also leaves out the old ADDITIONAL block and uses the corrected facts: Kisii University **2026** and Tamnet Systems **May 2025**.

1. Deploy the site to Netlify and copy the live URL.
2. Open `new-site/make_cv.py` and change `SITE_URL` at the top:

```python
SITE_URL = 'https://your-real-site.netlify.app'
```

3. Regenerate both CV copies:

```powershell
python new-site/make_cv.py
```

It reads the clean original `Denis_Kariuki_CV  - Copy.pdf` and writes:

- `Denis_Kariuki_CV.pdf`
- `new-site/public/Denis_Kariuki_CV.pdf` — the file the website serves

The QR was verified by decoding it back out of the generated PDF. It currently encodes `https://denis-kariuki-portfolio.netlify.app`.

**Note:** the original PDF text is from June 2026 and still says "Graduated December 2024", "Tamnet Systems 2024 – Present" and "KRA registered". The website already uses your corrected facts (2026, May 2025, no KRA). Those lines in the PDF have not been changed — tell me if you want them patched as well.

---

## Netlify CLI

The Netlify CLI is installed globally and authenticated through the OS keychain.

```powershell
netlify status
netlify sites:list --json
```

The site is not linked to a Netlify project yet, so `netlify status` reports that. To link or deploy:

```powershell
cd "D:\Cv resume\new-site"
netlify link         # pick an existing site, or
netlify deploy       # draft deploy URL
netlify deploy --prod
```

---

## Verification

- `npx tsc --noEmit` — clean
- `vite build` — clean, ~256 kB JS (79 kB gzip), ~34 kB CSS (7 kB gzip)
- Reveal-on-scroll checked across the full page: no blank bands
- All 8 demo URLs checked with `Invoke-WebRequest`: HTTP 200
- Earlier Lighthouse check: accessibility, best practices and SEO all 100; re-run after content changes if needed.

---

## Contact

- **WhatsApp:** [+254 792 508 277](https://wa.me/254792508277)
- **Email:** [kariukidennis782@gmail.com](mailto:kariukidennis782@gmail.com)
- **Referee:** Mr. Kinara, Director, Tamnet Systems — +254 703 196 760
