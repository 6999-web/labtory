from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from database import get_db
from import_excel import import_excel_file
from schemas import ImportExcelResponse

router = APIRouter(tags=["import"])


@router.post("/api/import/excel", response_model=ImportExcelResponse)
async def import_excel(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
) -> ImportExcelResponse:
    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="uploaded file is empty")

    try:
        result = import_excel_file(content, db)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"invalid Excel file: {exc}") from exc

    return ImportExcelResponse(message="import finished", result=result)
