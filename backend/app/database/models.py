from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from .database import Base

class HistoryItem(Base):
    __tablename__ = "history"

    id = Column(Integer, primary_key=True, index=True)
    feature_type = Column(String, index=True)
    input_text = Column(Text)
    output_text = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
