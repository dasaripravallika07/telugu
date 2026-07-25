from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.models import schemas
from app.services import ai_service
from app.database import database, models

router = APIRouter()

def save_history(db: Session, feature: str, input_t: str, output_t: str):
    db_item = models.HistoryItem(feature_type=feature, input_text=input_t, output_text=output_t)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)

@router.post("/translate", response_model=schemas.TranslationResponse)
async def translate(request: schemas.TranslationRequest, db: Session = Depends(database.get_db)):
    result = ai_service.translate_text(request.text)
    save_history(db, "translation", request.text, result)
    return schemas.TranslationResponse(translated_text=result)

@router.post("/transliterate", response_model=schemas.TransliterationResponse)
async def transliterate(request: schemas.TransliterationRequest, db: Session = Depends(database.get_db)):
    result = ai_service.transliterate_text(request.text)
    save_history(db, "transliteration", request.text, result)
    return schemas.TransliterationResponse(transliterated_text=result)

@router.post("/grammar-correct", response_model=schemas.GrammarResponse)
async def grammar_correct(request: schemas.GrammarRequest, db: Session = Depends(database.get_db)):
    result = ai_service.grammar_correct(request.text)
    save_history(db, "grammar", request.text, result.get("corrected_text", ""))
    return schemas.GrammarResponse(**result)

@router.post("/generate-caption", response_model=schemas.CaptionResponse)
async def generate_caption(request: schemas.CaptionRequest, db: Session = Depends(database.get_db)):
    result = ai_service.generate_caption(request.topic, request.tone)
    save_history(db, "caption", f"Topic: {request.topic}, Tone: {request.tone}", "\n".join(result.get("captions", [])))
    return schemas.CaptionResponse(**result)

@router.post("/summarize", response_model=schemas.SummaryResponse)
async def summarize(request: schemas.SummaryRequest, db: Session = Depends(database.get_db)):
    result = ai_service.summarize_text(request.text)
    save_history(db, "summarize", request.text[:100], result)
    return schemas.SummaryResponse(summary=result)

@router.get("/daily-word", response_model=schemas.DailyWordResponse)
async def get_daily_word():
    result = ai_service.get_daily_word()
    return schemas.DailyWordResponse(**result)

@router.get("/history", response_model=List[schemas.HistoryResponse])
async def get_history(db: Session = Depends(database.get_db), limit: int = 20):
    items = db.query(models.HistoryItem).order_by(models.HistoryItem.created_at.desc()).limit(limit).all()
    return items
