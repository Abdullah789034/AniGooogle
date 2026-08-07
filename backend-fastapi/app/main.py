import sys
from pathlib import Path
sys.path.append(str(Path(__file__).resolve().parent))
from fastapi import FastAPI,Depends
from db.dbconnect import get_db, Base, engine
from sqlalchemy.orm import Session
from api.routes.anime import router as anime_router
from api.routes.search import router as search_router

Base.metadata.create_all(bind=engine)
app = FastAPI()


@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/db-status")
async def db_status(db: Session = Depends(get_db)):
    try:
        if(get_db() is not None):
            return {"status": "Database connection successful", "database_url": str(engine.url)}
    except Exception as e:
        return {"status": "Database connection failed", "error": str(e)}
    
app.include_router(anime_router)
app.include_router(search_router)