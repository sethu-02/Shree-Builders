from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Welcome to AI FloorPlan Studio Backend!"}

@app.get("/about")
def about():
    return {"message": "AI FloorPlan Studio"}