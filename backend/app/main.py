from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import database models
from app.models.energy_record import EnergyRecord
from app.models.community import Community
from app.models.household import Household

# Import API routers
from app.routes.household import router as household_router
from app.routes.energy_record import router as energy_record_router


# Create FastAPI application
app = FastAPI(
    title="Community Renewable Energy Portal",
    description="Renewable energy awareness and management platform",
    version="1.0.0"
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://YOUR-VERCEL-DOMAIN.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Register API routes
app.include_router(household_router)
app.include_router(energy_record_router)


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to Renewable Energy Portal",
        "status": "Backend is running"
    }


# Health check endpoint
@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "application": "Renewable Energy Portal"
    }
