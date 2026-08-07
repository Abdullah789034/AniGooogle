from fastapi import APIRouter
from google import genai
from google.genai import types
import json
from fastapi import HTTPException, status
from google.genai.errors import ServerError
from fastapi import APIRouter,Depends
from google.genai.errors import ServerError
from app.db.dbconnect import get_db, Base, engine
from pydantic import BaseModel
from typing import List
from sqlalchemy.orm import Session
from app.db.models.anime import Anime
import httpx
import db
from dotenv import load_dotenv
load_dotenv()
import os


API_KEY = os.getenv("GEMINI_API_KEY")
router = APIRouter(prefix="/anime", tags=["anime"])
client= genai.Client(api_key=API_KEY)





# 1. Initialize the router (acting as your controller container)
router = APIRouter(prefix="/search", tags=["search"])

@router.get("/gemini/{query}")
async def gemini_search(query: str):
    try:
        response = await client.aio.models.generate_content(
            model="gemini-3.1-flash-lite",
            contents="List 5 anime similar to " + query + " in JSON format with name and underrated score only.",
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )
        data=json.loads(response.text)

        return {"message": "Searching anime using Gemini API", "data": data}
    except ServerError as e:
        # Handle 503 high demand gracefully
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Gemini API is currently overloaded. Please try again in a few seconds."
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred: {str(e)}"
        )