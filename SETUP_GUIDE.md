# Quick Start Guide - Stream Intelligence

## 🚀 Get Started in 5 Minutes

### Prerequisites Check
Before starting, ensure you have:
- Python 3.9+
- Node.js 18+
- pip (Python package manager)
- npm (Node package manager)

Check versions:
```bash
python --version
node --version
npm --version
```

---

## 📦 Backend Setup (Python/FastAPI)

### Step 1: Open Terminal in Backend Directory
```bash
cd backend
```

### Step 2: Create Virtual Environment
```bash
# Windows
python -m venv .venv
.venv\Scripts\activate

# macOS/Linux
python3 -m venv .venv
source .venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Start Backend Server
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**Backend is ready!** ✅  
Visit: http://localhost:8000/docs (Swagger UI)

---

## 🎨 Frontend Setup (React/Vite)

### Step 1: Open New Terminal in Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

**Expected Output:**
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**Frontend is ready!** ✅  
Visit: http://localhost:5173

---

## 🧪 Test the Application

### Test Backend Health
```bash
curl http://localhost:8000/api/status
```

**Expected Response:**
```json
{
  "status": "ok",
  "message": "Stream Intelligence backend is ready"
}
```

### Test Recommendations API
```bash
curl "http://localhost:8000/api/recommendations?title=Breaking%20Bad&algorithm=hybrid&limit=5"
```

### Access Swagger Documentation
Open browser and go to: `http://localhost:8000/docs`

### Access Frontend
Open browser and go to: `http://localhost:5173`

---

## 🎯 Key API Endpoints

### Dashboard
- `GET /api/status` - Health check
- `GET /api/dashboard/summary` - Dashboard metrics
- `GET /api/dashboard/trends` - Trend data
- `GET /api/dashboard/top-content` - Top content (with algorithms)

### Recommendations (Main Feature)
- `GET /api/recommendations` - Get recommendations
  - Query params: `title`, `algorithm` (tfidf/nmf/hybrid), `limit`
  - Example: `/api/recommendations?title=Breaking%20Bad&algorithm=hybrid&limit=10`

### Analytics
- `GET /api/analytics/summary` - Analytics data
- `GET /api/charts/data` - Chart data for visualizations
- `GET /api/algorithms/info` - Algorithm information

### Content
- `GET /api/content/sample` - Sample content

---

## 📊 Available Algorithms

### 1. TF-IDF Cosine Similarity
```bash
curl "http://localhost:8000/api/recommendations?title=Breaking%20Bad&algorithm=tfidf&limit=10"
```
**Best for**: Content similarity based on text features

### 2. NMF Collaborative Filtering
```bash
curl "http://localhost:8000/api/recommendations?title=Breaking%20Bad&algorithm=nmf&limit=10"
```
**Best for**: Discovering hidden patterns

### 3. Hybrid Recommendation (Recommended!)
```bash
curl "http://localhost:8000/api/recommendations?title=Breaking%20Bad&algorithm=hybrid&limit=10"
```
**Best for**: Balanced, high-quality recommendations

### 4. Popularity Ranking
```bash
curl "http://localhost:8000/api/recommendations?algorithm=popularity&limit=10"
```
**Best for**: Trending and popular content

---

## 📝 Common Tasks

### Add New CSV Data
1. Place CSV file in `CSV/ott_datasets/data/`
2. Ensure columns: title, platform, genres, rating, etc.
3. Restart backend server

### Clean Database
1. Delete `stream_intelligence.db` (if exists)
2. Restart backend - database will auto-initialize

### View API Documentation
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Check Backend Logs
Look at terminal where backend is running for detailed logs

### Debug Frontend Issues
- Check browser console: F12 or Ctrl+Shift+I
- Check network tab for API calls
- Frontend logs also appear in terminal

---

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check if port 8000 is already in use
# Kill the process or use different port:
uvicorn main:app --reload --host 0.0.0.0 --port 8001
```

### Frontend Won't Start
```bash
# Check if port 5173 is already in use
# Clear npm cache and reinstall
npm cache clean --force
npm install
npm run dev
```

### Module Import Errors
```bash
# Ensure virtual environment is activated
# Reinstall requirements
pip install -r requirements.txt --force-reinstall
```

### Database Issues
```bash
# Delete and recreate database
rm stream_intelligence.db
# Restart backend
```

### CSV Data Not Loading
```bash
# Ensure CSV file exists in: CSV/ott_datasets/data/
# Check file name matches in code
# Verify CSV format is correct
```

---

## 📚 Documentation Files

- **README.md** - Full project overview
- **ML_ALGORITHMS.md** - Detailed algorithm explanation
- **SETUP_GUIDE.md** - This file
- **API_REFERENCE.md** - API documentation (if available)

---

## 🔗 Useful Links

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Scikit-learn Docs](https://scikit-learn.org/)
- [SQLAlchemy Docs](https://docs.sqlalchemy.org/)

---

## 💡 Next Steps

1. ✅ Start both backend and frontend
2. ✅ Test health endpoints
3. ✅ Try different recommendation algorithms
4. ✅ View analytics and charts
5. ✅ Explore API documentation at http://localhost:8000/docs

---

## 🎓 Learning Path

### Understanding Recommendations
1. Read ML_ALGORITHMS.md
2. Test each algorithm via API
3. Compare results
4. Check algorithm info endpoint: `/api/algorithms/info`

### Understanding Architecture
1. Review project structure in README.md
2. Explore backend/services/recommendation_engine.py
3. Explore frontend React components
4. Check API endpoints documentation

### Customization Ideas
1. Adjust algorithm weights in recommendation_engine.py
2. Modify visualization styling in frontend
3. Add new metrics to dashboard
4. Extend with new ML algorithms

---

## 📞 Support

If you encounter any issues:
1. Check troubleshooting section above
2. Review error messages in terminal/console
3. Check API response status codes
4. Review ML_ALGORITHMS.md for algorithm details

---

**Happy Streaming! 🍿🎬**

Last Updated: June 2026
