# PHILOS

**Explore beyond the visible.**

PHILOS is a planetary imagery exploration platform designed to help users discover, upload, process and visualize large-scale planetary and astronomical imagery. It combines geospatial image processing, large-image visualization and interactive exploration in a unified application. PHILOS aims to make exploring complex planetary imagery more accessible through a modern, immersive and intuitive interface.

## Project Introduction

PHILOS is an independent planetary imagery exploration platform for discovering, uploading, processing and visualizing large-scale planetary and astronomical imagery. Built as a FastAPI backend with a React/Vite frontend, it provides deep-zoom viewing of gigapixel-scale imagery, image uploads and processing with GDAL, image annotations, and secure user/admin workflows.

## What PHILOS Does

PHILOS addresses the challenge of viewing extremely large planetary imagery files that exceed the capacity of standard image viewers. Users can:

- Browse public demonstration datasets without an account
- Upload GeoTIFF/TIFF, PSB and PSD files for processing into tile pyramids
- Explore processed imagery through a deep-zoom OpenSeadragon viewer
- Add annotations to imagery and search across datasets
- Manage private datasets under an authenticated user account
- Administer users and datasets through a protected admin panel

## Project Objectives

- Provide accessible deep-zoom visualization of gigapixel-scale planetary imagery
- Support common geospatial and raster formats (GeoTIFF, TIFF/TIF, PSB, PSD)
- Enable secure, isolated dataset ownership for both authenticated users and anonymous guest sessions
- Deliver a modern, space-themed interface for immersive imagery exploration
- Support local development, Docker-based deployment, and optional object-storage backends

## Key Features

| Feature | Status | Description |
|---------|--------|-------------|
| Public planetary imagery exploration | Implemented | Browse demo datasets without authentication |
| Anonymous guest uploads | Implemented | Guest sessions via `POST /api/auth/guest` (HttpOnly cookie), uploads expire after 24 hours |
| Private guest-session dataset isolation | Implemented | Guest datasets bound to session cookie, isolated per guest |
| Authenticated user dataset management | Implemented | JWT-based auth, users manage their own datasets |
| TIFF/TIF image processing | Implemented | GeoTIFF upload and GDAL-based tile generation |
| PSB and PSD support | Implemented | Upload support for Photoshop Big and Photoshop formats |
| GDAL-based image processing | Implemented | Tile pyramid generation via GDAL |
| Tile generation | Implemented | Multi-stage tile generation with progress polling |
| OpenSeadragon deep-zoom viewer | Implemented | Smooth pan/zoom for gigapixel-scale imagery |
| Image metadata extraction | Implemented | Dimensions, projection, geotransform, bounds |
| Image annotations | Implemented | Points/regions with persistent storage |
| Dataset search | Implemented | Search across accessible datasets |
| Image comparison | Implemented | Side-by-side dataset comparison |
| Protected administration panel | Implemented | Role-based admin panel (superuser flag) |
| Docker-based deployment | Implemented | Dockerfile and docker-compose.yml |
| PostgreSQL/PostGIS integration | Implemented | PostgreSQL database with PostGIS extension |
| Optional object storage integration | Partially implemented | Cloudflare R2 / S3-compatible backend supported via configuration |

**Note:** Guest upload functionality has not been verified end-to-end against a production database and should be treated as implemented but not production-tested.

## Technology Stack

### Frontend
- React 18 — UI framework
- Vite 5 — Build tool and dev server
- Tailwind CSS 3 — Utility-first CSS
- OpenSeadragon — Deep zoom image viewer
- Axios — HTTP client
- Lucide React — Icon library
- Framer Motion — Animations
- React Router — Client-side routing

### Backend
- FastAPI — Web framework
- SQLAlchemy 2.0 — ORM
- Python 3.11 — Runtime
- Uvicorn — ASGI server
- python-jose — JWT handling
- passlib / bcrypt — Password hashing
- aiofiles — Async file I/O
- boto3 — S3-compatible storage client

### Database and Geospatial Processing
- PostgreSQL 15 with PostGIS — Database and geospatial extension
- GDAL — Geospatial data abstraction and tile generation
- SQLite — Used for isolated test fixtures

### Visualization
- OpenSeadragon — Deep-zoom tile viewer

### Infrastructure and Deployment
- Docker — Containerization
- Docker Compose — Multi-service orchestration
- Cloudflare R2 / S3-compatible — Optional object storage for tiles/uploads

## System Architecture

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   React/Vite    │─────▶│   FastAPI       │─────▶│   PostgreSQL    │
│   Frontend      │      │   Backend       │      │   + PostGIS     │
└─────────────────┘      └─────────────────┘      └─────────────────┘
       │                        │
       │                        ▼
       │              ┌─────────────────┐
       │              │   GDAL / Tiles  │
       │              └─────────────────┘
       │                        │
       └────────────────────────┘
                         │
                 ┌───────┴───────┐
                 │ Local FS or   │
                 │ Cloud Storage │
                 │ (optional)    │
                 └───────────────┘
```

The frontend (React/Vite) communicates with the FastAPI backend over HTTP. The backend stores metadata in PostgreSQL and serves image tiles generated by GDAL. Tiles and uploads are stored locally or optionally in an S3-compatible bucket.

## Supported Image Formats

- TIFF / TIF — GeoTIFF raster imagery
- PSB — Photoshop Big Document
- PSD — Photoshop Document

## Quick Start

### Prerequisites

- Python 3.11 (backend)
- Node.js 20+ (frontend)
- Docker and Docker Compose (optional, for containerized deployment)

### Clone the Repository

```bash
git clone https://github.com/Rukmini1530/PHILOS.git
cd PHILOS
```

## Backend Installation

```bash
cd Backend

# Create virtual environment
python -m venv .venv

# Activate (Linux/macOS)
source .venv/bin/activate

# Activate (Windows)
# .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

**Note:** GDAL requires native system libraries. On Windows, ensure GDAL is installed and available on `PATH`. On Linux, install via your package manager (e.g., `libgdal-dev`).

## Frontend Installation

```bash
cd Frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend dev server runs at `http://localhost:5173` by default.

## Environment Configuration

### Backend

Copy `Backend/.env.example` to `Backend/.env`:

```bash
cp Backend/.env.example Backend/.env
```

Replace every placeholder in `Backend/.env` with your own values:

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection URL (e.g. `postgresql://user:password@db:5432/nasa_explorer`) | Yes |
| `SECRET_KEY` | JWT signing key, at least 32 characters | Yes |
| `DB_PASSWORD` | Database password (must match `DATABASE_URL`) | Yes |
| `DEBUG` | Debug mode (`True`/`False`) | No |
| `CORS_ORIGINS` | Allowed CORS origins | No |
| `USE_S3` | Enable S3-compatible storage (`False`/`True`) | No |
| `AWS_ACCESS_KEY_ID` | S3 access key ID | No |
| `AWS_SECRET_ACCESS_KEY` | S3 secret access key | No |
| `AWS_BUCKET_NAME` | S3 bucket name | No |
| `AWS_REGION` | S3 region | No |
| `S3_ENDPOINT_URL` | S3-compatible endpoint URL | No |
| `R2_PUBLIC_URL` | Public URL for R2 bucket | No |
| `PRIVATE_S3_BUCKET_NAME` | Private bucket name | No |
| `PRIVATE_S3_BUCKET_PRIVATE_ACCESS_CONFIRMED` | Operator attestation (`False`/`True`) | No |

**Never commit `.env` files with real credentials.** Keep them private and out of version control.

### Frontend

Copy `Frontend/.env.example` to `Frontend/.env.local`:

```bash
cp Frontend/.env.example Frontend/.env.local
```

Set `VITE_API_BASE_URL` to the backend API URL (e.g. `http://localhost:8000`).

## Docker and Database Setup

From the `Backend/` directory:

```bash
docker-compose up -d
```

This starts:

- **Backend API** (port 8000)
- **PostgreSQL 15 with PostGIS** (port 5432)

The `DATABASE_URL`, `SECRET_KEY`, and `DB_PASSWORD` must be set in the environment or in `Backend/.env` before starting.

### Database Initialization

After the database is running, provision the first administrator:

```bash
python create_admin.py
```

The CLI prompts interactively for email, username and password (hidden input).

## Starting the Application

### Without Docker

1. Start PostgreSQL (ensure it is running and `DATABASE_URL` is configured)
2. Start the backend:

   ```bash
   cd Backend
   source .venv/bin/activate
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```

3. Start the frontend:

   ```bash
   cd Frontend
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## API Documentation

When the backend is running:

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Guest Browsing and Anonymous Uploads

**Guest browsing** — Implemented

Anonymous visitors can browse public demonstration datasets without creating an account.

**Anonymous uploads** — Implemented (not production-tested end-to-end)

- Guest session initialization via `POST /api/auth/guest` sets a secure HttpOnly cookie (`philos_guest`)
- Guest sessions persist across page refreshes via the cookie
- Guest-uploaded datasets expire after 24 hours
- Guest datasets are isolated per guest session

**Not yet verified:**

- End-to-end guest upload workflow against a production database
- Guest session cleanup scheduling (cleanup is currently manual)

## Authentication and Admin Functionality

**Authentication** — Implemented

- JWT-based authentication with 30-minute access token expiry
- User registration and login
- Password hashing with bcrypt

**Admin functionality** — Implemented

- Protected admin panel with role-based access control (`is_superuser` flag)
- Admin endpoints: user management, dataset management, activity logs
- First administrator provisioning via `python create_admin.py` (interactive CLI)

**Guest session isolation** — Implemented

- Guest-uploaded datasets are bound to the guest session cookie
- Dataset access is scoped to the owning user or guest session
- Demo datasets are publicly readable

## Repository Structure

```
PHILOS/
├── Backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI application entry point
│   │   ├── config.py         # Application configuration
│   │   ├── database.py       # Database setup
│   │   ├── models.py         # SQLAlchemy models
│   │   ├── schemas.py        # Pydantic schemas
│   │   ├── routers/          # API route handlers
│   │   │   ├── __init__.py
│   │   │   ├── admin.py
│   │   │   ├── annotations_simple.py
│   │   │   ├── auth.py
│   │   │   ├── datasets.py
│   │   │   ├── health.py
│   │   │   ├── search.py
│   │   │   └── tiles.py
│   │   ├── services/         # Business logic
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── authorization.py
│   │   │   ├── cleanup.py
│   │   │   ├── dataset_processor.py
│   │   │   ├── gpu_tile_generator.py
│   │   │   ├── perfect_tile_generator.py
│   │   │   ├── previews.py
│   │   │   ├── r2_tile_cache.py
│   │   │   ├── simple_tile_generator.py
│   │   │   ├── storage.py
│   │   │   ├── tile_generator.py
│   │   │   └── ultra_safe_tile_generator.py
│   │   └── middleware/       # Request middleware
│   │       ├── __init__.py
│   │       ├── cache.py
│   │       └── rate_limit.py
│   ├── alembic/              # Database migrations
│   │   ├── env.py
│   │   └── versions/
│   ├── tests/                # Backend tests
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── create_admin.py
│   ├── README.md
│   ├── requirements-hf.txt
│   └── requirements.txt
├── Frontend/
│   ├── public/
│   │   ├── telescope.svg
│   │   ├── viewer.png
│   │   ├── upload.png
│   │   ├── space-bg.jpg
│   │   └── textures/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   ├── .gitignore
│   ├── .eslintrc.cjs
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── README.md
├── docs/
│   └── security/
│       └── SECURITY_AUDIT.md
├── LICENSE
├── README.md
└── THIRD_PARTY_NOTICES.md
```

## Security and Privacy

- **Environment credentials**: Never commit `.env` files. Use `Backend/.env.example` as a template.
- **JWT signing key**: Must be at least 32 characters and unique per deployment.
- **Guest sessions**: Use HttpOnly cookies (`philos_guest`), not accessible via JavaScript.
- **Dataset isolation**: Private datasets are scoped to their owning user or guest session.
- **Admin endpoints**: Require superuser role.
- **Private tiles/previews**: Served with `private, no-store` cache headers.
- **LocalStorage**: JWT tokens are stored in browser `localStorage` (subject to XSS risk — see migration plan in `docs/security/SECURITY_AUDIT.md`).

For detailed security information, see `docs/security/SECURITY_AUDIT.md`.

## License and Third-Party Attribution

PHILOS is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

PHILOS is derived from MIT-licensed AstroPixel technology. The original copyright notice is preserved in the LICENSE file and in `THIRD_PARTY_NOTICES.md`. PHILOS does not claim original authorship of the upstream AstroPixel code.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for complete third-party attribution and dependency licensing information.

## Maintainer Information

**Project:** PHILOS  
**Maintainer:** Rukmini  
**GitHub:** https://github.com/Rukmini1530  
**Repository:** https://github.com/Rukmini1530/PHILOS

---

Built for planetary imagery exploration.
