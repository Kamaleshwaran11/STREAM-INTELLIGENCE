# API Reference - Stream Intelligence

## Base URL
```
http://localhost:8000
```

## Authentication
Currently no authentication required. Ready for implementation.

---

## 📌 Health & Status Endpoints

### Check API Status
```
GET /api/status
```

**Response:**
```json
{
  "status": "ok",
  "message": "Stream Intelligence backend is ready"
}
```

**Status Codes:** 200 OK

---

## 📊 Dashboard Endpoints

### Get Dashboard Summary
```
GET /api/dashboard/summary
```

**Response:**
```json
{
  "total_titles": 11582,
  "avg_rating": 7.2,
  "active_users": 325504,
  "recommendations": 91,
  "algorithms_active": [
    "TF-IDF Cosine Similarity",
    "NMF Collaborative Filtering",
    "Hybrid Approach"
  ]
}
```

---

### Get Dashboard Trends
```
GET /api/dashboard/trends
```

**Response:**
```json
[
  {
    "label": "Views",
    "value": 463188,
    "delta": "+12%",
    "method": "Popularity Score"
  },
  {
    "label": "Playtime",
    "value": 645096,
    "delta": "+8%",
    "method": "Rating Based"
  },
  {
    "label": "New Users",
    "value": 70452,
    "delta": "+15%",
    "method": "Trend Analysis"
  }
]
```

---

### Get Top Content
```
GET /api/dashboard/top-content?limit=8
```

**Query Parameters:**
| Parameter | Type | Default | Range |
|-----------|------|---------|-------|
| limit | integer | 8 | 1-20 |

**Response:**
```json
[
  {
    "rank": 1,
    "title": "Breaking Bad",
    "platform": "Netflix",
    "genre": "Drama",
    "year": 2008,
    "score": 9.5,
    "rating": "TV-MA",
    "method": "Popularity Ranking"
  },
  {
    "rank": 2,
    "title": "Better Call Saul",
    "platform": "Netflix",
    "genre": "Drama",
    "year": 2015,
    "score": 8.9,
    "rating": "TV-MA",
    "method": "Popularity Ranking"
  }
]
```

---

## 🤖 Recommendation Endpoints

### Get Recommendations
```
GET /api/recommendations?title=Breaking%20Bad&algorithm=hybrid&limit=10
```

**Query Parameters:**
| Parameter | Type | Default | Options |
|-----------|------|---------|---------|
| title | string | null | Any title in database |
| algorithm | string | hybrid | tfidf, nmf, hybrid |
| limit | integer | 10 | 1-20 |

**Example Requests:**

**TF-IDF Method:**
```bash
GET /api/recommendations?title=Breaking%20Bad&algorithm=tfidf&limit=10
```

**NMF Method:**
```bash
GET /api/recommendations?title=Breaking%20Bad&algorithm=nmf&limit=10
```

**Hybrid Method (Recommended):**
```bash
GET /api/recommendations?title=Breaking%20Bad&algorithm=hybrid&limit=10
```

**Popularity (No title required):**
```bash
GET /api/recommendations?algorithm=popularity&limit=10
```

**Response (Hybrid):**
```json
{
  "algorithm": "Hybrid Recommendation",
  "algorithm_description": "Combines TF-IDF (60%) and NMF (40%) for balanced recommendations",
  "recommendations": [
    {
      "rank": 1,
      "title": "Better Call Saul",
      "platform": "Netflix",
      "genre": "Crime, Drama",
      "year": 2015,
      "score": 8.9,
      "rating": "TV-MA",
      "method": "Hybrid (Score: 0.892)"
    },
    {
      "rank": 2,
      "title": "The Wire",
      "platform": "HBO",
      "genre": "Drama, Crime",
      "year": 2002,
      "score": 9.3,
      "rating": "TV-MA",
      "method": "Hybrid (Score: 0.853)"
    }
  ],
  "confidence_score": 0.892,
  "reasoning": "Multi-factor analysis of Breaking Bad combining content and latent patterns",
  "input_title": "Breaking Bad",
  "method_breakdown": {
    "tfidf_weight": 0.6,
    "nmf_weight": 0.4
  }
}
```

**Response (TF-IDF):**
```json
{
  "algorithm": "TF-IDF Cosine Similarity",
  "algorithm_description": "Content-based filtering using TF-IDF vectorization and cosine similarity",
  "recommendations": [...],
  "confidence_score": 0.89,
  "reasoning": "Similar to Breaking Bad based on title, genres, description, and metadata",
  "input_title": "Breaking Bad"
}
```

**Response (NMF):**
```json
{
  "algorithm": "NMF Collaborative Filtering",
  "algorithm_description": "Non-negative Matrix Factorization for latent factor analysis",
  "recommendations": [...],
  "confidence_score": 0.91,
  "reasoning": "Based on latent factors derived from Breaking Bad and content patterns",
  "input_title": "Breaking Bad"
}
```

---

## 📈 Analytics Endpoints

### Get Analytics Summary
```
GET /api/analytics/summary
```

**Response:**
```json
{
  "platform_distribution": {
    "Netflix": 3421,
    "Prime": 2890,
    "Hotstar": 1654,
    "Sony LIV": 845,
    "Zee5": 721,
    "SunNXT": 451
  },
  "content_mix": {
    "TV Show": 5421,
    "Movie": 6161
  },
  "top_genres": [
    "Drama",
    "Comedy",
    "Action",
    "Thriller",
    "Romance",
    "Crime"
  ],
  "total_titles": 11582,
  "analysis_methods": {
    "platform_distribution": "Categorical count aggregation",
    "content_mix": "Type-based frequency analysis",
    "top_genres": "Genre ranking by occurrence"
  }
}
```

---

### Get Chart Data
```
GET /api/charts/data
```

**Response:**
```json
{
  "platforms": {
    "labels": ["Netflix", "Prime", "Hotstar", "Sony LIV", "Zee5", "SunNXT"],
    "values": [3421, 2890, 1654, 845, 721, 451],
    "algorithm": "Bar Chart - Platform Distribution"
  },
  "genres": {
    "labels": ["Drama", "Comedy", "Action", "Thriller", "Romance", "Crime"],
    "values": [2145, 1876, 1654, 1234, 987, 856],
    "algorithm": "Horizontal Bar Chart - Top Genres"
  },
  "content_types": {
    "labels": ["TV Show", "Movie"],
    "values": [5421, 6161],
    "algorithm": "Pie Chart - Content Type Distribution"
  },
  "rating_distribution": {
    "labels": ["5.0-6.0", "6.0-7.0", "7.0-8.0", "8.0-9.0", "9.0-10.0"],
    "values": [1200, 2100, 3400, 3200, 1682],
    "algorithm": "Histogram - Rating Distribution"
  },
  "year_trend": {
    "labels": ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024"],
    "values": [234, 289, 345, 412, 523, 678, 834, 945, 1023, 1145],
    "algorithm": "Line Chart - Content Release Trend"
  }
}
```

---

### Get Algorithm Information
```
GET /api/algorithms/info
```

**Response:**
```json
{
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
```

---

## 🎬 Content Endpoints

### Get Content Sample
```
GET /api/content/sample?limit=12
```

**Query Parameters:**
| Parameter | Type | Default | Range |
|-----------|------|---------|-------|
| limit | integer | 12 | 1-25 |

**Response:**
```json
[
  {
    "rank": 1,
    "title": "Breaking Bad",
    "platform": "Netflix",
    "genre": "Crime, Drama",
    "year": 2008,
    "score": 9.5,
    "rating": "TV-MA",
    "method": "Popularity Ranking"
  }
]
```

---

## 📋 Error Responses

### 500 Internal Server Error
```json
{
  "detail": "Recommender not initialized"
}
```

### 422 Validation Error
```json
{
  "detail": [
    {
      "loc": ["query", "limit"],
      "msg": "ensure this value is less than or equal to 20",
      "type": "value_error.number.not_le"
    }
  ]
}
```

---

## 🔄 Response Model Schemas

### ContentItemResponse
```json
{
  "id": 1,
  "title": "string",
  "content_type": "string",
  "genres": "string",
  "language": "string",
  "release_year": 0,
  "rating": "string",
  "duration": "string",
  "description": "string",
  "platform": "string",
  "director": "string",
  "cast": "string",
  "country": "string",
  "popularity": 0,
  "score": 0.0
}
```

### RecommendationResponse
```json
{
  "rank": 0,
  "title": "string",
  "platform": "string",
  "genre": "string",
  "year": 0,
  "score": 0.0,
  "rating": "string",
  "method": "string"
}
```

### RecommendationResult
```json
{
  "algorithm": "string",
  "algorithm_description": "string",
  "recommendations": [
    {
      "rank": 0,
      "title": "string",
      "platform": "string",
      "genre": "string",
      "year": 0,
      "score": 0.0,
      "rating": "string",
      "method": "string"
    }
  ],
  "confidence_score": 0.0,
  "reasoning": "string",
  "input_title": "string",
  "method_breakdown": {}
}
```

---

## 🧪 Testing with cURL

### Health Check
```bash
curl -X GET "http://localhost:8000/api/status"
```

### Get Dashboard Summary
```bash
curl -X GET "http://localhost:8000/api/dashboard/summary"
```

### Get Recommendations (Hybrid)
```bash
curl -X GET "http://localhost:8000/api/recommendations?title=Breaking%20Bad&algorithm=hybrid&limit=10"
```

### Get Recommendations (TF-IDF)
```bash
curl -X GET "http://localhost:8000/api/recommendations?title=Breaking%20Bad&algorithm=tfidf&limit=10"
```

### Get Trending Content
```bash
curl -X GET "http://localhost:8000/api/recommendations?algorithm=popularity&limit=10"
```

### Get Analytics
```bash
curl -X GET "http://localhost:8000/api/analytics/summary"
```

### Get Chart Data
```bash
curl -X GET "http://localhost:8000/api/charts/data"
```

### Get Algorithm Info
```bash
curl -X GET "http://localhost:8000/api/algorithms/info"
```

---

## 🧩 Testing with Python Requests

```python
import requests

BASE_URL = "http://localhost:8000"

# Health check
response = requests.get(f"{BASE_URL}/api/status")
print(response.json())

# Get recommendations
response = requests.get(
    f"{BASE_URL}/api/recommendations",
    params={
        "title": "Breaking Bad",
        "algorithm": "hybrid",
        "limit": 10
    }
)
print(response.json())

# Get analytics
response = requests.get(f"{BASE_URL}/api/analytics/summary")
print(response.json())
```

---

## 📚 Interactive API Documentation

Access Swagger UI:
```
http://localhost:8000/docs
```

Access ReDoc:
```
http://localhost:8000/redoc
```

---

## 🔐 Rate Limiting (Future)

Currently no rate limiting implemented. Ready for implementation.

Planned limits:
- 100 requests per minute per IP
- 1000 requests per hour per IP

---

## 📞 Support

For issues or questions about the API:
1. Check the error response details
2. Review ML_ALGORITHMS.md for algorithm information
3. Check SETUP_GUIDE.md for troubleshooting

---

**API Version**: 1.0  
**Last Updated**: June 2026
