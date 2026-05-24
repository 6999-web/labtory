from io import BytesIO
from typing import Any

from openpyxl import load_workbook
from sqlalchemy import func, select
from sqlalchemy.orm import Session

import models


ImportResult = dict[str, dict[str, Any]]


SHEET_CONFIG = {
    "papers": {
        "model": models.Paper,
        "required_name": "title",
        "fields": ("id", "title", "author", "type", "date", "authors", "abstract"),
    },
    "ip": {
        "model": models.IntellectualProperty,
        "required_name": "name",
        "fields": ("id", "name", "type", "code", "date", "author"),
    },
    "competitions": {
        "model": models.Competition,
        "required_name": "name",
        "fields": ("id", "name", "prize", "level", "date", "status"),
    },
    "projects": {
        "model": models.Project,
        "required_name": "name",
        "fields": (
            "id",
            "name",
            "leader",
            "type",
            "budget",
            "date",
            "status",
            "progress",
            "tech",
            "abstract",
        ),
    },
}


def import_excel_file(content: bytes, db: Session) -> ImportResult:
    workbook = load_workbook(BytesIO(content), data_only=True)
    result = _empty_result()

    for sheet_name, config in SHEET_CONFIG.items():
        if sheet_name not in workbook.sheetnames:
            result[sheet_name]["errors"].append(f"sheet '{sheet_name}' not found, skipped")
            continue

        _import_sheet(workbook[sheet_name], config, db, result[sheet_name])

    return result


def _empty_result() -> ImportResult:
    return {
        sheet_name: {"success": 0, "failed": 0, "errors": []}
        for sheet_name in SHEET_CONFIG
    }


def _import_sheet(sheet, config: dict[str, Any], db: Session, sheet_result: dict[str, Any]) -> None:
    rows = list(sheet.iter_rows(values_only=True))
    if not rows:
        sheet_result["errors"].append(f"sheet '{sheet.title}' is empty, skipped")
        return

    headers = _normalize_headers(rows[0])
    if not any(headers):
        sheet_result["errors"].append(f"sheet '{sheet.title}' has no header row, skipped")
        return

    for row_number, row in enumerate(rows[1:], start=2):
        if _is_empty_row(row):
            continue

        try:
            row_data = _row_to_dict(headers, row, config["fields"])
            _validate_row(row_data, config["required_name"])
            if config["model"] is models.Project:
                row_data["progress"] = _normalize_progress(row_data.get("progress"))
                row_data["tech"] = _normalize_text(row_data.get("tech"))

            _upsert_row(db, config["model"], row_data)
            sheet_result["success"] += 1
        except Exception as exc:
            db.rollback()
            sheet_result["failed"] += 1
            sheet_result["errors"].append(f"row {row_number}: {exc}")


def _normalize_headers(header_row: tuple[Any, ...]) -> list[str]:
    return [_normalize_text(value).lower() for value in header_row]


def _row_to_dict(headers: list[str], row: tuple[Any, ...], fields: tuple[str, ...]) -> dict[str, Any]:
    raw = {
        header: value
        for header, value in zip(headers, row)
        if header
    }
    return {
        field: _normalize_text(raw.get(field))
        for field in fields
    }


def _validate_row(row_data: dict[str, Any], required_name: str) -> None:
    if not row_data.get("id"):
        raise ValueError("id is required")
    if not row_data.get(required_name):
        raise ValueError(f"{required_name} is required")


def _normalize_progress(value: Any) -> int:
    if value in ("", None):
        return 0
    try:
        progress = int(float(value))
    except (TypeError, ValueError) as exc:
        raise ValueError("progress must be an integer from 0 to 100") from exc

    if progress < 0 or progress > 100:
        raise ValueError("progress must be an integer from 0 to 100")
    return progress


def _normalize_text(value: Any) -> str:
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip()


def _is_empty_row(row: tuple[Any, ...]) -> bool:
    return all(value is None or str(value).strip() == "" for value in row)


def _upsert_row(db: Session, model, row_data: dict[str, Any]) -> None:
    existing = db.get(model, row_data["id"])
    if existing:
        for field, value in row_data.items():
            setattr(existing, field, value)
    else:
        row_data["sort_order"] = _next_sort_order(db, model)
        db.add(model(**row_data))

    db.commit()


def _next_sort_order(db: Session, model) -> int:
    max_sort_order = db.scalar(select(func.max(model.sort_order)))
    if max_sort_order is None:
        return 0
    return max_sort_order + 1
