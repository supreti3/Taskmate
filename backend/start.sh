#!/bin/bash
# Start script for Render deployment

# Activate virtual environment if it exists
if [ -d "venv" ]; then
    source venv/bin/activate
fi

# Run database migrations (if needed in future)
# alembic upgrade head

# Start the FastAPI application
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}







