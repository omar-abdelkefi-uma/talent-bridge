# TalentBridge

**Upload your resume once, let a robot do the applying.**

TalentBridge is a job-search platform for candidates who are tired of filling in the same
form on ten different job boards. You build your resume in the app, and an
[n8n](https://n8n.io) automation workflow takes it from there: it searches the job platforms
you picked, matches offers against your skills, and submits applications on your behalf —
while you keep an eye on the pipeline from the dashboard.

## How it works

1. **Sign up** — email/password, or with your GitHub or LinkedIn account.
2. **Build your resume** — experience, education, skills, languages, availability.
3. **Generate a cover letter** — AI writes one tailored to a specific job and company, in
   English or French, in the tone you choose.
4. **Configure Auto Apply** — pick keywords, locations, job type, target platforms
   (LinkedIn, Indeed, Welcome to the Jungle, JobTeaser, Apec) and how many applications to send.
5. **Launch** — the backend triggers the n8n workflow, which searches and applies for you.
   n8n reports progress back through webhooks, so you watch each step live: searching →
   sending → tracking responses.
6. **Track everything** — every application, its status, and recruiter replies land in your
   dashboard and inbox.

## Features

- **Dashboard** — applications sent, interviews scheduled, profile completion, recommended jobs
- **Resume builder** — structured resume you fill in once and reuse everywhere
- **AI cover letters** — per-job, per-company, EN/FR, several tones
- **Auto Apply** — the n8n-powered pipeline described above
- **Job board** — browse and search openings, apply manually in one click
- **Feed** — a social feed where recruiters post openings and candidates share tips
- **Messages** — direct messaging between candidates and recruiters
- **Bilingual UI** — English and French, switchable at runtime

## Project structure

```
talent-bridge/
├── talentbridge-backend/    Spring Boot microservices (Java 21)
└── talent-bridge-frontend/  Angular 17 single-page app
```

The browser only ever talks to the **API gateway** on port 8080; the gateway routes to
everything else.

| Service | Port | What it does |
|---|---|---|
| `config-server` | 8888 | Central configuration for all services |
| `discovery-server` | 8761 | Eureka service registry |
| `api-gateway` | 8080 | Single entry point — CORS, JWT check, routing, circuit breakers |
| `auth-service` | 8081 | Register, login, refresh, GitHub/LinkedIn OAuth2, JWT issuance |
| `user-service` | 8082 | Profiles, resumes, cover letters |
| `job-service` | 8083 | Job postings and applications |
| `automation-service` | 8084 | Triggers the n8n workflow, receives its progress webhooks |
| `notification-service` | 8085 | Notifications, messaging, social feed |

## Tech stack

**Backend** — Java 21 (virtual threads), Spring Boot 4.1, Spring Cloud 2025.1, Spring Security
(JWT + OAuth2), MySQL 8 with one database per service, Flyway migrations, Maven multi-module,
Docker Compose.

**Frontend** — Angular 17, TypeScript, RxJS, SCSS, no UI framework.

**Automation** — n8n, self-hosted alongside the stack.

## Getting started

### 1. Backend

```bash
cd talentbridge-backend
cp .env.example .env       # set MYSQL_ROOT_PASSWORD, JWT_SECRET, OAuth2 client ids/secrets
docker compose up --build
```

Add the n8n container with `docker compose --profile n8n up` (it comes up on port 5678).
Full details — including how to run the services without Docker — are in
[talentbridge-backend/README.md](talentbridge-backend/README.md).

### 2. Frontend

```bash
cd talent-bridge-frontend
npm install
npm start
```

Open http://localhost:4200. It expects the gateway at http://localhost:8080 (configured in
`src/environments/environment.ts`).

## Handy URLs

| | |
|---|---|
| App | http://localhost:4200 |
| API gateway | http://localhost:8080 |
| Eureka dashboard | http://localhost:8761 |
| n8n | http://localhost:5678 |
| Swagger UI | `http://localhost:<service-port>/swagger-ui.html` |
