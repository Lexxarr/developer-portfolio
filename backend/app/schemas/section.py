from pydantic import BaseModel
from typing import Dict

class SectionBase(BaseModel):
    slug: str
    title: str
    content: Dict[str, dict]  # {"ru": {...}, "en": {...}}

class SectionCreate(SectionBase):
    pass

class SectionUpdate(SectionBase):
    pass

class SectionOut(SectionBase):
    id: int
    class Config:
        orm_mode = True
