import os
import time
from collections import defaultdict, deque

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

from app.routers.auth import router as auth_router
from app.routers.admin import router as admin_router
from app.routers.companies import router as companies_router
from app.routers.interview_experiences import router as interview_experiences_router
from app.routers.interview_questions import router as interview_questions_router
from app.routers.ai_assistant import router as ai_assistant_router
from app.seed_database import initialize_database


class RateLimitMiddleware(BaseHTTPMiddleware):
    limits = {
        "/ai-assistant": (12, 60),
        "/auth/login": (20, 60),
        "/auth/register": (10, 60),
    }

    def __init__(self, app):
        super().__init__(app)
        self._hits = defaultdict(deque)

    async def dispatch(self, request, call_next):
        path = request.url.path

        for prefix, (limit, window) in self.limits.items():
            if not path.startswith(prefix):
                continue

            forwarded = request.headers.get("x-forwarded-for", "")
            client_ip = (
                forwarded.split(",")[0].strip()
                or (request.client.host if request.client else "unknown")
            )

            now = time.time()
            bucket = self._hits[(client_ip, prefix)]

            while bucket and bucket[0] < now - window:
                bucket.popleft()

            if len(bucket) >= limit:
                return JSONResponse(
                    status_code=429,
                    content={
                        "detail": "Too many requests. Please try again in a minute."
                    },
                )

            bucket.append(now)
            break

        return await call_next(request)


app = FastAPI(
    title="Zorva API",
    description="College Placement Intelligence Platform",
    version="0.2.0",
)

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5177",
    "http://127.0.0.1:5177",
    "https://zorva-livid.vercel.app",
]

frontend_origins = os.getenv("FRONTEND_ORIGIN", "")

for origin in frontend_origins.split(","):
    origin = origin.strip().rstrip("/")
    if origin and origin not in allowed_origins:
        allowed_origins.append(origin)

app.add_middleware(RateLimitMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    # Allow any Vercel deployment/preview URL and any local dev port so
    # frontend deployments are never blocked by an origin mismatch.
    allow_origin_regex=(
        r"https://[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.vercel\.app"
        r"|http://(localhost|127\.0\.0\.1)(:\d+)?"
    ),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(companies_router)
app.include_router(auth_router)
app.include_router(admin_router)
app.include_router(interview_experiences_router)
app.include_router(interview_questions_router)
app.include_router(ai_assistant_router)


@app.on_event("startup")
def _bootstrap_database():
    try:
        initialize_database()
    except Exception as exc:  # noqa: BLE001
        print(f"[startup] Database initialization skipped/failed: {exc}")


@app.get("/")
def root():
    return {"message": "Welcome to Zorva API"}


@app.get("/health")
def health_check():
    return {"status": "ok"}