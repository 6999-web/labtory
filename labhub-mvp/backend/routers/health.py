from fastapi import APIRouter

from app.config import get_settings
from schemas import HealthResponse

router = APIRouter(tags=["system"])


@router.get("/api/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    settings = get_settings()
    return HealthResponse(
        status="ok",
        message=f"labhub backend running ({settings.data_source} data)",
    )
