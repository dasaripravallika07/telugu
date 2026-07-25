from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import api
from app.database import database, models

# Create database tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(
    title="TeluguBridge API",
    description="AI-powered web application for Telugu-English Communication",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the TeluguBridge API v2"}
