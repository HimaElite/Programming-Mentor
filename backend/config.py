import os
from pathlib import Path
from dotenv import load_dotenv

# Base Directory
BASE_DIR = Path(__file__).resolve().parent

# Load environment variables from backend/.env or root .env
env_path = BASE_DIR / ".env"
if env_path.exists():
    load_dotenv(dotenv_path=env_path)
else:
    load_dotenv()

# Configuration Settings
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "").strip()
GROQ_MODEL = os.environ.get("GROQ_MODEL", "openai/gpt-oss-120b").strip()
APP_API_KEY = os.environ.get("APP_API_KEY", "").strip()

# The browser UI is served from the same origin, so it cannot safely hold a secret.
# Enable this only when all API calls come from a trusted server-side proxy that
# injects the x-api-key header.
REQUIRE_API_KEY = os.environ.get("REQUIRE_API_KEY", "0").strip().lower() in ("1", "true", "yes")

ALLOWED_ORIGINS = [o.strip() for o in os.environ.get("ALLOWED_ORIGINS", "*").split(",") if o.strip()]
HOST = os.environ.get("HOST", "127.0.0.1")
PORT = int(os.environ.get("PORT", 8000))
