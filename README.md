# Curriculum Vitae Meae

Personal CV and portfolio for **Agasto Boney**, built with Vite, React, TypeScript, Tailwind CSS and Framer Motion. It deploys to GitHub Pages as a static site.

## Edit your details

All content lives in **[`src/data/cvData.ts`](src/data/cvData.ts)**: profile, stats, experience, projects, education, skills, languages and social links. The types in [`src/types/cv.ts`](src/types/cv.ts) describe every field, so your editor will flag typos or missing values.

- **Profile.** `headline` is the one-liner under your name. Add `availability: { available: true, label: 'Open to new roles' }` to show a pulsing green badge; leave it out to hide it.
- **Download PDF.** By default the button opens the print dialog, and the page prints as a clean one-column resume. To serve a fixed PDF instead, put the file in `public/` (e.g. `public/Agasto_Boney_CV.pdf`) and set `profile.resumePdf: 'Agasto_Boney_CV.pdf'`.
- **Projects.** `size` sets the bento layout: `large` (4×2), `medium` (2×1) or `full` (full row). The layout looks best with one `large`, two `medium` and one `full`. Add `links: { live, github, caseStudy }` to show link buttons on a card.
- **Logos and colours.** Logo files live in `public/logos/`. Set `logo: 'logos/<file>'` on an experience, education or side-project entry. `partners` fills the logo strip under the hero and the integrations card. `brandLogos` maps a skill or tag name to a logo shown inside its pill. On a project, `tint` (`rose`, `sky`, `amber`, `mint`, `lilac`, `peach`) sets the pastel wash, and `visual` (`notation`, `flow`, `refresh`, `partners`) picks the illustration. `logo` puts a product logo at the top of a project card; add `logoDark` for a version shown on the dark theme.
- **Skill icons.** `brandLogos` maps a skill to a logo file; `skillIcons` gives the rest a generic line icon (names listed in `SkillIconName` in `src/types/cv.ts`).
- **Portrait.** `profile.photo` points at the hero portrait in `public/images/`. Remove the field to hide it.
- **Social links.** `icon` can be `github`, `linkedin`, `instagram`, `youtube`, `mail` or `globe`.

You never need to touch component code to update content.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Publish updates

1. One-time setup: in the repo go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Edit `cvData.ts`, then commit and push to `main`:

   ```bash
   git add src/data/cvData.ts
   git commit -m "Update CV"
   git push origin main
   ```

3. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) type-checks, builds and deploys automatically. The site goes live at `https://<username>.github.io/Curriculum-Vitae-Meae-/` within a minute or two. You can watch progress in the **Actions** tab.

## Structure

```
src/
├── data/cvData.ts          # ← all your content
├── types/cv.ts             # content types
├── components/
│   ├── layout/             # Navbar (glass pill), Footer
│   ├── sections/           # Hero, Experience, Projects (bento), Skills, Contact
│   └── ui/                 # MagneticButton, SpotlightCard, CopyEmailButton, ThemeToggle, …
├── hooks/                  # theme, active section, clipboard
├── lib/                    # motion presets (easing, springs), helpers
└── index.css               # design tokens, light/dark palettes, print stylesheet
```
