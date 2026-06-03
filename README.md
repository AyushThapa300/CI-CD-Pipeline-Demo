# 🚀 CI/CD Pipeline Demo — Node.js + GitHub Actions + Docker

A production-ready Node.js REST API showcasing a **complete CI/CD pipeline** using GitHub Actions, Docker, and multi-environment deployment.

---

## 📐 Architecture Overview

```
Developer Push
      │
      ▼
┌─────────────────────────────────────────────────────────┐
│                    CI Pipeline (ci.yml)                  │
│  Every push / PR to any branch                          │
│                                                          │
│  [Lint] ──► [Test × Node 18 & 20] ──► [Docker Build]   │
└─────────────────────────────────────────────────────────┘
      │ (only on merge to main)
      ▼
┌─────────────────────────────────────────────────────────┐
│                    CD Pipeline (cd.yml)                  │
│                                                          │
│  [Test] ──► [Build & Push to GHCR]                      │
│                  │                                       │
│                  ▼                                       │
│           [Deploy → Staging]                             │
│                  │ (requires manual approval)            │
│                  ▼                                       │
│          [Deploy → Production]                           │
│                  │                                       │
│                  ▼                                       │
│          [GitHub Release Created]                        │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
cicd-demo-app/
├── app/
│   └── index.js                  # Express app
├── tests/
│   └── app.test.js               # Jest + Supertest tests
├── .github/
│   └── workflows/
│       ├── ci.yml                # CI: lint → test → build
│       └── cd.yml                # CD: test → push → staging → production
├── Dockerfile                    # Multi-stage Docker build
├── docker-compose.yml            # Local development
├── .dockerignore
├── .gitignore
├── .eslintrc.json                # ESLint config
├── package.json
└── README.md
```

---

## 🔧 API Endpoints

| Method | Endpoint          | Description                  |
|--------|-------------------|------------------------------|
| GET    | `/`               | Welcome message + version    |
| GET    | `/health`         | Health check (uptime)        |
| GET    | `/api/greet/:name`| Greet a user by name         |
| POST   | `/api/sum`        | Sum two numbers (`{a, b}`)   |

### Example Requests

```bash
# Welcome
curl http://localhost:3000/

# Health check
curl http://localhost:3000/health

# Greet
curl http://localhost:3000/api/greet/Alice

# Sum
curl -X POST http://localhost:3000/api/sum \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 5}'
```

---

## 🏃 Running Locally

### Option A — Node.js directly

**Prerequisites:** Node.js >= 18

```bash
# Install dependencies
npm install

# Start the server
npm start

# Development (auto-reload)
npm run dev
```

### Option B — Docker Compose

**Prerequisites:** Docker + Docker Compose

```bash
# Build and start
docker compose up --build

# Stop
docker compose down
```

The app will be available at **http://localhost:3000**

---

## 🧪 Tests

```bash
# Run all tests with coverage
npm test

# Watch mode
npm run test:watch
```

Coverage threshold is enforced at **80%** (lines, functions, branches). The pipeline will fail if coverage drops below this.

---

## 🔍 Linting

```bash
# Check for lint errors
npm run lint

# Auto-fix
npm run lint:fix
```

---

## ⚙️ CI/CD Pipeline Details

### CI Pipeline (`ci.yml`)

Triggered on **every push** and every **pull request** to `main`/`develop`.

| Job    | What it does                                         |
|--------|------------------------------------------------------|
| Lint   | Runs ESLint on `app/` and `tests/`                  |
| Test   | Runs Jest with coverage on Node 18 AND Node 20       |
| Build  | Builds Docker image to verify it compiles correctly  |

- Test coverage report is uploaded as a GitHub Actions artifact (7-day retention).
- Docker layer caching is enabled via GitHub Actions cache.

### CD Pipeline (`cd.yml`)

Triggered only on **push to `main`** (i.e., merged PR).

| Job               | What it does                                              |
|-------------------|-----------------------------------------------------------|
| Test              | Full lint + test suite (safety gate)                      |
| Build & Push      | Builds multi-stage Docker image, pushes to GHCR           |
| Deploy Staging    | SSH into staging server, pulls image, runs health check   |
| Deploy Production | Requires **manual approval** via GitHub Environments      |
| GitHub Release    | Creates a versioned release entry automatically           |

---

## 🔐 Required GitHub Secrets

Go to **Settings → Secrets and variables → Actions** in your repo and add:

| Secret             | Description                                      |
|--------------------|--------------------------------------------------|
| `STAGING_HOST`     | IP or hostname of your staging server            |
| `STAGING_USER`     | SSH username for staging server                  |
| `STAGING_SSH_KEY`  | Private SSH key for staging server               |
| `PROD_HOST`        | IP or hostname of your production server         |
| `PROD_USER`        | SSH username for production server               |
| `PROD_SSH_KEY`     | Private SSH key for production server            |

> **Note:** `GITHUB_TOKEN` is automatically provided by GitHub — no setup needed.

---

## 🌍 GitHub Environments Setup

The CD pipeline uses **GitHub Environments** for deployment gating.

1. Go to **Settings → Environments** in your repository.
2. Create two environments: `staging` and `production`.
3. For `production`, enable **Required reviewers** — this triggers a manual approval gate before production deploys.

---

## 🐳 Docker Image

The Dockerfile uses a **multi-stage build**:

- **Stage 1 (builder):** Installs only production dependencies.
- **Stage 2 (production):** Copies artifacts into a minimal Alpine image, runs as a non-root user.

The final image is published to **GitHub Container Registry (GHCR)**:

```
ghcr.io/<your-github-username>/<repo-name>:latest
ghcr.io/<your-github-username>/<repo-name>:sha-<commit-sha>
```

---

## 🚀 Getting Started (Fork & Deploy)

1. **Fork** this repository.
2. Add the required **Secrets** (see above).
3. Set up **Environments** with protection rules.
4. Push to a feature branch → CI runs automatically.
5. Open a PR → CI validates your changes.
6. Merge to `main` → CD deploys to staging, then awaits approval for production.

---

## 📦 Tech Stack

| Tool            | Purpose                        |
|-----------------|--------------------------------|
| Node.js 18+     | Runtime                        |
| Express 4       | HTTP framework                 |
| Jest            | Unit & integration testing     |
| Supertest       | HTTP assertion in tests        |
| ESLint          | Static code analysis           |
| Docker          | Containerization               |
| GitHub Actions  | CI/CD automation               |
| GHCR            | Docker image registry          |

---

## 📄 License

MIT — free to use, fork, and adapt.
