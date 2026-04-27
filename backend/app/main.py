from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db import engine, Base
from app.routes import auth_routes, task_routes, ai_routes
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Taskmate API",
    version="1.0.0",
    description="AI-assisted task management API"
)

# Get CORS origins from environment or use defaults
cors_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,http://localhost:3000"
).split(",")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_routes.router)
app.include_router(task_routes.router)
app.include_router(ai_routes.router)

@app.get("/")
def root():
    return {"message": "Taskmate API is running", "version": "1.0.0"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
