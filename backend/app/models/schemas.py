from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class TranslationRequest(BaseModel):
    text: str

class TranslationResponse(BaseModel):
    translated_text: str

class TransliterationRequest(BaseModel):
    text: str

class TransliterationResponse(BaseModel):
    transliterated_text: str

class GrammarRequest(BaseModel):
    text: str

class GrammarResponse(BaseModel):
    corrected_text: str
    explanation: str

class CaptionRequest(BaseModel):
    topic: str
    tone: str = "casual"

class CaptionResponse(BaseModel):
    captions: List[str]

class SummaryRequest(BaseModel):
    text: str

class SummaryResponse(BaseModel):
    summary: str

class DailyWordResponse(BaseModel):
    telugu_word: str
    english_meaning: str
    example: str

class HistoryResponse(BaseModel):
    id: int
    feature_type: str
    input_text: str
    output_text: str
    created_at: datetime
    
    class Config:
        from_attributes = True
