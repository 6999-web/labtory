from sqlalchemy import inspect, select
from sqlalchemy.orm import Session

import models
from seed_data import (
    SEED_COMPETITIONS,
    SEED_INTELLECTUAL_PROPERTY,
    SEED_PAPERS,
    SEED_PROJECTS,
)


ACHIEVEMENT_TABLES = (
    models.Project.__table__,
    models.Competition.__table__,
    models.IntellectualProperty.__table__,
    models.Paper.__table__,
)


def _column_type(db: Session, table_name: str, column_name: str) -> str:
    columns = inspect(db.get_bind()).get_columns(table_name)
    for column in columns:
        if column["name"] == column_name:
            return str(column["type"]).upper()
    return ""


def _schema_requires_rebuild(db: Session) -> bool:
    inspector = inspect(db.get_bind())
    table_names = set(inspector.get_table_names())
    required_tables = {table.name for table in ACHIEVEMENT_TABLES}
    if not required_tables.issubset(table_names):
        return False

    competition_id_type = _column_type(db, "competitions", "id")
    project_tech_type = _column_type(db, "projects", "tech")
    return "INT" in competition_id_type or "TEXT" not in project_tech_type


def _rebuild_achievement_tables(db: Session) -> None:
    bind = db.get_bind()
    db.rollback()
    for table in ACHIEVEMENT_TABLES:
        table.drop(bind=bind, checkfirst=True)
    for table in reversed(ACHIEVEMENT_TABLES):
        table.create(bind=bind, checkfirst=True)


def _competition_seed_row(row: dict, index: int) -> dict:
    data = dict(row)
    data.setdefault("id", f"c{index + 1}")
    return data


def _project_seed_row(row: dict) -> dict:
    data = dict(row)
    tech = data.get("tech", "")
    if isinstance(tech, list):
        data["tech"] = ",".join(tech)
    return data


def seed_database(db: Session) -> None:
    if _schema_requires_rebuild(db):
        _rebuild_achievement_tables(db)

    if db.scalar(select(models.Paper).limit(1)) is not None:
        return

    for i, row in enumerate(SEED_PAPERS):
        db.add(models.Paper(**row, sort_order=i))

    for i, row in enumerate(SEED_INTELLECTUAL_PROPERTY):
        db.add(models.IntellectualProperty(**row, sort_order=i))

    for i, row in enumerate(SEED_COMPETITIONS):
        db.add(models.Competition(**_competition_seed_row(row, i), sort_order=i))

    for i, row in enumerate(SEED_PROJECTS):
        db.add(models.Project(**_project_seed_row(row), sort_order=i))

    db.commit()


def get_papers(db: Session) -> list[models.Paper]:
    return list(
        db.scalars(select(models.Paper).order_by(models.Paper.sort_order)).all()
    )


def get_intellectual_property(db: Session) -> list[models.IntellectualProperty]:
    return list(
        db.scalars(
            select(models.IntellectualProperty).order_by(
                models.IntellectualProperty.sort_order
            )
        ).all()
    )


def get_competitions(db: Session) -> list[models.Competition]:
    return list(
        db.scalars(
            select(models.Competition).order_by(models.Competition.sort_order)
        ).all()
    )


def get_projects(db: Session) -> list[models.Project]:
    return list(
        db.scalars(select(models.Project).order_by(models.Project.sort_order)).all()
    )
