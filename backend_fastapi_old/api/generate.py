import os
import uuid
import asyncio
from datetime import datetime
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks, Request
from ..models.schemas import MusicGenerationRequest, MusicHistory
from ..core.database import db
from .auth import get_current_user
from ..services.ai_service import generate_music_audio

router = APIRouter()

# Store files in a static directory
STATIC_AUDIO_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "static", "audio")
os.makedirs(STATIC_AUDIO_DIR, exist_ok=True)

async def get_optional_user(request: Request):
    auth_header = request.headers.get("Authorization")
    if not auth_header:
        return {"_id": "guest_user", "username": "Guest"}
    try:
        token = auth_header.split(" ")[1]
        user = await get_current_user(token)
        return user
    except:
        return {"_id": "guest_user", "username": "Guest"}

@router.post("/generate-music", response_model=MusicHistory)
async def generate_music(
    request: MusicGenerationRequest, 
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_optional_user)
):
    try:
        # We need a unique filename
        filename = f"{uuid.uuid4().hex}.wav"
        filepath = os.path.join(STATIC_AUDIO_DIR, filename)
        
        # Enhancing prompt with user selections
        full_prompt = f"{request.prompt}. Genre: {request.genre}. Mood: {request.mood}. Tempo: {request.bpm} BPM."
        
        # Run blocking AI generation in a threadpool to not block the FastAPI event loop
        loop = asyncio.get_event_loop()
        success = await loop.run_in_executor(None, generate_music_audio, full_prompt, request.duration, filepath)
        
        if not success:
            raise HTTPException(status_code=500, detail="Failed to generate audio")
            
        file_url = f"http://localhost:8000/static/audio/{filename}"
        
        # Save to database
        history_entry = {
            "user_id": str(current_user["_id"]),
            "prompt": request.prompt,
            "genre": request.genre,
            "mood": request.mood,
            "bpm": request.bpm,
            "file_url": file_url,
            "created_at": datetime.utcnow()
        }
        
        result = await db.db.history.insert_one(history_entry)
        history_entry["_id"] = str(result.inserted_id)
        
        return history_entry
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history")
async def get_history(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    cursor = db.db.history.find({"user_id": user_id}).sort("created_at", -1)
    history = await cursor.to_list(length=100)
    
    # Convert ObjectIds to string
    for item in history:
        item["_id"] = str(item["_id"])
        
    return history
