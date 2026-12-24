# Hospital Management System

A hospital management system with a Next.js frontend, Django backend, and PostgreSQL database.

## Project Structure

- `backend/` - Django backend application
- `frontend/` - Next.js frontend application
- `contracts/` - API contracts and shared schemas
- `docs/` - Project documentation
- `infrastructure/` - Infrastructure and deployment configuration
- `scripts/` - Development and operational scripts
- `docker-compose.yml` - Local development services
- `.env.example` - Environment variable template

## Technology Stack

### Frontend
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4

### Backend
- Python
- Django
- Django REST Framework
- PostgreSQL

### Infrastructure
- Docker
- Docker Compose
- Git

## Prerequisites

- Node.js and npm
- Python
- Docker Desktop
- Git

## Environment Configuration

1. Use `.env.example` as a reference for the root `.env` file.
2. Replace placeholder values with appropriate local configuration.
3. Keep secrets out of source control.
4. Docker Compose uses `.env.docker` for PostgreSQL configuration.

Never commit `.env`, `.env.docker`, or files containing credentials.

## Database Setup

From the project root, start PostgreSQL using:

`docker compose --env-file .env.docker up -d db`

Check the container using:

`docker ps --filter "name=hms-postgres"`

PostgreSQL data is stored in a Docker named volume. Do not delete this volume during routine development.

## Backend Setup

Open a terminal at the project root and enter:

`cd backend`

Activate the virtual environment:

`.\.venv\Scripts\Activate.ps1`

Install development requirements if needed:

`python -m pip install -r requirements/development.txt`

Run Django checks:

`python manage.py check`

Apply migrations:

`python manage.py migrate`

Start the development server:

`python manage.py runserver`

## Frontend Setup

Open a separate terminal at the project root and enter:

`cd frontend`

Install dependencies:

`npm install`

Start the development server:

`npm run dev`

Other available commands:

- `npm run lint`
- `npm run build`
- `npm run start`

## API Documentation

The backend exposes API schema and documentation endpoints through its Django URL configuration.

The current API schema is the implementation reference until a versioned API contract is maintained in `contracts/`.

## Development Guidelines

- Organize functionality around business-domain features.
- Agree on OpenAPI request and response contracts before frontend/backend integration.
- Build features as vertical slices, including UI, API, permissions, data models, business rules, and tests.
- Integrate the frontend with the real backend API as soon as endpoints are available.
- Enforce authentication and authorization on the backend.
- Do not store clinical patient information in browser local storage or service-worker caches by default.
- Add automated tests for implemented functionality.
- Keep environment files and credentials out of Git.

## Project Status

This project is under active development. Documentation and features will be updated as implementation progresses.
