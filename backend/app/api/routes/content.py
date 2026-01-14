from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.section import Section
from app.schemas.section import SectionOut

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=dict)
def get_all_sections(db: Session = Depends(get_db)):
    sections = db.query(Section).all()
    result = {}
    for sec in sections:
        result[sec.slug] = sec.content
    return result
