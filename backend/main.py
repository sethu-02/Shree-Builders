from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from floor_plan_engine import generate_floor_plan

# 1. Create our data model
class FloorPlanRequest(BaseModel):
    plot_width: float
    plot_length: float

    bedrooms: int
    bathrooms: int

    pooja_room: bool = True
    staircase: bool = False
    parking: bool = False
    extra_toilets: int = 0
    dining_room: bool = False
    utility_area: bool = False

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
def generate_plan(request: FloorPlanRequest):

    result = generate_floor_plan(
        request.plot_width,
        request.plot_length,
        request.bedrooms,
        request.bathrooms,
        request.pooja_room,
        request.staircase,
        request.parking,
        request.extra_toilets,
        request.dining_room,
        request.utility_area
    )

    if "error" in result:
        return result

    return {
        "message": "Floor plan generated successfully!",
        "floor_plan": result
    }

