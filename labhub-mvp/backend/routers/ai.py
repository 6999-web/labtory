from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ai_chat import answer_question
from database import get_db
from schemas import AiChatRequest, AiChatResponse

router = APIRouter(tags=["ai"])


@router.post("/api/ai/chat", response_model=AiChatResponse)
def ai_chat(request: AiChatRequest, db: Session = Depends(get_db)) -> AiChatResponse:
    return AiChatResponse(**answer_question(request.question, db))
