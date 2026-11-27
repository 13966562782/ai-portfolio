"""Cloudflare entry point. The ASGI app also runs locally with Uvicorn."""

from workers import asgi

from app.main import app

Default = asgi.entrypoint(app)
