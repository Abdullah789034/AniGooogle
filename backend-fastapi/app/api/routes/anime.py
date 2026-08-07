# controllers/user_controller.py
from fastapi import APIRouter,Depends
from google import genai
from google.genai import types
import json
from fastapi import HTTPException, status
from google.genai.errors import ServerError
from app.db.dbconnect import get_db, Base, engine
from pydantic import BaseModel
from typing import List
from sqlalchemy.orm import Session
from app.db.models.anime import Anime
import httpx
from dotenv import load_dotenv
load_dotenv()
import os


API_KEY = os.getenv("GEMINI_API_KEY")
router = APIRouter(prefix="/anime", tags=["anime"])
client= genai.Client(api_key=API_KEY)

class AnimeItem(BaseModel):
    name: str
    underrated_score: float

class SaveAnimePayload(BaseModel):
    message: str
    data: List[AnimeItem]
    

@router.post("/save-anime", status_code=status.HTTP_201_CREATED)
async def save_anime(anime_data: SaveAnimePayload, db:Session = Depends(get_db)):
    try:
        skipped=0
        for anime in anime_data.data:
            exists= db.query(Anime).filter(Anime.name == anime.name).first()
            if exists:
                skipped+=1
                continue
            
            new_anime = Anime(name=anime.name, underrated_score=anime.underrated_score, image_url=anime.image_url if hasattr(anime, 'image_url') else None)
            db.add(new_anime)
        db.commit()
        return {"message": "Anime data saved successfully", "data": anime_data.data, "skipped": skipped}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while saving anime: {str(e)}"
        )

ANLIST_URL="https://graphql.anilist.co"
ANIME_QUERY="""
query ($search: String) {
  Media (search: $search, type: ANIME) {
    id
    title {
      romaji
    }
    coverImage {
      medium
    }
  }
}
"""

async def fetch_anime_img(anime_name: str):
    try:
        variables = {
            "search": anime_name
        }
        async with httpx.AsyncClient() as client:
            response = await client.post(ANLIST_URL, json={"query": ANIME_QUERY, "variables": variables})
        if response.status_code !=200:
            raise HTTPException(status_code=502, detail="Failed to connect to AniList")

        data = response.json()
        try:
            image_url = data["data"]["Media"]["coverImage"]["medium"]
        except (KeyError, TypeError):
            raise HTTPException(status_code=404, detail="Anime not found")
        return image_url
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while fetching anime image: {str(e)}"
        )

@router.get("/fetch-anime-img/{anime_name}")
async def get_anime_image(anime_name: str):
    image_url = await fetch_anime_img(anime_name)
    return {"anime_name": anime_name, "image_url": image_url}

@router.get("/underrated-anime")
async def get_underrated_anime(db: Session = Depends(get_db)):
    try:
        underrated_anime = (
            db.query(Anime)
            .order_by(Anime.underrated_score.desc())
            .limit(10)
            .all()
        )
        return {"message": "Top 10 underrated anime", "data": underrated_anime}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while fetching underrated anime: {str(e)}"
        )