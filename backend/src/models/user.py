from sqlalchemy import Column, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

import uuid

from backend.src.models.base import Base # Importing Base from base.py


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)

    profile = relationship("Profile", back_populates="user", uselist=False)
    preferences = relationship("Preferences", back_populates="user", uselist=False)