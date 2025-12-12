from typing import Optional
from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    software_background: str
    hardware_background: str

class UserResponse(BaseModel):
    id: str # UUID will be converted to str
    email: EmailStr
    software_background: str
    hardware_background: str

    class Config:
        orm_mode = True # For SQLAlchemy ORM compatibility
