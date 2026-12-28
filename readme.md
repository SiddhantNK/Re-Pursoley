# Re-Pursoley

A frontend-only React application for documenting, organizing, and revisiting unfinished software projects. Instead of letting paused ideas sit forgotten in old folders and repositories, Re-Pursoley lets you capture what you built, record why you stopped, track reusable parts, and decide what to do next.

Everything runs locally in the browser using `localStorage` with no account or login required.

**Live demo:** https://access-granted-code-variant.vercel.app/

## Features

- **Direct Dashboard Access** — Opens straight to the dashboard as a guest with no sign-up or login required.
- **Project Creation (New Burial)** — Record a project's original idea, completed work, unfinished work, pause reason, links, and salvage tags.
- **Archive & Search (Crypt)** — Browse saved projects and filter by search query, status, revival path, category, or salvage tag.
- **Project Details (Grave View)** — View full project context, status, links, salvage tags, and chronological timeline.
- **Revival Paths** — Assign a next step for each project: *Revive*, *Reborn*, *Pivot*, *Salvage*, or *Lay to Rest*.
- **Progress Logging (Revive)** — Log updates and define the next smallest step without turning the app into a full task manager.
- **Project Health Score** — Advisory score based on completed work, remaining work, activity, revival path, and reusable assets.
- **Analytics (Autopsy)** — Summary metrics covering project states, common pause reasons, salvage tags, and revival potential.
- **Time Capsule Reminders** — Schedule a revisit date (7, 30, or 90 days) and surface due projects on return.
- **JSON Import & Export** — Export all projects, timelines, and metadata to JSON, and import a backup to restore data.
- **Theme Support & Onboarding** — Switch between dark and light themes, with a skippable guided walkthrough.

## Tech Stack

- **React 18** with **Vite 5**
- **React Router DOM 6**
- **Tailwind CSS 3**
- **Lucide React** icons
- **Browser `localStorage`** for client-side persistence

## Installation & Local Setup

### Prerequisites

- Node.js 18+
- npm
- Git

### Setup

```bash
git clone https://github.com/SiddhantNK/Re-Pursoley.git
cd Re-Pursoley
npm install
```

## Running the Application

Start the development server:

```bash
npm run dev
```

By default, Vite serves the app at `http://localhost:5173`.

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Screenshots

Replace these placeholders with your own screenshots inside the `Assests/` folder:

### Dashboard
![Dashboard](Assests/dashboard.png)

### Project Management
![Project Management](Assests/project-management.png)

### Project Details
![Project Details](Assests/project-details.png)

### Analytics
![Analytics](Assests/analytics.png)

## Deployment

The app is deployed on Vercel using the default Vite configuration:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA routing:** `vercel.json` rewrites all routes to `/index.html` so direct URL navigation and page refreshes (e.g. `/crypt`, `/autopsy`, `/revive`) work properly.

**Live demo:** https://access-granted-code-variant.vercel.app/

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
