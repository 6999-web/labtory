from __future__ import annotations

from sqlalchemy.orm import Session

import crud
from app.config import get_settings
from mock.repository import MockRepository
from schemas import (
    CompetitionOut,
    IntellectualPropertyOut,
    PaperOut,
    ProjectOut,
    ScreenDataResponse,
)

_mock = MockRepository()


def get_screen_data(db: Session | None = None) -> ScreenDataResponse:
    if get_settings().use_mock:
        data = _mock.get_screen_data()
        return ScreenDataResponse(
            papersDatabase=[PaperOut.model_validate(p) for p in data["papersDatabase"]],
            ipDatabase=[IntellectualPropertyOut.model_validate(i) for i in data["ipDatabase"]],
            compDatabase=[CompetitionOut.model_validate(c) for c in data["compDatabase"]],
            projectsDatabase=[ProjectOut.model_validate(p) for p in data["projectsDatabase"]],
        )

    assert db is not None
    papers = crud.get_papers(db)
    ips = crud.get_intellectual_property(db)
    competitions = crud.get_competitions(db)
    projects = crud.get_projects(db)
    return ScreenDataResponse(
        papersDatabase=[PaperOut.model_validate(paper) for paper in papers],
        ipDatabase=[IntellectualPropertyOut.model_validate(item) for item in ips],
        compDatabase=[CompetitionOut.model_validate(competition) for competition in competitions],
        projectsDatabase=[ProjectOut.model_validate(project) for project in projects],
    )


def list_papers(db: Session | None = None) -> list[PaperOut]:
    if get_settings().use_mock:
        return [PaperOut.model_validate(p) for p in _mock.get_papers()]
    assert db is not None
    return [PaperOut.model_validate(paper) for paper in crud.get_papers(db)]


def list_ip(db: Session | None = None) -> list[IntellectualPropertyOut]:
    if get_settings().use_mock:
        return [IntellectualPropertyOut.model_validate(i) for i in _mock.get_intellectual_property()]
    assert db is not None
    return [IntellectualPropertyOut.model_validate(item) for item in crud.get_intellectual_property(db)]


def list_competitions(db: Session | None = None) -> list[CompetitionOut]:
    if get_settings().use_mock:
        return [CompetitionOut.model_validate(c) for c in _mock.get_competitions()]
    assert db is not None
    return [CompetitionOut.model_validate(c) for c in crud.get_competitions(db)]


def list_projects(db: Session | None = None) -> list[ProjectOut]:
    if get_settings().use_mock:
        return [ProjectOut.model_validate(p) for p in _mock.get_projects()]
    assert db is not None
    return [ProjectOut.model_validate(p) for p in crud.get_projects(db)]
