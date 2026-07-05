# Iron Gym Management System - Backend

This is the fully implemented FastAPI backend for the Iron Gym Management System.

## Features
- **FastAPI** for high-performance API endpoints.
- **SQLAlchemy ORM** for database interaction.
- **PostgreSQL** as the primary database.
- **Pydantic** for rigorous data validation.
- **JWT Authentication** (Login, Register, Protected Routes, RBAC).
- Modular architecture mimicking production enterprise apps.

## Prerequisites
- Python 3.9+
- PostgreSQL Server

## Setup Instructions

1. **Navigate to the Backend Directory**
```bash
cd Iron_gym_backend
```

2. **Create a Virtual Environment**
```bash
python -m venv venv
# On Windows
.\venv\Scripts\activate
# On Mac/Linux
source venv/bin/activate
```

3. **Install Dependencies**
```bash
pip install -r requirements.txt
```

4. **Configure Environment Variables**
Ensure you have a `.env` file (you can copy `.env.example`).
Make sure your `DATABASE_URL` is pointing to your active PostgreSQL instance.
```ini
DATABASE_URL="postgresql://postgres:L@stchance@localhost:5432/iron_gym"
```

5. **Run Database Migrations**
To set up your database tables, run:
```bash
alembic revision --autogenerate -m "Initial schema"
alembic upgrade head
```

6. **Start the FastAPI Server**
```bash
uvicorn app.main:app --reload
```

The API will run at `http://localhost:8000`.
You can view the Swagger UI documentation at `http://localhost:8000/docs`.

## Project Structure
- `app/main.py`: Entrypoint
- `app/routers/`: API endpoints categorized by domain
- `app/services/`: Core business logic and database CRUD operations
- `app/models/`: SQLAlchemy ORM models
- `app/schemas/`: Pydantic models for request/response serialization
- `app/core/`: Security (JWT, Hashing) and global Exception Handlers
- `app/config.py`: Environment variable settings loader
