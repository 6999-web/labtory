from fastapi import APIRouter, Query

from mock.repository import MockRepository
from schemas import OverviewSummaryOut

router = APIRouter(tags=["overview"])
_repo = MockRepository()


@router.get("/api/overview/summary", response_model=OverviewSummaryOut)
def overview_summary() -> OverviewSummaryOut:
    return OverviewSummaryOut.model_validate(_repo.get_overview_summary())


@router.get("/api/overview/charts")
def overview_charts() -> dict:
    return _repo.get_overview_charts()
