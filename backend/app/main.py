from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .demos import commerce, enterprise, herbs, hospital, research

app = FastAPI(
    title="王宇畅作品集 Demo API",
    version="0.1.0",
    docs_url="/api/docs",
    redoc_url=None,
    openapi_url="/api/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://wangyuchang.icu",
        "https://www.wangyuchang.icu",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health", tags=["health"])
async def health() -> dict[str, str]:
    return {"status": "ok"}


for demo in (hospital, herbs, commerce, enterprise, research):
    app.include_router(demo.router, prefix="/api/projects")
