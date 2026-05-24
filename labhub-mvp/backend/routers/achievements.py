from fastapi import APIRouter, Query

from mock.repository import MockRepository
from schemas import BlockchainFeedOut, FooterContextOut

router = APIRouter(tags=["achievements"])
_repo = MockRepository()


@router.get("/api/achievements/summary")
def achievements_summary() -> dict:
    return _repo.get_achievements_summary()


@router.get("/api/footer-context", response_model=FooterContextOut)
def footer_context(
    tab: str = Query(..., description="overview | achievements | ..."),
    subTab: str | None = Query(None, alias="subTab"),
) -> FooterContextOut:
    return FooterContextOut.model_validate(_repo.get_footer_context(tab, subTab))


@router.get("/api/blockchain/feed", response_model=BlockchainFeedOut)
def blockchain_feed(limit: int = Query(20, ge=1, le=100)) -> BlockchainFeedOut:
    return BlockchainFeedOut.model_validate(_repo.get_blockchain_feed(limit))
