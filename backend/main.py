import os
import sys
from pathlib import Path

# Ensure project root is in sys.path so 'backend' package imports work cleanly
ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from backend import config
from backend.routes.debug_routes import router as debug_router

# Initialize FastAPI application
app = FastAPI(
    title="Debugging Detective API",
    description="Interactive AI Programming Mentor upholding User Control and Agency in Python education.",
    version="1.0.0"
)

# Configure CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.ALLOWED_ORIGINS if config.ALLOWED_ORIGINS != ["*"] else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Endpoints under /api and root
app.include_router(debug_router, prefix="/api")
app.include_router(debug_router)

# Mount frontend directory for static web serving
frontend_dir = Path(__file__).resolve().parent.parent / "frontend"
if frontend_dir.exists():
    app.mount("/", StaticFiles(directory=str(frontend_dir), html=True), name="frontend")


if __name__ == "__main__":
    import uvicorn
    print(f"Starting Debugging Detective server on http://{config.HOST}:{config.PORT}...")
    uvicorn.run("backend.main:app", host=config.HOST, port=config.PORT, reload=True, app_dir=str(ROOT_DIR))
