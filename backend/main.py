import uvicorn
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, SessionLocal, engine
from models import ContentItem
from schemas import (
    AnalyticsSummary,
    RecommendationResponse,
    RecommendationResult,
    SummaryResponse,
    TrendItem,
    ChartsResponse,
    ChartData,
)
from services.recommendation_engine import RecommendationEngine

app = FastAPI(title="Stream Intelligence Backend")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

recommender: RecommendationEngine | None = None


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def seed_database(db: Session, items):
    existing = db.query(ContentItem).count()
    if existing > 0:
        return

    seen_titles = set()
    for row in items:
        title = str(row.get('title', '')).strip()
        if not title or title in seen_titles:
            continue

        if db.query(ContentItem).filter_by(title=title).first() is not None:
            continue

        seen_titles.add(title)
        content_item = ContentItem(
            title=title,
            content_type=row.get('content_type', ''),
            genres=row.get('genres', ''),
            language=row.get('language', ''),
            release_year=int(row.get('release_year') or 0),
            rating=row.get('rating', ''),
            duration=row.get('duration', ''),
            description=row.get('description', ''),
            platform=row.get('platform', ''),
            director=row.get('director', ''),
            cast=row.get('cast', ''),
            country=row.get('country', ''),
            popularity=int(row.get('popularity', 0)),
            score=float(row.get('parsed_rating', 0.0)),
        )
        db.add(content_item)
    db.commit()


@app.on_event("startup")
def startup_event():
    global recommender
    Base.metadata.create_all(bind=engine)
    recommender = RecommendationEngine()
    with SessionLocal() as db:
        seed_database(db, recommender.df.to_dict('records'))


@app.get("/api/status")
def api_status():
    return {"status": "ok", "message": "Stream Intelligence backend is ready"}


@app.get("/api/dashboard/summary", response_model=SummaryResponse)
def dashboard_summary():
    if not recommender:
        raise HTTPException(status_code=500, detail="Recommender not initialized")
    return recommender.get_dashboard_summary()


@app.get("/api/dashboard/trends", response_model=list[TrendItem])
def dashboard_trends():
    if not recommender:
        raise HTTPException(status_code=500, detail="Recommender not initialized")
    return recommender.get_dashboard_trends()


@app.get("/api/dashboard/top-content", response_model=list[RecommendationResponse])
def dashboard_top_content(limit: int = Query(8, ge=1, le=20)):
    if not recommender:
        raise HTTPException(status_code=500, detail="Recommender not initialized")
    return recommender.get_top_content(limit)


@app.get("/api/recommendations", response_model=RecommendationResult)
def get_recommendations(
    title: str | None = None,
    limit: int = Query(10, ge=1, le=20),
    algorithm: str = Query('hybrid', regex='^(tfidf|nmf|hybrid)$')
):
    if not recommender:
        raise HTTPException(status_code=500, detail="Recommender not initialized")
    return recommender.get_recommendations(title=title, limit=limit, algorithm=algorithm)


@app.get("/api/analytics/summary", response_model=AnalyticsSummary)
def analytics_summary():
    if not recommender:
        raise HTTPException(status_code=500, detail="Recommender not initialized")
    return recommender.get_analytics_summary()


@app.get("/api/content/sample", response_model=list[RecommendationResponse])
def content_sample(limit: int = Query(12, ge=1, le=25)):
    if not recommender:
        raise HTTPException(status_code=500, detail="Recommender not initialized")
    return recommender.get_top_content(limit)


@app.get("/api/charts/data", response_model=ChartsResponse)
def get_charts_data():
    """Get chart data for matplotlib visualizations"""
    if not recommender:
        raise HTTPException(status_code=500, detail="Recommender not initialized")
    
    chart_data = recommender.get_chart_data()
    
    return ChartsResponse(
        platforms=ChartData(**chart_data['platforms']),
        genres=ChartData(**chart_data['genres']),
        content_types=ChartData(**chart_data['content_types']),
        rating_distribution=ChartData(**chart_data['rating_distribution']),
        year_trend=ChartData(**chart_data['year_trend']),
    )


@app.get("/api/algorithms/info")
def algorithms_info():
    """Get information about available algorithms"""
    return {
        "available_algorithms": [
            {
                "name": "TF-IDF Cosine Similarity",
                "type": "Content-Based Filtering",
                "description": "Uses TF-IDF vectorization to find semantically similar content",
                "use_case": "When user wants similar content based on text features"
            },
            {
                "name": "NMF Collaborative Filtering",
                "type": "Latent Factor Analysis",
                "description": "Non-negative Matrix Factorization to discover latent content patterns",
                "use_case": "For discovering hidden patterns in content relationships"
            },
            {
                "name": "Hybrid Recommendation",
                "type": "Ensemble Method",
                "description": "Combines TF-IDF (60%) and NMF (40%) for balanced recommendations",
                "use_case": "General-purpose recommendations combining both approaches"
            },
            {
                "name": "Popularity Ranking",
                "type": "Heuristic Method",
                "description": "Ranks content based on popularity score (rating × recency)",
                "use_case": "When no specific title is provided or for baseline comparison"
            }
        ]
    }


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
