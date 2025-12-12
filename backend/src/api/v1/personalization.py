from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.src.dependencies import get_db
from backend.src.models.user import User
from backend.src.models.profile import Profile
from typing import Dict, Any
import httpx # New import

router = APIRouter()

# Subagent URL (can be configured via environment variable)
PERSONALIZATION_SUBAGENT_URL = "http://localhost:8001/personalize" # Assuming subagent runs on port 8001

async def get_personalized_content(chapter_id: str, user: User, db: Session) -> Dict[str, Any]:
    profile = db.query(Profile).filter(Profile.user_id == user.id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="User profile not found")

    # In a real scenario, you'd fetch the actual chapter content from a persistent store
    # For now, we'll use a placeholder.
    original_chapter_content = f"This is the original content for chapter {chapter_id}."

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                PERSONALIZATION_SUBAGENT_URL,
                json={
                    "chapter_content": original_chapter_content,
                    "user_profile": {
                        "software_background": profile.software_background,
                        "hardware_background": profile.hardware_background,
                    },
                },
            )
            response.raise_for_status() # Raise an exception for HTTP errors
            subagent_response = response.json()
            return {"content": subagent_response["personalized_content"]}
    except httpx.RequestError as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Personalization Subagent request failed: {exc}",
        )
    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=exc.response.status_code,
            detail=f"Personalization Subagent responded with error: {exc.response.text}",
        )


@router.post("/personalize/{chapter_id}")
async def personalize_chapter(chapter_id: str, db: Session = Depends(get_db)): # current_user: User = Depends(get_current_user) - will add later
    # Mock user for now, actual user will come from authentication
    mock_user = db.query(User).first() # Fetch any user for testing
    if not mock_user:
        raise HTTPException(status_code=404, detail="No users found in DB, please sign up first.")

    personalized_data = await get_personalized_content(chapter_id, mock_user, db)
    return personalized_data