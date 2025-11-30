from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.services.risk_engine import RiskEngine
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="BioPredict Engine API",
    description="Backend for Biofouling Risk Prediction using NASA/Copernicus Data",
    version="1.0.0"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

risk_engine = RiskEngine()

# --- Data Models ---
class RoutePoint(BaseModel):
    lat: float
    lon: float
    speed: Optional[float] = 14.0
    duration: Optional[float] = 24.0

class VesselData(BaseModel):
    id: str
    type: str
    hull_type: Optional[str] = "steel"

class AnalysisRequest(BaseModel):
    vessel: VesselData
    route: List[RoutePoint]

# --- Endpoints ---

@app.get("/")
def read_root():
    return {"status": "online", "service": "BioPredict Engine", "version": "1.0.0"}

@app.post("/api/analyze")
def analyze_route(request: AnalysisRequest):
    """
    Performs a full biofouling risk analysis for a given route.
    Fetches real-time environmental data for each route point.
    """
    try:
        result = risk_engine.calculate_risk(
            request.vessel.dict(), 
            [p.dict() for p in request.route]
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/environment")
def get_environment(lat: float, lon: float):
    """
    Returns current environmental conditions for a specific coordinate.
    Used for the interactive map or spot checks.
    """
    try:
        return risk_engine.ocean_service.get_environmental_conditions(lat, lon)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
