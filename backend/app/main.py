from app.routes import router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import (
    API_TITLE,
    API_DESCRIPTION,
    API_VERSION,
)

app = FastAPI(
    title=API_TITLE,
    description=API_DESCRIPTION,
    version=API_VERSION,
)

# Allow Frontend Requests
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
     "https://repoq.onrender.com",
    "https://repo-q-five.vercel.app"
    
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "GitScope AI Backend Running",
        "status": "success"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "version": API_VERSION
    }

app.include_router(router)
