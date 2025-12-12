import logging
from fastapi import FastAPI
from backend.src.api.v1 import auth
from backend.src.api.v1 import personalization
from backend.src.api.v1 import translation # New import
from backend.src.config import settings
from backend.src.dependencies import get_db # Import get_db from dependencies.py

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(personalization.router, prefix="/api/v1", tags=["personalization"])
app.include_router(translation.router, prefix="/api/v1", tags=["translation"]) # New router

@app.get("/")
async def root():
    logger.info("Root endpoint accessed.")
    return {"message": "Welcome to the AI/Spec-Driven Docusaurus Book Backend!"}

