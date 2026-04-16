# pylint: disable=import-error
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from config.database import init_db
from routes.reviews import router as review_router
from routes.miscellaneous import router as misc_router

@asynccontextmanager
async def lifespan(app : FastAPI):
    init_db()
    yield

app = FastAPI(
    lifespan=lifespan,
    title="Wine Tracker API"
)

origins = [
    "http://localhost:3000",      # React dev
    "http://localhost:5173",      # Vite dev
    "http://127.0.0.1:3000",      # Alternativ localhost
    "https://yourapp.com",        # Production
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(review_router)
app.include_router(misc_router)

@app.get("/")
def root():
    return {
        "msg" : "success"
    }
