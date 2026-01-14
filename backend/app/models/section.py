from sqlalchemy import Column, Integer, String, JSON, DateTime
from sqlalchemy.sql import func
from app.core.database import Base

class Section(Base):
    __tablename__ = "sections"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String, unique=True, index=True)  # home, portfolio, about
    title = Column(String, nullable=False)
    content = Column(JSON, nullable=False)  # мультиязычный контент {ru: {...}, en: {...}}
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
