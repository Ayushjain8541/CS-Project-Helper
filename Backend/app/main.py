from fastapi import FastAPI
from .database import engine
from .models import Base
from .routers import projects, auth
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


Base.metadata.create_all(bind=engine)

app.include_router(projects.router)
app.include_router(auth.router)

@app.get("/")
def root():
    return {"status": "ok"}