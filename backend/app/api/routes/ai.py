from fastapi import APIRouter
from app.schemas.ai import AIRequest, AIResponse
from app.core.services.ai_service import summarize_text

router = APIRouter()

@router.post("/summarize", response_model=AIResponse)
async def summarize(req: AIRequest):
    summary = await summarize_text(req.text)
    return AIResponse(summary=summary)