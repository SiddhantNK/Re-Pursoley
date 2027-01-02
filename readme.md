# Re-Pursoley

<div align="center">
  <h1>
    <img src="Assests/Prjct_logo.png" width="65" alt="Re-Pursoley Logo" />
    Re-Pursoley
  </h1>

  <p><strong>Not every project gets a second life. But every project leaves something worth preserving.</strong></p>

  <p>
    Re-Pursoley is a personal engineering archive designed to help developers document unfinished projects, understand why development stopped, preserve reusable engineering assets, and identify opportunities to bring previous work back to life.
  </p>

  <p>
    Projects often end without their code, technical decisions, and lessons being properly documented. Re-Pursoley provides a structured space to preserve that context and make better use of the work already done.
  </p>

  <p>
    <strong><a href="https://access-granted-code-variant.vercel.app/auth">Live Demo</a></strong>
  </p>
</div>

---

## Preview

<p align="center">
  <img src="Assests/dashboard.png" width="100%" alt="Re-Pursoley Dashboard"/>
  <br/>
  <em>Dashboard — An overview of projects, their lifecycle, and archive activity.</em>
</p>

<p align="center">
  <img src="Assests/crypt.png" width="100%" alt="Re-Pursoley Project Archive"/>
  <br/>
  <em>The Crypt — Browse, search, and manage the project archive.</em>
</p>

<p align="center">
  <img src="Assests/salvage.png" width="100%" alt="Re-Pursoley Salvage Inventory"/>
  <br/>
  <em>Salvage Inventory — Preserve and manage reusable engineering assets.</em>
</p>

---

## Core Features

### Project Lifecycle Management

- **New Burial:** Document project ideas, completed work, unfinished work, technologies, links, and reasons for stopping.
- **The Crypt:** Search and organize archived projects using status, category, revival path, and salvage-tag filters.
- **Grave View:** Explore project details, notes, links, and chronological development history.
- **Revival Paths:** Classify projects as Revive, Reborn, Pivot, Salvage, or Lay to Rest.
- **Progress Logging:** Record updates and define the next smallest step towards restarting development.

### Engineering Knowledge Preservation

- **Salvage Inventory:** Maintain a structured inventory of reusable engineering assets from unfinished projects.
- **Asset Classification:** Organize reusable components by type, technology, and source project.
- **Reuse Tracking:** Track assets as Reusable, Already Reused, or Retired.
- **Project Retrospectives:** Database support for recording abandonment reasons and structured postmortem information.

### Insights & Productivity

- **Project Health Score:** An advisory score based on project completeness, remaining work, activity, and reusable assets.
- **Autopsy:** Explore project states, pause reasons, and opportunities for reuse.
- **Time Capsules:** Schedule reminders to revisit projects after 7, 30, or 90 days.
- **Import & Export:** Back up and restore project records, timelines, and metadata through JSON.
- **Theme Support:** Switch between dark and light themes.

---

## Tech Stack

| Technology          | Purpose                        |
| ------------------- | ------------------------------ |
| React 18            | Frontend application           |
| Vite 5              | Development and build tooling  |
| React Router DOM 6  | Client-side routing            |
| Tailwind CSS 3      | Styling                        |
| Lucide React        | Interface icons                |
| Supabase PostgreSQL | Relational database            |
| Supabase Auth       | User authentication            |
| Supabase RLS        | User-level data access control |

## Database Design

Re-Pursoley uses PostgreSQL through Supabase to persist project information and support user-specific data access.

Additional database structures include:

- `project_postmortems` — Stores abandonment reasons and structured retrospective fields.
- `salvage_assets` — Stores reusable engineering assets, their source projects, technologies, and reuse status.
- `github_links` — Stores GitHub repository metadata associated with projects.

Row Level Security policies restrict access to user-owned records.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Git
- A Supabase project

### Installation

```bash
git clone https://github.com/SiddhantNK/Re-Pursoley.git
cd Re-Pursoley
npm install
```

### Environment Configuration

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use your own Supabase project credentials. Never expose a Supabase secret key in frontend code.

### Database Setup

Apply the SQL migrations from the `supabase/migrations/` directory in the correct order using the Supabase SQL Editor.

```text
supabase/
└── migrations/
    ├── 001_initial_schema.sql
    └── 002_autopsy_and_salvage.sql
```

### Run Locally

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Deployment

The application is deployed on [Vercel](https://vercel.com/) using Vite.

| Configuration    | Value           |
| ---------------- | --------------- |
| Framework        | Vite            |
| Build command    | `npm run build` |
| Output directory | `dist`          |
| Backend          | Supabase        |

Configure the required Supabase environment variables in Vercel before deployment.

[**Open Live Application**](https://access-granted-code-variant.vercel.app/auth)

---

## Future Improvements

- Complete the structured postmortem interface.
- Introduce cross-project insights for identifying shared technologies, recurring blockers, and reusable assets.
- Integrate GitHub repository linking and metadata retrieval.

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.