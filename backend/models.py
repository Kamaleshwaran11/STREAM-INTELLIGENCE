from sqlalchemy import Column, Float, Integer, String, Text
from database import Base

class ContentItem(Base):
    __tablename__ = 'content_items'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, unique=True, index=True, nullable=False)
    content_type = Column(String, index=True)
    genres = Column(String, index=True)
    language = Column(String)
    release_year = Column(Integer)
    rating = Column(String)
    duration = Column(String)
    description = Column(Text)
    platform = Column(String, index=True)
    director = Column(String)
    cast = Column(String)
    country = Column(String)
    popularity = Column(Integer, default=0)
    score = Column(Float, default=0.0)
