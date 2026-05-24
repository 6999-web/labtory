from fastapi import APIRouter, HTTPException, Query

from mock.repository import MockRepository
from schemas import ActivitiesListOut, ActivitiesUpcomingOut

router = APIRouter(tags=["activities"])
_repo = MockRepository()

_like_counts: dict[str, int] = {}


@router.get("/api/activities", response_model=ActivitiesListOut)
def list_activities(
    category: str | None = None,
    q: str | None = None,
    limit: int | None = Query(None, ge=1, le=100),
    page: int = Query(1, ge=1),
    pageSize: int = Query(20, ge=1, le=100, alias="pageSize"),
) -> ActivitiesListOut:
    return ActivitiesListOut.model_validate(
        _repo.list_activities(category=category, q=q, limit=limit, page=page, page_size=pageSize)
    )


@router.get("/api/activities/stats")
def activities_stats() -> dict:
    return _repo.get_activities_stats()


@router.get("/api/activities/upcoming", response_model=ActivitiesUpcomingOut)
def activities_upcoming(limit: int = Query(5, ge=1, le=20)) -> ActivitiesUpcomingOut:
    return ActivitiesUpcomingOut.model_validate(_repo.get_activities_upcoming(limit))


@router.get("/api/activities/{activity_id}")
def activity_detail(activity_id: str) -> dict:
    row = _repo.get_activity(activity_id)
    if row is None:
        raise HTTPException(status_code=404, detail=f"activity '{activity_id}' not found")
    return row


@router.post("/api/activities/{activity_id}/like")
def activity_like(activity_id: str) -> dict:
    row = _repo.get_activity(activity_id)
    if row is None:
        raise HTTPException(status_code=404, detail=f"activity '{activity_id}' not found")
    base = row.get("likes", 0)
    _like_counts[activity_id] = _like_counts.get(activity_id, base) + 1
    return {"id": activity_id, "likes": _like_counts[activity_id]}


@router.get("/api/activities/{activity_id}/comments")
def activity_comments(activity_id: str) -> dict:
    if _repo.get_activity(activity_id) is None:
        raise HTTPException(status_code=404, detail=f"activity '{activity_id}' not found")
    return {
        "items": [
            {"id": "c1", "author": "研究生A", "content": "期待后续技术分享！", "time": "10:20"},
            {"id": "c2", "author": "李浩", "content": "现场演示非常精彩。", "time": "11:05"},
        ]
    }
