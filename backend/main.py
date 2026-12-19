
from fastapi import FastAPI
from pydantic import BaseModel

# 1. Create our data model
class FloorPlanRequest(BaseModel):
    plot_width: float
    plot_length: float
    bedrooms: int
    bathrooms: int


# 2. Create FastAPI application
app = FastAPI()


# 3. GET endpoint - Home
@app.get("/")
def home():
    return {"message": "Welcome to AI FloorPlan Studio Backend!"}


# 4. GET endpoint - About
@app.get("/about")
def about():
    return {"message": "AI FloorPlan Studio"}


# 5. POST endpoint - Receive floor plan details
@app.post("/generate")
def generate_floor_plan(request: FloorPlanRequest):
    return {
        "message": "Floor plan requirements received successfully!",
        "data": request
    }

