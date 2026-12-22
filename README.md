# LearnSphere

LearnSphere is a frontend-only online learning platform prototype made for a college web design competition. Explore sample courses, track lesson progress, and review learning analytics. There is no backend; demo data lives in the browser and learning changes are saved in `localStorage`.

**Live deployment:** [https://USERNAME.github.io/REPO/](https://USERNAME.github.io/REPO/)

## Features

- Responsive home page with a gently animated 3D hero and a gradient fallback when WebGL is unavailable.
- Course catalog with search, filters, sorting, enrollment, and a locally saved wishlist.
- Course detail pages with expandable curriculum, lesson previews, resources, reviews, and interactive quizzes.
- Student dashboard with editable demo profile, course progress, activity, deadlines, and charts.
- About and Contact pages, FAQ accordion, and a site-wide footer.
- Light and dark themes, responsive navigation, page transitions, reduced-motion support, and custom not-found page.
- Illustrative content for 12 courses, student progress, instructors, testimonials, FAQs, and notifications.
- Demo profile edits, course enrollment, lesson completion, and quiz results stay in browser storage; no data is sent to a server.

## Technologies

- React 19 and Vite 8
- Tailwind CSS 4
- React Router 7
- Framer Motion
- Recharts
- Lucide React
- Three.js, React Three Fiber, and drei

## Run locally

Prerequisites: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

```bash
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. All course images are remote demo imagery; the interface has image fallbacks if a URL is unavailable.

## Project structure

```text
.
├── public/
│   ├── _redirects           # Netlify fallback for client-side routes
│   └── learnsphere-mark.svg
├── src/
│   ├── assets/              # Brand assets
│   ├── components/
│   │   └── ui/              # Reusable design-system components
│   ├── data/                # Demo courses, profile, progress, and page content
│   ├── hooks/               # Theme and local learning/profile state
│   ├── pages/               # Home, dashboard, courses, about, contact, and 404
│   ├── utils/               # Shared utilities
│   ├── App.jsx              # Route definitions
│   ├── index.css            # Tailwind setup, tokens, and global styles
│   └── main.jsx             # React entry point
├── .gitignore
├── .oxlintrc.json
├── index.html
├── netlify.toml             # Netlify build and publish settings
├── package.json
├── package-lock.json
├── PROMPT_LOG.md            # Reusable AI prompt log template
├── README.md
└── vite.config.js
```

## Deploy to Netlify

The repository is configured for Netlify: `netlify.toml` sets the build command and publish directory, and `public/_redirects` ensures direct visits and refreshes on React Router pages work.

1. If this project is not in Git yet, create an empty GitHub repository and push the project. Replace the placeholders below with your repository URL:

   ```bash
   git init
   git add .
   git commit -m "chore: prepare LearnSphere for submission"
   git branch -M main
   git remote add origin https://github.com/<account>/<repository>.git
   git push -u origin main
   ```

2. Sign in to Netlify and choose **Add new site → Import an existing project**.
3. Connect GitHub, select the LearnSphere repository, and authorize access if prompted.
4. Confirm the build settings are **Build command:** `npm run build` and **Publish directory:** `dist`. The `netlify.toml` file supplies these defaults; no environment variables are required.
5. Choose **Deploy site**. When deployment finishes, open the assigned URL and test the home page plus a nested route such as `/dashboard` by refreshing it.
6. Optionally set a custom site name or domain in the Netlify site settings. Add the final URL to the placeholder above.

Future pushes to the connected branch trigger new deployments automatically.

### GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages whenever changes are pushed to `main` (or when manually triggered). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The Vite base path is `/REPO/`; replace `REPO` in `vite.config.js` with the exact GitHub repository name if it differs. Likewise, replace `USERNAME` and `REPO` in the live link above with your GitHub username and repository name. App routes use hash URLs, so refreshing a route does not require a server-side fallback.

## Suggested Git commit messages

Use these as a staged history if you are recording the work in Git; adjust them to match what you actually commit:

1. `chore: scaffold LearnSphere with React and Vite`
2. `feat: add design tokens and persistent theme toggle`
3. `feat: build responsive app shell and navigation`
4. `feat: add realistic demo learning data`
5. `feat: create animated home page and 3D hero`
6. `feat: add course catalog filters and wishlist`
7. `feat: implement course lessons resources and quizzes`
8. `feat: build student dashboard and learning analytics`
9. `feat: add LearnSphere about page and instructor profiles`
10. `feat: add contact experience and site-wide footer`
11. `fix: polish responsive layouts and accessibility`
12. `docs: prepare submission guide and deployment setup`

## AI-use declaration template

> I used AI assistance for **[planning, scaffolding, implementation, writing, testing, or other specific tasks]**. I personally reviewed and modified **[name the parts you changed]**, and verified **[list the tests, responsive checks, or other work you completed]**. My independent contributions were **[describe your design, code, research, or decisions]**. All student, course, and contact details in this prototype are illustrative demo content.

Edit this declaration to accurately describe your own contributions and verification before submitting.

## Screenshot checklist

- [ ] Run the site and wait for images and animations to settle before capturing.
- [ ] Capture a **desktop** screenshot at about 1440px wide, showing a representative page such as Home or Dashboard.
- [ ] Capture a **mobile** screenshot at 360–414px wide, showing the responsive layout and mobile navigation.
- [ ] Check that text is readable, content is not clipped, and no browser or developer-tools UI obscures the page.
- [ ] Save both screenshots in the format and location required by the competition; include their filenames in your submission notes.
