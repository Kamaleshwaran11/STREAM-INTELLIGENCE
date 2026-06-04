from typing import List, Optional, Dict, Any
from pydantic import BaseModel

class ContentItemBase(BaseModel):
    title: str
    content_type: Optional[str] = None
    genres: Optional[str] = None
    language: Optional[str] = None
    release_year: Optional[int] = None
    rating: Optional[str] = None
    duration: Optional[str] = None
    description: Optional[str] = None
    platform: Optional[str] = None
    director: Optional[str] = None
    cast: Optional[str] = None
    country: Optional[str] = None
    popularity: Optional[int] = 0
    score: Optional[float] = 0.0

class ContentItemResponse(ContentItemBase):
    id: int

    class Config:
        from_attributes = True

class SummaryResponse(BaseModel):
    total_titles: int
    avg_rating: float
    active_users: int
    recommendations: int
    algorithms_active: Optional[List[str]] = None

class TrendItem(BaseModel):
    label: str
    value: int
    delta: str
    method: Optional[str] = None

class AnalyticsSummary(BaseModel):
    platform_distribution: dict
    content_mix: dict
    top_genres: List[str]
    total_titles: int
    analysis_methods: Optional[Dict[str, str]] = None

class RecommendationResponse(BaseModel):
    rank: Optional[int] = None
    title: str
    platform: str
    genre: Optional[str] = None
    year: Optional[int] = None
    score: Optional[float] = None
    rating: Optional[str] = None
    method: Optional[str] = None

class RecommendationResult(BaseModel):
    algorithm: str
    algorithm_description: str
    recommendations: List[RecommendationResponse]
    confidence_score: float
    reasoning: str
    input_title: Optional[str] = None
    method_breakdown: Optional[Dict[str, Any]] = None

class ChartData(BaseModel):
    labels: List[str]
    values: List[int]
    algorithm: str

class ChartsResponse(BaseModel):
    platforms: ChartData
    genres: ChartData
    content_types: ChartData
    rating_distribution: ChartData
    year_trend: ChartData
