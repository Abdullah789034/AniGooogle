from sqlalchemy import Column, Integer, String
from db.dbconnect import Base

class Anime(Base):
    __tablename__ = "anime"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    underrated_score = Column(Integer, index=True)
    image_url = Column(String)
