# Chandani Chaurasiya — Developer Portfolio

**Learn. Build. Contribute. Grow.**

Personal developer portfolio for **Chandani Chaurasiya**, B.Tech Computer Science and Engineering student at PW Institute of Innovation, Lucknow (Medhavi Skills University, 2025–2029).

---

## Tech Stack

- **Framework:** Next.js (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Typography:** Bricolage Grotesque, Instrument Serif, Martian Mono
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React & React Icons

---

## Project Structure

```text
├── app/
│   ├── globals.css          # Warm paper grid, grain overlay, editorial typography tokens
│   ├── icon.svg             # Custom "CC." SVG favicon
│   ├── layout.tsx           # Fonts, SEO & Open Graph metadata
│   └── page.tsx             # Main page composing all sections
├── components/
│   ├── About.tsx            # 01 / README.MD + 2x2 focus grid + resume links
│   ├── Contact.tsx          # 05 / THE CORE + interactive zsh terminal + mailto fallback
│   ├── Footer.tsx           # Minimal architectural footer
│   ├── Hero.tsx             # Condensed display title + 3D character + keycap platform
│   ├── Journey.tsx          # 03 / GIT LOG --JOURNEY + forked education branch
│   ├── Navbar.tsx           # Centered monospace HUD + mobile frosted menu
│   ├── ProfilesAndCredentials.tsx # Coding profiles + certificates preview modal
│   ├── Projects.tsx         # Outline marquee + split-pane project cards + details modal
│   ├── TechIcon.tsx         # Technology & coding platform icons
│   └── TechStack.tsx        # 02 / THE STACK + interactive 7-tier slab stack
├── data/
│   ├── certificates.ts
│   ├── codingProfiles.ts
│   ├── journey.ts
│   ├── profile.ts
│   ├── projects.ts
│   └── skills.ts
└── public/
    ├── images/
    │   ├── chandani-hero-3d.png
    │   └── github-user-explorer.png
    └── resume.pdf
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## GitHub & Vercel Setup

1. Push to GitHub (`https://github.com/chandanitech25-tech/chandani-portfolio`).
2. Import the repository in Vercel, keep the default Next.js build settings (`next build`), and deploy.
3. Verify `/resume.pdf` opens and downloads cleanly after deployment.
