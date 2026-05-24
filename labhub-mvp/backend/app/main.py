from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from database import init_db
from routers import (
    achievements,
    activities,
    ai,
    devices,
    health,
    import_excel_router,
    overview,
    projects_dyn,
    screen,
    telemetry,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title="LabHub API",
        description="智芯数智中枢后端 — 适配 code-artifact 大屏接口",
        version=settings.app_version,
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health.router)
    app.include_router(telemetry.router)
    app.include_router(screen.router)
    app.include_router(overview.router)
    app.include_router(achievements.router)
    app.include_router(projects_dyn.router)
    app.include_router(activities.router)
    app.include_router(devices.router)
    app.include_router(ai.router)
    app.include_router(import_excel_router.router)

    return app


app = create_app()
