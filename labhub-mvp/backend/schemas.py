import json

from pydantic import BaseModel, ConfigDict, Field, field_validator


class HealthResponse(BaseModel):
    status: str = Field(..., examples=["ok"])
    message: str = Field(..., examples=["labhub backend running"])


class PaperOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    title: str
    author: str
    type: str
    date: str
    authors: str
    abstract: str


class IntellectualPropertyOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    type: str
    code: str
    date: str
    author: str


class CompetitionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    prize: str
    date: str
    level: str
    status: str
    project: str | None = None
    leader: str | None = None
    issuer: str | None = None
    desc: str | None = None

    @field_validator("id", mode="before")
    @classmethod
    def normalize_id(cls, value):
        if isinstance(value, int):
            return f"c{value}"
        return value


class ProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    leader: str
    type: str
    budget: str
    date: str
    status: str
    progress: int = Field(..., ge=0, le=100)
    tech: list[str]
    abstract: str

    @field_validator("tech", mode="before")
    @classmethod
    def split_tech_stack(cls, value):
        if isinstance(value, str):
            text = value.strip()
            if text.startswith("["):
                try:
                    loaded = json.loads(text)
                except json.JSONDecodeError:
                    loaded = None
                if isinstance(loaded, list):
                    return [str(item).strip() for item in loaded if str(item).strip()]
            return [item.strip() for item in value.split(",") if item.strip()]
        if value is None:
            return []
        return value


class ScreenDataResponse(BaseModel):
    papersDatabase: list[PaperOut]
    ipDatabase: list[IntellectualPropertyOut]
    compDatabase: list[CompetitionOut]
    projectsDatabase: list[ProjectOut]


class ImportSheetResult(BaseModel):
    success: int
    failed: int
    errors: list[str]


class ImportExcelResponse(BaseModel):
    message: str
    result: dict[str, ImportSheetResult]


class AiChatRequest(BaseModel):
    question: str = Field(..., min_length=1)


class AiChatResponse(BaseModel):
    answer: str
    intent: str
    sources: list[dict[str, str]]


# —— 页面级 mock API（与 code-artifact/docs 对齐）——


class OverviewSummaryOut(BaseModel):
    projectsTotal: int
    projectsWeeklyDelta: int
    achievementsTotal: int
    achievementsWeeklyDelta: int
    activitiesTotal: int
    activitiesWeeklyDelta: int
    weeklyFeedCount: int
    devicesOnline: int
    devicesTotal: int
    onlineRatePercent: int
    roomsUsing: int
    roomsVacant: int
    roomsTotal: int


class ActivitiesListOut(BaseModel):
    items: list[dict]
    total: int


class ActivitiesUpcomingOut(BaseModel):
    items: list[dict]


class ProjectKanbanOut(BaseModel):
    projectId: str
    columns: list[dict]


class ProjectLogsOut(BaseModel):
    items: list[dict]


class ProjectTeamOut(BaseModel):
    members: list[dict]


class ProjectBudgetOut(BaseModel):
    total: str
    spent: str
    categories: list[dict]


class DevicesTwinOut(BaseModel):
    devices: dict[str, dict]


class SpaceEnvironmentOut(BaseModel):
    spaceId: str
    temperature: float
    humidity: float
    co2Ppm: int
    powerLoadKw: float
    updatedAt: str


class DeviceAlertsOut(BaseModel):
    items: list[dict]


class TelemetrySummaryOut(BaseModel):
    indoorTempC: float
    pingMs: int
    networkStatus: str
    systemLabel: str


class BlockchainFeedOut(BaseModel):
    items: list[dict]


class FooterContextOut(BaseModel):
    tab: str
    subTab: str | None = None
    mode: str
    items: list[dict]
