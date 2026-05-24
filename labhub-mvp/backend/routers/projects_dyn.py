from fastapi import APIRouter, HTTPException, Query

from mock.repository import MockRepository
from schemas import ProjectBudgetOut, ProjectKanbanOut, ProjectLogsOut, ProjectTeamOut

router = APIRouter(tags=["projects"])
_repo = MockRepository()


def _ensure_project(project_id: str) -> None:
    if _repo.get_project(project_id) is None:
        raise HTTPException(status_code=404, detail=f"project '{project_id}' not found")


@router.get("/api/projects/{project_id}/kanban", response_model=ProjectKanbanOut)
def project_kanban(project_id: str) -> ProjectKanbanOut:
    _ensure_project(project_id)
    return ProjectKanbanOut.model_validate(_repo.get_project_kanban(project_id))


@router.get("/api/projects/{project_id}/logs", response_model=ProjectLogsOut)
def project_logs(project_id: str, limit: int = Query(50, ge=1, le=200)) -> ProjectLogsOut:
    _ensure_project(project_id)
    return ProjectLogsOut.model_validate(_repo.get_project_logs(project_id, limit))


@router.get("/api/projects/{project_id}/team", response_model=ProjectTeamOut)
def project_team(project_id: str) -> ProjectTeamOut:
    _ensure_project(project_id)
    return ProjectTeamOut.model_validate(_repo.get_project_team(project_id))


@router.get("/api/projects/{project_id}/budget", response_model=ProjectBudgetOut)
def project_budget(project_id: str) -> ProjectBudgetOut:
    _ensure_project(project_id)
    return ProjectBudgetOut.model_validate(_repo.get_project_budget(project_id))
