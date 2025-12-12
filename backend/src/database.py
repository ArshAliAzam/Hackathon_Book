from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession

from backend.src.config import settings

# Synchronous engine for Alembic
# SQLALCHEMY_DATABASE_URL = settings.DATABASE_URL.replace("postgresql+asyncpg", "postgresql")
SQLALCHEMY_DATABASE_URL = settings.DATABASE_URL.replace("+asyncpg", "") # Remove +asyncpg for synchronous engine

engine = create_engine(
    SQLALCHEMY_DATABASE_URL
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Asynchronous engine for FastAPI
ASYNC_SQLALCHEMY_DATABASE_URL = settings.DATABASE_URL

async_engine = create_async_engine(
    ASYNC_SQLALCHEMY_DATABASE_URL,
    echo=True, # Set to False in production
)
AsyncSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=async_engine, class_=AsyncSession)

Base = declarative_base() # This is already defined in models/base.py, but keeping here for alembic

# Dependency to get a synchronous database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Dependency to get an asynchronous database session
async def get_async_db():
    async with AsyncSessionLocal() as session:
        yield session