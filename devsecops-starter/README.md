# DevSecOps Pipeline — Starter Kit

This repo contains a tiny Node.js app plus a GitHub Actions workflow that adds **security gates**:
- Secret scanning with **Gitleaks**
- Dependency vulnerability scanning with **OWASP Dependency-Check**
- Container image scanning with **Trivy**
- SBOM generation (optional)

## Quick start

1. **Install** Docker and Git locally.
2. Create a **new GitHub repo** and upload this folder.
3. (Optional) Add secrets in your repo:
   - `NVD_API_KEY` — for dependency-check speed/limits (optional).
4. Push to GitHub and check the **Actions** tab.

## Run locally

```bash
cd app
npm ci
npm start
# Visit http://localhost:3000
```

## Build & run with Docker

```bash
docker build -t devsecops-sample:local .
docker run -p 3000:3000 devsecops-sample:local
```

## Workflow overview

The `.github/workflows/devsecops.yml` pipeline will:
1. Install Node deps and run a quick build.
2. Run **Gitleaks** to detect secrets (fails on findings).
3. Run **OWASP Dependency-Check** and upload HTML/PDF reports (fails if CVSS >= 7.0).
4. Build a Docker image and scan it using **Trivy** (fails on High/Critical).
5. Upload reports as build artifacts.
