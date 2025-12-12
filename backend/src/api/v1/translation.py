from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.src.dependencies import get_db
from backend.src.models.user import User # Assuming current_user is obtained from JWT token
from typing import Dict, Any
import httpx
from pydantic import BaseModel

router = APIRouter()

class TranslationRequest(BaseModel):
    target_language: str

class FullBookTranslationRequest(BaseModel):
    target_language: str # Should be 'ur-roman'

# Subagent URL (can be configured via environment variable)
TRANSLATION_SUBAGENT_URL = "http://localhost:8002/translate" # Assuming subagent runs on port 8002
FULL_BOOK_TRANSLATION_SUBAGENT_URL = "http://localhost:8003/translate-book" # Assuming a separate subagent for full book

async def get_translated_content(chapter_id: str, target_language: str, user: User, db: Session) -> Dict[str, Any]:
    # In a real scenario, this would involve:
    # 1. Fetching the original chapter content based on chapter_id
    # 2. Calling the Gemini Translation Subagent with chapter content and target_language
    # 3. Returning the translated content
    
    # For now, we'll use a placeholder.
    original_chapter_content = f"This is the original content for chapter {chapter_id}."

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                TRANSLATION_SUBAGENT_URL,
                json={
                    "chapter_content": original_chapter_content,
                    "target_language": target_language,
                },
            )
            response.raise_for_status() # Raise an exception for HTTP errors
            subagent_response = response.json()
            return {"content": subagent_response["translated_content"]}
    except httpx.RequestError as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Translation Subagent request failed: {exc}",
        )
    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=exc.response.status_code,
            detail=f"Translation Subagent responded with error: {exc.response.text}",
        )


@router.post("/translate/{chapter_id}")
async def translate_chapter(chapter_id: str, request: TranslationRequest, db: Session = Depends(get_db)): # current_user: User = Depends(get_current_user) - will add later
    # Mock user for now, actual user will come from authentication
    mock_user = db.query(User).first() # Fetch any user for testing
    if not mock_user:
        raise HTTPException(status_code=404, detail="No users found in DB, please sign up first.")

    translated_data = await get_translated_content(chapter_id, request.target_language, mock_user, db)
    return translated_data

@router.post("/translate-book", status_code=status.HTTP_202_ACCEPTED)
async def translate_full_book(request: FullBookTranslationRequest, db: Session = Depends(get_db)):
    # In a real scenario, this would trigger an asynchronous job
    # to translate all chapters of the book and store them.
    # For now, we'll simulate the call to a subagent.
    
    # Mock user for now, actual user will come from authentication
    mock_user = db.query(User).first() # Fetch any user for testing
    if not mock_user:
        raise HTTPException(status_code=404, detail="No users found in DB, please sign up first.")

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                FULL_BOOK_TRANSLATION_SUBAGENT_URL,
                json={
                    "target_language": request.target_language,
                    "user_id": str(mock_user.id) # Pass user_id for potential personalization within full book translation
                },
            )
            response.raise_for_status()
            return {"message": "Full book translation process initiated."}
    except httpx.RequestError as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Full book translation subagent request failed: {exc}",
        )
    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=exc.response.status_code,
            detail=f"Full book translation subagent responded with error: {exc.response.text}",
        )