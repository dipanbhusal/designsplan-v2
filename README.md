# DesignsPlan — Architecture & Design Studio

A minimalist web application for **DesignsPlan**, an architecture and design studio creating design drawings for residential buildings and commercial retail spaces since 2006.

Built with **React, Vite, TypeScript, Tailwind CSS**, and a zero-database **Decap CMS** Markdown blog deployed on **Vercel** with secure **GitHub OAuth**.

---

## Features

- **Minimalist Editorial Home**: Imageless, typographic hero on a soft `purple-100` canvas with frosted-glass header and responsive navigation.
- **Portfolio & Studio Pages**: Dedicated views for Residential, Commercial, About, Blog, and Contact on a clean `#F5F5FF` surface.
- **Markdown Blog & Journal**:
  - Instant search across titles, excerpts, categories, and content.
  - Category filter pills, featured latest-article spotlight, and automatic reading-time estimates.
  - Reading progress bar, one-click share link copy, and previous/next article navigation.
- **Zero-Database CMS (`/admin`)**:
  - Branded Decap CMS editor for writing and publishing blog posts without touching code.
  - Posts are stored as Markdown (`.md`) files in `src/content/blog/` and auto-loaded at build time.
  - Production-hardened GitHub OAuth via Vercel Serverless Functions (`api/auth.ts` & `api/callback.ts`) with CSRF `state` cookies, origin-locked `postMessage`, and optional GitHub username allowlisting.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, React Router 6
- **Styling:** Tailwind CSS, `@tailwindcss/typography`, Lucide React icons
- **Content & CMS:** Decap CMS 3, `react-markdown`, Vite `import.meta.glob`
- **Hosting & Auth:** Vercel (Static + Serverless Functions), GitHub OAuth

---

## Project Structure

```text
├── api/
│   ├── auth.ts                 # Vercel serverless GitHub OAuth initiation (CSRF state cookie)
│   └── callback.ts             # Vercel serverless OAuth callback + optional user allowlist
├── public/
│   ├── admin/
│   │   ├── index.html          # Branded Decap CMS entry page
│   │   ├── config.yml          # Decap CMS backend & blog collection config
│   │   └── logo.svg            # DesignsPlan CMS logo
│   └── favicon.ico
├── src/
│   ├── components/             # Layout, Navbar, Footer, UI primitives
│   ├── content/
│   │   └── blog/               # Markdown blog posts (*.md) managed by Decap CMS
│   ├── data/
│   │   └── blogPosts.ts        # Auto-loader & frontmatter parser for blog *.md files
│   └── pages/
│       ├── Index.tsx           # Home page
│       ├── Blog.tsx            # Searchable, filterable blog index
│       ├── BlogPost.tsx        # Markdown article reader with progress bar
│       ├── Residential.tsx
│       ├── Commercial.tsx
│       ├── About.tsx
│       └── Contact.tsx
├── vercel.json                 # Rewrites for /api/*, /admin, and SPA routes
└── vite.config.ts              # Vite config with /admin dev rewrite
```

---

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

Or expose on your local network:

```bash
npm run dev -- --host
```

The app runs at `http://localhost:8080/`.

### 3. Edit blog posts locally with Decap CMS (optional)

In a second terminal, start the local Decap proxy server on port `8082`:

```bash
PORT=8082 npx decap-server
```

Then open `http://localhost:8080/admin`. Any post you create or publish locally writes directly to `src/content/blog/` and hot-reloads in Vite.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server (`localhost:8080`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit tests |

---

## Deployment on Vercel (with Secure `/admin` Auth)

### 1. Configure your domain in `public/admin/config.yml`

Ensure `base_url`, `site_url`, and `display_url` match your live domain:

```yaml
base_url: https://your-domain.com
site_url: https://your-domain.com
display_url: https://your-domain.com
```

### 2. Create a GitHub OAuth App

Go to **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**:

- **Application name:** `DesignsPlan CMS`
- **Homepage URL:** `https://your-domain.com`
- **Authorization callback URL:** `https://your-domain.com/api/callback`

Copy the **Client ID** and generate a **Client Secret**.

### 3. Configure Vercel Project & Environment Variables

Import the repository in Vercel (**Framework Preset:** Vite, **Build Command:** `npm run build`, **Output Directory:** `dist`), then add these Environment Variables:

| Variable | Description | Required |
| --- | --- | --- |
| `OAUTH_GITHUB_CLIENT_ID` | GitHub OAuth App Client ID | Yes |
| `OAUTH_GITHUB_CLIENT_SECRET` | GitHub OAuth App Client Secret | Yes |
| `ALLOWED_GITHUB_USERS` | Comma-separated GitHub usernames allowed to log in (e.g. `dipanbhusal,clientuser`) | Optional (recommended) |

Redeploy after saving environment variables.

### 4. Granting Client Access

1. Add the client's GitHub account as a **Collaborator** (Write access) on the GitHub repository.
2. If using `ALLOWED_GITHUB_USERS`, add their GitHub username to the list in Vercel and redeploy.
3. They can now sign in at `https://your-domain.com/admin` and publish posts directly — each publish commits a `.md` file to `src/content/blog/` and triggers an automatic Vercel rebuild.

---

## Writing a Blog Post Manually

You can also add a `.md` file directly in `src/content/blog/<slug>.md`:

```markdown
---
title: "Your Article Title"
excerpt: "A short summary shown on the blog index."
date: "2026-03-15"
category: "Design"
---

Write your article content here using standard **Markdown**.
```

---

## Contributing & Git Workflow

To keep the `main` branch stable and production-ready:

1. **Never commit directly to `main`** for new features, fixes, or refactors.
2. **Create a feature branch** from `main`:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature-name
   ```
3. **Follow [Conventional Commits v1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)** for all commit messages:
   - `feat:` — a new feature (e.g. `feat(blog): add category filter pills`)
   - `fix:` — a bug fix (e.g. `fix(admin): resolve config.yml path on /admin`)
   - `docs:` — documentation-only changes (e.g. `docs: add Vercel deployment guide`)
   - `style:` — UI/formatting changes that don't affect logic
   - `refactor:` — code restructuring without changing behavior
   - `chore:` — maintenance, dependencies, or tooling updates
4. **Open a Pull Request (PR)** targeting `main`, verify the Vercel Preview deployment and `npm run build` pass, and merge only after review.
