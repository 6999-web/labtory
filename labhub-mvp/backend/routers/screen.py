from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from schemas import (
    CompetitionOut,
    IntellectualPropertyOut,
    PaperOut,
    ProjectOut,
    ScreenDataResponse,
)
from services import screen_service

router = APIRouter(tags=["screen", "achievements"])


@router.get("/api/papers", response_model=list[PaperOut])
def get_papers(db: Session = Depends(get_db)) -> list[PaperOut]:
    return screen_service.list_papers(db)


@router.get("/api/ip", response_model=list[IntellectualPropertyOut])
def get_intellectual_property(db: Session = Depends(get_db)) -> list[IntellectualPropertyOut]:
    return screen_service.list_ip(db)


@router.get("/api/competitions", response_model=list[CompetitionOut])
def get_competitions(db: Session = Depends(get_db)) -> list[CompetitionOut]:
    return screen_service.list_competitions(db)


@router.get("/api/projects", response_model=list[ProjectOut])
def get_projects(db: Session = Depends(get_db)) -> list[ProjectOut]:
    return screen_service.list_projects(db)


@router.get("/api/screen-data", response_model=ScreenDataResponse)
def get_screen_data(db: Session = Depends(get_db)) -> ScreenDataResponse:
    return screen_service.get_screen_data(db)
