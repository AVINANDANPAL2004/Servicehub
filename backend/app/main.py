
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="ServiceHub API",
    description="Multi-business service booking platform",
    version="1.0.0"
)

# Frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "message": "Welcome to ServiceHub API",
        "status": "running"
    }


@app.get("/api/health")
async def health():
    return {
        "status": "healthy",
        "database": "not_connected",
        "application": "ServiceHub"
    }


@app.get("/api/services")
async def get_services():
    # Temporary mock data.
    # MongoDB integration will come later.

    return [
        {
            "id": "SRV001",
            "name": "Laptop Repair",
            "category": "Technology",
            "price": 499,
            "duration": 60
        },
        {
            "id": "SRV002",
            "name": "Home Cleaning",
            "category": "Home Services",
            "price": 999,
            "duration": 120
        },
        {
            "id": "SRV003",
            "name": "Electrical Repair",
            "category": "Maintenance",
            "price": 399,
            "duration": 45
        }
    ]
