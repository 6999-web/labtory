from fastapi import APIRouter

from mock.repository import MockRepository
from schemas import TelemetrySummaryOut

router = APIRouter(tags=["system"])
_repo = MockRepository()


@router.get("/api/telemetry/summary", response_model=TelemetrySummaryOut)
def telemetry_summary() -> TelemetrySummaryOut:
    return TelemetrySummaryOut.model_validate(_repo.get_telemetry_summary())
