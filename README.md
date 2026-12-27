<div align="center">

<img src="public/2026/share.jpg" alt="I build products. Then I sell them. Omkar Patil, with five ventures: Innings, Racked, Bijlee, Jersey Drip and EZZ BILL." width="100%"/>

<br/>

[![Visit](https://img.shields.io/badge/visit-omkarpatil.in-1f6b45?style=for-the-badge)](https://www.omkarpatil.in)
[![LinkedIn](https://img.shields.io/badge/linkedin-omkar%20patil-121212?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/omkar-patil-757ab3194/)

![HTML](https://img.shields.io/badge/static%20HTML-one%20file-E34F26?style=flat-square&logo=html5&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=black)
![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-121212?style=flat-square)
![Vercel](https://img.shields.io/badge/Vercel-hosted-000000?style=flat-square&logo=vercel)

**[What's on it](#01--whats-on-the-page)** ·
**[The page](#02--the-page)** ·
**[How it's built](#03--how-its-built)** ·
**[Design history](#04--design-history)** ·
**[Run it](#05--run-it-yourself)**

</div>

---

> *"Learn to sell. Learn to build. If you can do both, you will be unstoppable."* (Naval Ravikant)

---

## 01 · What's on the page

| Section | What you'll find |
|---|---|
| **Hero** | "I build products. Then I sell them.", the short version and all five ventures at equal size |
| **Ventures** | Innings, Racked, Bijlee, Jersey Drip and EZZ BILL, each with a case study and what it taught me |
| **Before these** | Specxy and Virtual IPL Auctions |
| **None of these started alone** | How each venture led to the next |
| **Six years, itemised** | The track record, printed as a receipt |
| **Where I learned the job** | Bajaj Finserv Health, Viral Fission and EWar Games, with outcomes |
| **Wins, and near wins** | Competitions, programmes and firsts |
| **Product thinking, on paper** | Rapido × Metro, CARS24 Partners, YouTube Premium Mini, Foam Balls Dispenser and Acropolis |
| **Then I build them** | GoldLoop, EatSure Always-On BOGO and Protein Fuel |
| **Built for other people** | Client sites: Punekar Half Marathon, Laptop Bazar and OJ Shredz |
| **My Practical MBA, Off the clock, Contact** | Four episodes on video, life outside work and how to reach me |

Case studies open full-screen, each with its own link: [`/#innings`](https://www.omkarpatil.in/#innings), [`/#racked`](https://www.omkarpatil.in/#racked), [`/#bijlee`](https://www.omkarpatil.in/#bijlee), [`/#jersey-drip`](https://www.omkarpatil.in/#jersey-drip), [`/#ezzbill`](https://www.omkarpatil.in/#ezzbill), [`/#specxy`](https://www.omkarpatil.in/#specxy), [`/#goldloop`](https://www.omkarpatil.in/#goldloop), [`/#eatsure-bogo`](https://www.omkarpatil.in/#eatsure-bogo), [`/#protein-fuel`](https://www.omkarpatil.in/#protein-fuel), [`/#oj-fitness`](https://www.omkarpatil.in/#oj-fitness).

## 02 · The page

| Desktop | Phone |
|---|---|
| <img src="docs/screenshots/year-end-2026/desktop-1-hero-ventures.webp" alt="Hero and ventures on desktop" width="100%"/> | <img src="docs/screenshots/year-end-2026/phone-1-hero-ventures.webp" alt="Hero, compact venture cards and closed sections on a phone" width="100%"/> |
| <img src="docs/screenshots/year-end-2026/desktop-2-story.webp" alt="Receipt, experience and wins on desktop" width="100%"/> | <img src="docs/screenshots/year-end-2026/phone-2-story.webp" alt="Receipt, wins and prototypes opened on a phone" width="100%"/> |
| <img src="docs/screenshots/year-end-2026/desktop-3-work-contact.webp" alt="Case studies, client work and contact on desktop" width="100%"/> | <img src="docs/screenshots/year-end-2026/phone-3-work-contact.webp" alt="Closed sections, Practical MBA and contact on a phone" width="100%"/> |
| <img src="docs/screenshots/year-end-2026/phone-5-reels.webp" alt="Reels inside the Innings, Bijlee and Jersey Drip case studies" width="100%"/> | |

## 03 · How it's built

| | |
|---|---|
| **One hand-built page** | [`public/index.html`](public/index.html) is the whole site. [`next.config.mjs`](next.config.mjs) rewrites `/` to it, so Vercel serves it as a single fast HTML file. |
| **Motion** | GSAP ScrollTrigger and Lenis, self-hosted in [`public/2026/js/`](public/2026/js) and loaded after the page is ready. Skipped when the visitor prefers reduced motion. |
| **On a phone** | Ventures are compact cards that open full pages, and the long sections stay shut until tapped. The page is about a third of its full length. Everything is open on desktop, in print and without JavaScript |
| **Clips** | Short silent loops in [`public/2026/clips/`](public/2026/clips). They load and play only when on screen, and stay still when the visitor prefers reduced motion |
| **Type** | Sofia Sans, Sofia Sans Extra Condensed and DM Mono, self-hosted |
| **Assets** | This edition's images and fonts are in [`public/2026/`](public/2026). Earlier ones stay in [`public/assets/`](public/assets) |
| **Speed** | About 460 KB on first load. Lighthouse mobile 100 for performance, accessibility, best practices and SEO, measured locally on 27 December 2026 |
| **The 2025 site** | Still in the repo as a Next.js route, [`app/v0-classic/`](app/v0-classic) |

## 04 · Design history

Every iteration is kept, so you can see how the design changed:

<div align="center">
<img src="docs/assets/versions.svg" alt="Classic 2025 site, then v1 to v5, with v5 live since 24 October 2026" width="100%"/>
</div>

| Version | What changed |
|---|---|
| [Classic](https://www.omkarpatil.in/v0-classic) | The original 2025 site, built with v0, Next.js and Framer Motion |
| [v1](https://www.omkarpatil.in/versions/v1.html) | An editorial portfolio centred on EZ Bill |
| [v2](https://www.omkarpatil.in/versions/v2.html) | Added the Bijlee section, renamed to EZZ BILL, NFC flow from ezzbill.com |
| [v3](https://www.omkarpatil.in/versions/v3.html) | A minimal home page, the Naval hero, case studies as overlays |
| [v4](https://www.omkarpatil.in/versions/v4.html) | Startups, track record, experience, case studies and built products |
| [v5](https://www.omkarpatil.in/versions/v5.html) | The version that went live on 24 October 2026 |
| [October 2026](https://www.omkarpatil.in/archive/2026/) | The previous live edition, kept whole |
| [Year-end 2026](https://www.omkarpatil.in) | This one. Five ventures at equal weight, new design |

To roll back the live site: in Vercel, open **Deployments**, pick the previous production deployment and click **Promote to Production**.

## 05 · Run it yourself

```bash
git clone https://github.com/omkarpatilswork/Omi-Website.git
cd Omi-Website
pnpm install
pnpm dev             # http://localhost:3000
```

The page itself is plain HTML, so `npx serve public` works too.

## Repository map

```
Omi-Website/
├── public/
│   ├── index.html          the live site, in one file
│   ├── 2026/               images, fonts, scripts and share image for this edition
│   ├── archive/2026/       the previous edition
│   ├── work/laptop-bazar/  client site, hosted as a demo
│   ├── versions/           v1–v5 of the 2026 redesign
│   └── assets/             screenshots, photos, walkthrough video
├── app/v0-classic/         the 2025 site (Next.js + Framer Motion)
├── next.config.mjs         rewrites / to public/index.html
└── docs/                   README screenshots and diagram
```

---

<div align="center">
<sub><b>Say hi:</b> <a href="mailto:omkarpatilswork@gmail.com">omkarpatilswork@gmail.com</a> · <a href="https://www.linkedin.com/in/omkar-patil-757ab3194/">LinkedIn</a> · <a href="https://www.instagram.com/omi.builds">@omi.builds</a></sub>
</div>
