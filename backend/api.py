"""
Backward-compatible ASGI entry point.

Historically this module duplicated a subset of the API and required
APP_API_KEY on every request. It now simply re-exports the canonical app so
that both documented launch commands behave identically:

    uvicorn backend.main:app --port 8000
    uvicorn backend.api:app  --port 8000

Set REQUIRE_API_KEY=1 (with APP_API_KEY) to enforce a shared secret for
non-browser clients. See backend/routes/debug_routes.py.
"""

from backend.main import app

__all__ = ["app"]
