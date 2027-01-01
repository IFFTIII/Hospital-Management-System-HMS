# Doctors App

Provides doctor profiles and doctor dashboard access.

## Features

- Doctor profile management
- Existing-user account integration
- Doctor group-based access
- Doctor dashboard API
- Doctor profile API

## Authentication

This app does not create a separate authentication system.

Doctors must authenticate using the existing HMS authentication
system and belong to the Django group named `Doctor`.

## API endpoints

- GET /api/v1/doctors/dashboard/
- GET /api/v1/doctors/profile/
- PATCH /api/v1/doctors/profile/update/

## Dashboard integration

Appointments, patient queues, consultations, prescriptions and
laboratory data will be integrated in later development stages.

The dashboard currently returns empty collections and zero summary
values. These are not real operational statistics.

## Setup

Add the app to INSTALLED_APPS:

    "apps.doctors.apps.DoctorsConfig",

Add its URLs to the main URL configuration:

    path(
        "api/v1/doctors/",
        include("apps.doctors.urls")
    )

Run migrations:

    python manage.py makemigrations doctors
    python manage.py migrate

Run tests:

    python manage.py test apps.doctors