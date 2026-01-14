from pydantic import BaseModel
from typing import Optional, Dict

class OrderCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str]
    description: Optional[str]
    files: Optional[Dict]

class OrderOut(OrderCreate):
    id: int
    status: str

    class Config:
        orm_mode = True
