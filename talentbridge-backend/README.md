# TalentBridge Backend

Spring Boot 4.1 / Spring Cloud 2025.1 microservices backend for the TalentBridge Angular frontend.

## Stack

- Java 21, virtual threads enabled (`spring.threads.virtual.enabled=true`)
- Spring Boot 4.1.1, Spring Framework 7, Jakarta EE 11
- Spring Cloud 2025.1.2 ("Oakwood")
- MySQL 8, one logical database per service (database-per-service), Flyway migrations
- Maven multi-module build, custom `auth-service` (email/password + GitHub/LinkedIn OAuth2,
  JWT access + refresh tokens) — no external IdP
- Docker Compose for local orchestration

## Modules

| Module | Port | Purpose |
|---|---|---|
| `config-server` | 8888 | Centralized config, file-backed (`config-server/config-repo/`) |
| `discovery-server` | 8761 | Eureka service registry |
| `api-gateway` | 8080 | Single entry point for the Angular app; CORS, JWT check, circuit breakers, routing |
| `auth-service` | 8081 | Register/login/refresh, GitHub + LinkedIn OAuth2, JWT issuance |
| `user-service` | 8082 | Profiles, resume builder data, cover letters, profile completion % |
| `job-service` | 8083 | Job postings, applications, application status |
| `automation-service` | 8084 | Triggers the n8n "Auto Apply" workflow, receives its progress webhooks |
| `notification-service` | 8085 | In-app notifications, seeker↔recruiter messaging, social feed |
| `common-lib` | – | Shared DTOs, `JwtUtils`, `Role`, exception handling (not a runnable app) |

## Auth design

`auth-service` is the only token issuer. It signs HS256 JWTs with a shared secret
(`JWT_SECRET`). Every other service — including the gateway — validates that same JWT
independently as an OAuth2 **resource server**; the gateway's check is a fast-fail layer at the
edge, not the only enforcement point. There's no session affinity and no shared token store:
refresh is just "present a valid `type: refresh` JWT, get a new pair back."

GitHub and LinkedIn are both registered as plain OAuth2 clients (not OIDC — neither
registration sets an `issuer-uri`), so `CustomOAuth2UserService`
(`auth-service/.../security/CustomOAuth2UserService.java`) maps each provider's differently
shaped userinfo response onto the same `User` entity. After Spring Security completes the
provider handshake, `OAuth2AuthenticationSuccessHandler` issues our JWTs and redirects the
browser to `OAUTH2_REDIRECT_URI` (`http://localhost:4200/oauth2/redirect` by default) with
`accessToken`/`refreshToken` as query params for the Angular app to pick up.

## Running locally with Docker Compose

```bash
cp .env.example .env
# edit .env: at minimum set MYSQL_ROOT_PASSWORD, JWT_SECRET, GITHUB_CLIENT_ID/SECRET,
# LINKEDIN_CLIENT_ID/SECRET (OAuth2 login will just fail without real values, everything
# else works fine)

docker compose up --build
```

That builds and starts, in dependency order: `mysql` → `config-server` + `discovery-server` →
every downstream service → `api-gateway`. The Angular dev server (`ng serve`, port 4200) talks
only to the gateway at `http://localhost:8080`.

Optional extras, run with `--profile`:

```bash
docker compose --profile n8n up            # adds an n8n container at :5678
docker compose --profile observability up  # adds Prometheus (:9090) + Grafana (:3000)
```

Eureka dashboard: http://localhost:8761. Each service also exposes Swagger UI at
`/swagger-ui.html` and OpenAPI JSON at `/v3/api-docs`, reachable directly on its own port.

## Running locally without Docker (boot order matters)

MySQL must be reachable first (`localhost:3306`, databases created by
`docker/mysql/init-databases.sql` — run it manually against a local MySQL if you're not using
the Compose MySQL container). Then, **in this order**, each in its own terminal:

```bash
./mvnw -pl config-server -am spring-boot:run       # 1. config-server   :8888
./mvnw -pl discovery-server -am spring-boot:run    # 2. discovery-server :8761
./mvnw -pl auth-service -am spring-boot:run         # 3. any order from here
./mvnw -pl user-service -am spring-boot:run
./mvnw -pl job-service -am spring-boot:run
./mvnw -pl automation-service -am spring-boot:run
./mvnw -pl notification-service -am spring-boot:run
./mvnw -pl api-gateway -am spring-boot:run           # last: needs the others registered to route to them
```

Every service sets `spring.cloud.config.fail-fast=false` with retry, so booting them slightly
out of order is tolerated — they'll retry against `config-server` until it's up — but the
gateway won't have anything useful to route to until the downstream services have registered
with Eureka.

Set `JWT_SECRET`, `MYSQL_USER`/`MYSQL_PASSWORD`, and the OAuth2 client id/secret pairs as
environment variables (or edit `config-server/config-repo/*.yml` directly for local-only
tinkering — don't commit real secrets there).

## Database migrations

Each service owns its schema via Flyway (`src/main/resources/db/migration/V1__init.sql`) and
runs with `ddl-auto: validate` — Hibernate never auto-generates schema, Flyway is the only
source of truth. Add `V2__*.sql`, etc. per service as the schema evolves.

## What's deliberately left as a scaffold

- **Resume content** is stored as a single JSON blob (`resumes.content_json`) rather than a
  normalized schema, so the frontend's resume-builder field set can change without a backend
  migration. Revisit if you need to query inside resume data server-side.
- **Refresh tokens are stateless** (no denylist/rotation store) — logout is a client-side
  discard. Add a revocation table if you need server-side logout.
- **automation-service** only tracks pipeline state; it doesn't yet call `job-service` to create
  an application row or `notification-service` to notify the user when n8n reports
  `APPLICATION_SUBMITTED`. Wire those service-to-service calls (via `WebClient` + Eureka-resolved
  `lb://` URIs, same pattern as `N8nClient`) once the pipeline's real shape is settled.
- **Job browsing (`GET /api/jobs/**`) is public** (no JWT required) by design; everything else
  requires auth. Adjust in `job-service/.../ResourceServerSecurityConfig` if that's wrong for
  your product.
