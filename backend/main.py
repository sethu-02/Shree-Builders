
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# 1. Create our data model
class FloorPlanRequest(BaseModel):
    plot_width: float
    plot_length: float
    bedrooms: int
    bathrooms: int


# 2. Create FastAPI application
app = FastAPI()


# 3. Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# 4. GET endpoint - Home
@app.get("/")
def home():
    return {"message": "Welcome to AI FloorPlan Studio Backend!"}


# 5. GET endpoint - About
@app.get("/about")
def about():
    return {"message": "AI FloorPlan Studio"}


# 6. POST endpoint - Receive floor plan details
@app.post("/generate")
def generate_floor_plan(request: FloorPlanRequest):
    return {
        "message": "Floor plan requirements received successfully!",
        "data": request
    }

