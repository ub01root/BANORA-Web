# BANORA Website (Astro)

Static Astro site modeled after the UBFB-Website pattern: home, docs, a public
moderation checker, and a panel where players sign in with Discord (OAuth
handled by the Fastify backend) to view their status and appeal bans.

The website is **end-user only** — no management. All moderation management
happens through the BANORA developer API (`@banora/sdk` on npm, API keys).

## Stack

- **Framework:** [Astro](https://astro.build) (static output → `dist/`)
- **Icons:** Bootstrap Icons (`bi-*` classes in markup)
- **Auth:** Discord OAuth2 owned by the integrated Fastify server
  (`/v1/auth/discord/login` → callback → `/panel/`). Session cookie is the
  backend's; pages call `/v1/me/status` client-side with credentials.
- **Data:** public lookup and panel/profile calls go directly to the BANORA
  API on the same origin (Fastify serves `dist/` + `/v1` from one process).

## Structure

```
src/
├── layouts/
│   └── Layout.astro          shared shell: floating nav, footer, global styles
├── components/
│   └── ModerationChecker.astro  reusable "check a record" widget (client fetch)
├── styles/
│   └── global.css            design system (floating pill navbar, responsive)
└── pages/
    ├── index.astro           Home (static, canvas hero)
    ├── docs.astro            Developer docs (static)
    ├── lookup.astro          Public moderation lookup (static + widget)
    ├── login.astro           Centered Discord sign-in card (static)
    └── panel/
        └── index.astro       "My profile": status, linked identities, appeals
```

## Develop

```bash
npm install
npm run dev     # Astro dev server (API calls need the backend running/proxied)
npm run build   # production build to ./dist/ (served by Fastify in prod)
```
