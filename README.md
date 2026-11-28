# Abhinand Krishna J: Cloud and DevOps Portfolio

Personal portfolio website for **Abhinand Krishna J**, an entry-level AWS Cloud and DevOps engineer based in Bangalore, India.

The site is a single page built for recruiters and hiring managers. It leads with an architecture diagram of the candidate's AWS three-tier project, then covers the internship, projects, skills, education, and contact details.

All content comes from the candidate's resume and LinkedIn profile. No metrics, testimonials, or repositories were invented.

## Tech stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- React 19
- [Tailwind CSS](https://tailwindcss.com/) 3
- IBM Plex Sans and IBM Plex Mono through `next/font/google`
- No API keys, environment variables, or backend

## Run locally

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To test a production build before deploying:

```bash
npm run build
npm start
```

## Project structure

```
abhinand-krishna-cloud-portfolio/
├── package.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── Abhinand_Krishna_J_Resume.pdf     # file behind every "Download resume" button
└── src/
    ├── app/
    │   ├── layout.jsx                     # fonts, metadata, theme script
    │   ├── page.jsx                       # home page (route "/")
    │   ├── not-found.jsx                  # 404 page
    │   ├── globals.css                    # colour tokens, dark mode, diagram animation
    │   └── icon.svg                       # favicon
    ├── components/
    │   ├── Navbar.jsx, ThemeToggle.jsx
    │   ├── Hero.jsx, ArchitectureDiagram.jsx
    │   ├── About.jsx, Experience.jsx, Projects.jsx
    │   ├── Skills.jsx, Education.jsx, Contact.jsx
    │   ├── Section.jsx, Icons.jsx, Footer.jsx
    └── data/
        └── portfolio.js                   # ALL content lives here
```

## Customize the content

- **Text, links, projects, skills:** edit `src/data/portfolio.js`. Every section reads from that file.
- **Resume:** replace `public/Abhinand_Krishna_J_Resume.pdf` with a new PDF using the same file name.
- **Colours:** edit the `:root` (light) and `.dark` (dark) blocks at the top of `src/app/globals.css`.
- **Architecture diagram:** `src/components/ArchitectureDiagram.jsx`. Only add components the project actually used.

## Deploy to GitHub and Vercel

1. Create an empty repository on GitHub (no README, no .gitignore). Suggested name: `abhinand-krishna-cloud-portfolio`.
2. In this project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Add cloud and DevOps portfolio"
   git branch -M main
   git remote add origin https://github.com/abhi033333/abhinand-krishna-cloud-portfolio.git
   git push -u origin main
   ```

3. Go to https://vercel.com/new, sign in with GitHub, and import the repository.
4. Leave everything at the defaults: Framework Preset **Next.js**, Root Directory `./`, no environment variables. Click **Deploy**.
5. Open the `.vercel.app` URL Vercel gives you and check the page, the resume download, and the mobile layout.

Every later `git push` to `main` redeploys automatically.

### Keep Next.js patched

Vercel blocks new deployments of Next.js versions with known security vulnerabilities, and the Next.js team ships patch releases regularly. If a deployment is rejected for a vulnerable version, run:

```bash
npm install next@15
git add package.json package-lock.json
git commit -m "Update Next.js"
git push
```
