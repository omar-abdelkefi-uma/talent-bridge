# TalentBridge — Frontend

The Angular 17 single-page app for [TalentBridge](../README.md), a job-search platform where
candidates upload a resume once and an n8n workflow applies to companies on their behalf.

## Running it

```bash
npm install
npm start          # ng serve → http://localhost:4200
```

The app talks **only** to the API gateway at `http://localhost:8080` — start the backend first
(`cd ../talentbridge-backend && docker compose up`). The gateway URL lives in
[`src/environments/environment.ts`](src/environments/environment.ts).

Other commands:

```bash
npm run build      # production build into dist/
npm run watch      # rebuild on change (development config)
npm test           # unit tests via Karma + Jasmine
```

## Pages

| Route | What it is |
|---|---|
| `/signin`, `/signup`, `/forgot-password` | Email/password auth |
| `/oauth2/redirect` | Landing page for the GitHub / LinkedIn OAuth2 callback |
| `/dashboard` | Application stats, profile completion, recommended jobs |
| `/resume` | Resume builder |
| `/cover-letter` | AI cover-letter generator (EN/FR, several tones) |
| `/auto-apply` | Configure and launch the n8n auto-apply pipeline |
| `/jobs` | Browse, search, and apply to job postings |
| `/feed` | Social feed — recruiter posts and candidate tips |
| `/messages` | Candidate ↔ recruiter messaging |

Everything except the auth and error routes is behind
[`authGuard`](src/app/core/auth.guard.ts).

## How the code is laid out

```
src/app/
├── core/          authGuard + AuthInterceptor (attaches the JWT bearer token)
├── layout/        sidebar and topbar shell
├── models/        TypeScript interfaces mirroring the backend DTOs
├── pages/         one folder per route
├── services/      HTTP services and shared state
└── app-routing.module.ts
```

A few things worth knowing before you edit:

- **Classic NgModule style**, not standalone components. New components go in
  `app.module.ts`'s `declarations`.
- **Every backend response is wrapped** in `ApiResponse<T>`, so services unwrap it with
  `.pipe(map(res => res.data))`.
- **Auth tokens live in `localStorage`** (`tb_access_token`, `tb_refresh_token`, `tb_user`).
  `AuthInterceptor` attaches the access token to requests aimed at `environment.apiUrl` only.
- **Translation** is a home-grown [`I18nService`](src/app/services/i18n.service.ts) — call
  `t('key')` in templates. Add new keys to both the `en` and `fr` maps.
- **Styling** is plain SCSS per component, no UI framework.

## Known gaps

The backend is currently ahead of what this app uses:

- The resume is saved to `localStorage` only — `user-service` already exposes
  `GET/PUT /api/resumes/me`.
- Feed and Messages render hardcoded sample data; `notification-service` serves the real
  `/api/feed` and `/api/messages`.
- Auto Apply POSTs to a user-supplied n8n webhook URL directly instead of going through
  `automation-service`, and its pipeline progress is animated rather than real.
- The cover-letter generator calls the Anthropic API from the browser, which cannot work
  without a key and always falls back to a canned letter. This needs to move behind a backend
  endpoint.

`dashboard` and `jobs` are wired to the real API and are the pattern to follow.
