# Fredrick Ogbodo — Portfolio

A responsive React portfolio backed by a Django REST API. The API serves the
portfolio content and stores contact-form submissions in SQLite.

## Requirements

- Python 3.10+
- Node.js 20+

## Run locally

In one terminal, start the API:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

In a second terminal, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).
The frontend is served at `/`; Vite proxies `/api/v1/` requests to Django at
`http://127.0.0.1:8000`.

The portfolio uses separate client-side pages at `/`, `/about`, `/work`,
`/experience`, and `/contact`. Navigation updates the URL without reloading
the app, and browser back/forward navigation is supported.

Frontend code is organized under `frontend/src/components/` for shared UI and
`frontend/src/pages/` for route-level views; `App.jsx` handles data loading and
client-side navigation.

The versioned API endpoints are `/api/v1/portfolio/` and `/api/v1/contact/`.

Contact submissions are stored in the backend SQLite database at
`backend/db.sqlite3` and can be reviewed at `http://127.0.0.1:8000/admin/`
after creating a superuser. Set `DJANGO_SECRET_KEY` and `DJANGO_DEBUG=False`
when deploying; configure `DJANGO_ALLOWED_HOSTS` and production CORS origins
for your hosting environment.

## Deploy on Render

This repository includes `render.yaml` for a Blueprint deployment with:

- A single Python web service for Django and the built React frontend
- A managed PostgreSQL database
- WhiteNoise static-file support
- Automatic migrations and `collectstatic` during builds

Push the repository to GitHub, then in Render:

1. Choose **New > Blueprint**.
2. Select the repository and apply `render.yaml`.
3. Deploy the `fredrick-portfolio` service.

If creating a Docker-based Render web service instead, leave the **Root
Directory** blank so Render finds the repository-root `Dockerfile`. Set
`DJANGO_SECRET_KEY` and `DATABASE_URL` in the service environment (Render can
populate the latter when you attach a Render PostgreSQL database). The image
defaults `DJANGO_DEBUG` to `False` and Django automatically allows the
`RENDER_EXTERNAL_HOSTNAME` Render assigns to the service. Add any custom domain
to `DJANGO_ALLOWED_HOSTS`. The Docker image builds the frontend, collects
static files, runs database migrations on startup, and starts Gunicorn on
Render's assigned port.

After the first deploy, the app is available at its `.onrender.com` URL. To
create an admin user, open the Render Shell for the web service and run:

```bash
cd backend
python manage.py createsuperuser
```

### GitHub Actions

The workflow in `.github/workflows/ci.yml` runs Django checks and tests, builds
the React frontend, and collects Django static files for every push or pull
request targeting `main`.

To deploy automatically after a successful `main` build:

1. In Render, open the web service and copy its **Deploy Hook** URL.
2. In GitHub, open **Settings > Secrets and variables > Actions**.
3. Create a repository secret named `RENDER_DEPLOY_HOOK_URL` with the copied URL.

Without this secret, CI will run normally but no deployment trigger is sent.